# Literature Survey

> **Status:** Initial Research & Planning Stage  
> **Citation Integrity Policy:** Every paper listed below is a verified, real academic publication. None of the datasets or models described in these papers have been trained or benchmarked by this project yet.

## 1. Purpose of This Survey

To design an effective and honest AI voice-cloning detection system, this survey reviews foundational benchmarks, datasets, and neural architectures from the **Automatic Speaker Verification (ASV) anti-spoofing** and **audio deepfake detection** literature.

---

## 2. Benchmark Datasets & Challenge Literature

### 2.1 ASVspoof 2019
- **Title:** *ASVspoof 2019: A large-scale public database of synthesized, converted and replayed speech*
- **Authors:** Xin Wang, Junichi Yamagishi, Massimiliano Todisco, Hector Delgado, Andreas Nautsch, Nicholas Evans, Md Sahidullah, Ville Vestman, Tomi Kinnunen, Kong Aik Lee, et al. (40 co-authors; full list on arXiv)
- **Year / Venue:** 2019 (arXiv preprint); 2020 (*Computer Speech & Language*, DOI: `10.1016/j.csl.2020.101114`)
- **Link:** https://arxiv.org/abs/1911.01601
- **Relevance to Project:**
  - Introduces the standard **Logical Access (LA)** track covering text-to-speech (TTS) and voice conversion (VC) attacks, alongside the **Physical Access (PA)** replay track.
  - Defines standard evaluation metrics such as Equal Error Rate (EER) and tandem Detection Cost Function (t-DCF).
  - Directly informs how synthetic voice cloning attacks are categorized and evaluated.

### 2.2 ASVspoof 2021
- **Title:** *ASVspoof 2021: accelerating progress in spoofed and deepfake speech detection*
- **Authors:** Junichi Yamagishi, Xin Wang, Massimiliano Todisco, Md Sahidullah, Jose Patino, Andreas Nautsch, Xuechen Liu, Kong Aik Lee, Tomi Kinnunen, Nicholas Evans, and Héctor Delgado
- **Year / Venue:** 2021 (arXiv:2109.00537; ASVspoof 2021 Challenge)
- **Link:** https://arxiv.org/abs/2109.00537
- **Relevance to Project:**
  - Expands evaluation to realistic telephony/compression conditions and introduces a dedicated **Deepfake (DF)** track evaluating compressed audio outside traditional ASV systems.
  - Highlights the major real-world challenge of **codec and channel mismatch**—crucial when users upload compressed voice notes or call audio.

### 2.3 WaveFake
- **Title:** *WaveFake: A Data Set to Facilitate Audio Deepfake Detection*
- **Authors:** Joel Frank and Lea Schönherr
- **Year / Venue:** 2021 (arXiv:2111.02813; NeurIPS 2021 Datasets and Benchmarks Track)
- **Link:** https://arxiv.org/abs/2111.02813
- **Relevance to Project:**
  - Focuses specifically on neural vocoder-generated deepfake audio, providing nine sample sets across five model/vocoder architectures and two languages (including MelGAN variants, Parallel WaveGAN, HiFi-GAN, and WaveGlow).
  - Demonstrates that models trained on one vocoder family can struggle when tested against unseen vocoders, reinforcing why our project must not assume 100% generalization.

---

## 3. Spectrogram & CNN-Based Anti-Spoofing Literature

### 3.1 Light CNN (LCNN) for ASVspoof 2019
- **Title:** *STC Antispoofing Systems for the ASVspoof2019 Challenge*
- **Authors:** Galina Lavrentyeva, Sergey Novoselov, Tseren Andzhukaev (listed as Andzhukaev Tseren on arXiv), Marina Volkova, Artem Gorlanov, and Alexandr Kozlov
- **Year / Venue:** 2019 (arXiv:1904.05576; Interspeech 2019 — verify official proceedings page if citing formally)
- **Link:** https://arxiv.org/abs/1904.05576
- **Relevance to Project:**
  - Demonstrates how **Light CNN (LCNN)** architectures using Max-Feature-Map (MFM) activations over acoustic front-ends (such as spectral features) detect synthesis and voice conversion artifacts effectively.
  - Provides a strong, lightweight **spectrogram + CNN** research candidate suitable for fast inference.

---

## 4. End-to-End Waveform & Graph-Attention Literature

### 4.1 RawNet2
- **Title:** *End-to-end anti-spoofing with RawNet2*
- **Authors:** Hemlata Tak, Jose Patino, Massimiliano Todisco, Andreas Nautsch, Nicholas Evans, and Anthony Larcher
- **Year / Venue:** 2020 (arXiv:2011.01108; IEEE ICASSP 2021 — verify official proceedings page if citing formally)
- **Link:** https://arxiv.org/abs/2011.01108
- **Relevance to Project:**
  - Replaces hand-crafted spectrograms with sinc-convolution layers operating directly on raw waveforms.
  - Shows how end-to-end convolutional models can capture subtle phase and time-domain artifacts missed by magnitude-only spectrograms.

### 4.2 AASIST
- **Title:** *AASIST: Audio Anti-Spoofing using Integrated Spectro-Temporal Graph Attention Networks*
- **Authors:** Jee-weon Jung, Hee-Soo Heo, Hemlata Tak, Hye-jin Shim, Joon Son Chung, Bong-Jin Lee, Ha-Jin Yu, and Nicholas Evans
- **Year / Venue:** 2021 (arXiv:2110.01200; IEEE ICASSP 2022 — verify official proceedings page if citing formally)
- **Link:** https://arxiv.org/abs/2110.01200
- **Relevance to Project:**
  - Combines spectro-temporal graph attention to model artifacts across both frequency and time simultaneously.
  - Also proposes **AASIST-L**, a lightweight variant (~85K parameters), which is attractive to study for low-latency real-time analysis.

---

## 5. Pretrained Self-Supervised Audio Model Literature

### 5.1 Wav2Vec 2.0 + RawBoost Augmentation
- **Title:** *Automatic speaker verification spoofing and deepfake detection using wav2vec 2.0 and data augmentation*
- **Authors:** Hemlata Tak, Massimiliano Todisco, Xin Wang, Jee-weon Jung, Junichi Yamagishi, and Nicholas Evans
- **Year / Venue:** 2022 (arXiv:2202.12233; Odyssey 2022 — verify official proceedings page if citing formally)
- **Link:** https://arxiv.org/abs/2202.12233
- **Relevance to Project:**
  - Fine-tunes a pretrained self-supervised **wav2vec 2.0** (XLSR-300M) front-end paired with **RawBoost** data augmentation (simulating noise and codec/compression artifacts).
  - Demonstrates strong generalization on ASVspoof 2021 Logical Access and Deepfake tracks, making pretrained speech encoders an important research option to compare against lighter CNN models (especially regarding speed vs. accuracy trade-offs).

---

## 6. Key Takeaways for This Project

1. **Generalization Is the Hardest Challenge:** Models often perform well on known synthesis algorithms but drop in accuracy on unseen voice cloning generators, background noise, or lossy phone codecs.
2. **Data Augmentation Matters:** Simulating real-world telephone/messaging compression (e.g., via RawBoost-style augmentation) is important if the system will analyze real calls or voice notes.
3. **Latency vs. Accuracy Trade-Off:** Lightweight models (LCNN, AASIST-L) offer faster CPU inference for real-time chunks, whereas large self-supervised models (wav2vec 2.0) improve robustness at higher compute cost.
4. **Defense-in-Depth:** Because literature consistently shows non-zero Equal Error Rates (EER), AI detection should trigger **human verification steps** rather than acting as a standalone gatekeeper.
