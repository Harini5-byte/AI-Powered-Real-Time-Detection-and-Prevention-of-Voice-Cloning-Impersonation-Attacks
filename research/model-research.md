# Model Research

> **Status:** Initial Research & Planning Stage  
> **Important Notice:** **No final model has been selected yet**, and no model training or evaluation has been executed. This document compares candidate model families to guide upcoming experiments.

## 1. Key Requirements for Our Model

Because this system targets **near real-time detection and prevention of voice cloning impersonation**, any candidate model must balance:
1. **Detection Accuracy & Calibration:** Reliable separation between genuine and cloned speech, measured via Equal Error Rate (EER), F1-score, and ROC-AUC.
2. **Generalization:** Ability to detect unseen voice cloning generators and survive background noise or audio compression.
3. **Inference Latency:** Fast enough to score short audio chunks (e.g., 2–4 seconds) in near real time on accessible hardware.
4. **Honest Uncertainty:** Outputs must be treated probabilistically—**no model achieves 100% accuracy**.

---

## 2. Candidate Approaches Under Comparison

### Option A: Standard Convolutional Neural Networks (1D / End-to-End CNNs)
- **How It Works:** Operates directly on raw audio waveforms (e.g., 1D CNNs or Sinc-convolution front-ends like RawNet-style architectures) or lightweight 1D feature sequences to learn discriminative time-domain patterns.
- **Strengths:**
  - Can capture phase and raw waveform artifacts that magnitude-only spectrograms discard.
  - Relatively compact parameter count and fast inference once optimized.
  - Removes manual feature-engineering assumptions about which frequency bands matter most.
- **Limitations:**
  - Can overfit to dataset-specific recording artifacts or noise levels without strong data augmentation.
  - May require careful tuning of receptive fields and larger training sets to generalize well.

### Option B: Spectrogram-Based Approaches (2D CNN / LCNN / ResNet on Acoustic Features)
- **How It Works:** Uses **Librosa** to convert raw speech into 2D time-frequency representations—such as **Log-Mel Spectrograms**, **STFT Magnitude/Phase**, or **Linear Frequency Cepstral Coefficients (LFCC)**—and feeds them into 2D CNNs (e.g., Light CNN / ResNet variants).
- **Strengths:**
  - Intuitive and beginner-friendly: spectrograms can be visually inspected to understand high-frequency or harmonic artifacts.
  - Very fast training and low-latency inference on CPU or modest GPUs (e.g., LCNN architectures).
  - Well-established baseline in ASVspoof literature.
- **Limitations:**
  - Standard Mel-spectrograms compress high frequencies where neural vocoder artifacts often appear (LFCC or full-band STFT often retain more clues).
  - Magnitude-only spectrograms ignore phase information unless phase features are explicitly added.

### Option C: Pretrained Self-Supervised Audio Models (e.g., Wav2Vec 2.0 / HuBERT / WavLM)
- **How It Works:** Uses a large transformer-based speech encoder pretrained on massive amounts of unlabeled human speech, paired with a lightweight classification head (or graph/pooling layer) fine-tuned for deepfake detection.
- **Strengths:**
  - Strong out-of-distribution generalization, especially against unseen cloning methods and noisy/compressed audio (as shown in wav2vec 2.0 anti-spoofing research).
  - Learns rich phonetic and acoustic representations without needing huge labeled deepfake datasets from scratch.
- **Limitations:**
  - Much larger model size and higher memory/GPU requirements.
  - Higher inference latency on CPU-only machines, which can challenge real-time chunk streaming unless quantized, distilled, or run on GPU.

---

## 3. Side-by-Side Comparison

| Dimension | Option A: Raw/1D CNN | Option B: Spectrogram + 2D CNN (e.g., LCNN) | Option C: Pretrained Audio Models (e.g., Wav2Vec 2.0) |
|---|---|---|---|
| **Input Representation** | Raw 1D waveform | 2D Spectrogram / LFCC / Mel via Librosa | Raw waveform into Transformer encoder |
| **Compute & Memory Cost** | Low to Moderate | Low (CPU-friendly) | High (GPU recommended) |
| **Real-Time Latency** | Fast | Very Fast | Moderate to Slow on CPU |
| **Generalization to Unseen Attacks** | Moderate (needs augmentation) | Moderate (sensitive to front-end choice) | Strongest in recent literature |
| **Ease of Prototyping for Beginners** | Moderate | High | Moderate (higher hardware needs) |
| **Final Selection Status** | **Research Option** | **Research Option** | **Research Option** |

---

## 4. Planned Evaluation Strategy (Before Final Selection)

When implementation and experiments begin, candidates will be compared fairly using:
1. **Equal Error Rate (EER)** and **ROC-AUC** on held-out unseen attacks.
2. **Cross-Dataset Evaluation** (e.g., train on one corpus, test on another) to measure real-world robustness.
3. **Degraded Audio Stress Tests** (noise, re-encoding, compression, short 2-second clips).
4. **Inference Latency Benchmarks** (milliseconds per chunk on target CPU/GPU hardware).

Until these experiments are completed, **no final model is locked in**, and the Risk Assessment & Prevention modules will always account for potential false positives and false negatives.
