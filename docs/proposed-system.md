# Proposed System

> **Status:** Research & Planning Stage (All features described below are **proposed** and **not yet implemented**.)

## 1. Overview

The **Proposed System** is an **AI-Powered Real-Time Detection and Prevention of Voice Cloning Impersonation Attacks** web application. Rather than relying solely on human judgment or caller ID, the system inspects speech audio using signal processing and deep learning, flags potential synthetic speech, and guides the user through safe identity verification before any money or confidential information is shared.

## 2. How the Proposed System Improves the Process

| Aspect | Existing System | Proposed System (Planned) |
|---|---|---|
| **Authenticity Check** | Relies on human ear and voice familiarity | Analyzes acoustic/spectral artifacts using a PyTorch deep learning model |
| **Timeliness** | Often discovered after fraud occurs | Supports uploaded clips and chunked near real-time audio analysis |
| **Decision Support** | Binary guesswork under emotional stress | Provides a quantitative probability and clear risk tier (Low / Medium / High) |
| **Impersonation Prevention** | No built-in verification prompts | Recommends immediate out-of-band verification (callback, safe word, pause action) |
| **Record Keeping** | Informal or nonexistent | Stores analysis logs, risk indicators, and verification outcomes in SQLite |
| **Accessibility** | Enterprise telephony only | Lightweight React + FastAPI web interface usable across browsers |

## 3. Core Capabilities (Proposed)

1. **Dual Audio Input Modes:** Support both pre-recorded audio uploads (e.g., suspicious voice notes) and live microphone streaming/chunk capture.
2. **Standardized Preprocessing:** Clean, resample, and transform audio into consistent acoustic representations using **Librosa**.
3. **AI Spoof Detection:** Run **PyTorch** inference to estimate the likelihood that the speech is synthetically generated or voice-converted.
4. **Actionable Risk Alerts:** Display color-coded alerts and plain-language explanations without overwhelming non-technical users.
5. **Preventive Verification Guidance:** Present step-by-step verification actions whenever medium or high risk is detected (e.g., *"Do not transfer funds yet. Hang up and call the person back on a previously saved number."*).
6. **History & Reporting Dashboard:** Allow authenticated users to review past scans, filter alerts, and export summaries.

## 4. Limitations of AI Voice Detection (Important Safeguards)

To remain scientifically honest and safe for users, this project explicitly acknowledges the limitations of AI voice deepfake detection:

- **No 100% Accuracy:** No AI model can guarantee 100% accuracy in detecting cloned voices. Both **false positives** (flagging real human speech as synthetic) and **false negatives** (missing a sophisticated clone) can occur.
- **Unseen Generators (Generalization Gap):** Attackers continuously adopt newer TTS and voice conversion models that may differ from training datasets.
- **Audio Degradation Effects:** Background noise, low-quality microphones, cellular compression, and messaging-app audio codecs can obscure subtle synthesis artifacts or introduce distortions that resemble artifacts.
- **Short Audio Clips:** Very short utterances (e.g., 1–2 seconds) contain less acoustic evidence and generally reduce detection reliability.
- **Human-in-the-Loop Necessity:** Because of these limitations, the proposed system **must not** be used as sole legal or forensic proof. Instead, it acts as an **early warning system** that triggers human verification.
