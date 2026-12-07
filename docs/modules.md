# System Modules

> **Status:** Research & Planning Stage — All eight modules described below are **proposed / planned** and have **not yet been implemented**.

The proposed system is organized into **eight major modules** that work together from user login and audio collection through AI detection, risk alerting, impersonation prevention, and historical reporting.

---

## Module 1: User Authentication and Access Management

- **Purpose:** Ensure only authorized users can access the analysis interface, verification settings, and stored audio/scan history.
- **Planned Functionality:**
  - User registration and login with securely hashed passwords.
  - Token-based session management (e.g., JWT or secure HTTP sessions) via FastAPI.
  - Role-based access control (e.g., standard user vs. administrator/reviewer).
  - User profile preferences (e.g., default alert sensitivity or verification contacts).
- **Inputs:** User credentials (email/username, password), session token.
- **Outputs:** Authenticated session, access permissions, user profile context.

---

## Module 2: Audio Input and Collection

- **Purpose:** Capture or accept speech audio from users in a safe, validated format for analysis.
- **Planned Functionality:**
  - File upload interface supporting common audio formats (e.g., `.wav`, `.mp3`, `.flac`, `.ogg`).
  - Live microphone recording / audio stream capture in the browser using Web Audio / `MediaRecorder` APIs (commonly `.webm` or `.ogg` streams).
  - Basic validation checks (file size limit, supported format, non-empty duration, user recording consent reminder).
  - Temporary secure transfer of audio data to the FastAPI backend.
- **Inputs:** Uploaded audio file or browser microphone audio stream.
- **Outputs:** Validated raw audio payload and metadata (duration, source type, timestamp).

---

## Module 3: Audio Preprocessing

- **Purpose:** Clean and standardize raw audio inputs into consistent numerical representations expected by the AI model.
- **Planned Functionality (using Librosa):**
  - Convert multi-channel audio to mono and resample to a uniform sample rate (e.g., 16 kHz).
  - Normalize amplitude levels and trim leading/trailing silence where appropriate.
  - Segment long audio files into fixed-length analysis windows (e.g., 2–4 second chunks).
  - Extract acoustic features as required by the selected model (e.g., log-Mel spectrograms, STFT spectrograms, MFCC/LFCC, or normalized raw waveforms).
- **Inputs:** Raw validated audio file or stream chunk.
- **Outputs:** Preprocessed tensor/array features and quality warnings (e.g., audio too short or high noise).

---

## Module 4: AI Voice Cloning Detection

- **Purpose:** Analyze preprocessed speech features and estimate whether the audio is genuine human speech (*bona fide*) or AI-cloned/synthesized (*spoofed*).
- **Planned Functionality (using PyTorch):**
  - Load the selected trained/fine-tuned PyTorch detection model in inference mode (`torch.no_grad()`).
  - Perform binary classification (genuine vs. synthetic/cloned) and output a probability/confidence score.
  - Aggregate scores across multiple chunks when analyzing longer recordings.
  - **Important Constraint:** Model selection is still under research (see [../research/model-research.md](../research/model-research.md)). This module will report calibrated scores rather than claiming 100% certainty.
- **Inputs:** Preprocessed audio tensors or spectral features.
- **Outputs:** Spoof probability score (e.g., `0.00`–`1.00`), predicted label, and chunk-level breakdown.

---

## Module 5: Real-Time Voice Analysis

- **Purpose:** Coordinate low-latency processing for live microphone audio or active call monitoring workflows.
- **Planned Functionality:**
  - Receive sequential audio chunks from the React frontend over WebSocket or fast chunked HTTP requests.
  - Maintain a sliding or fixed-window buffer on the backend so speech segments are analyzed continuously without waiting for a full recording to end.
  - Stream intermediate detection scores back to the UI in near real time.
  - Handle network delays, buffering jitter, or dropped chunks gracefully.
- **Inputs:** Continuous stream of short audio chunks from Module 2.
- **Outputs:** Continuous stream of per-window analysis updates and running risk trends.

---

## Module 6: Risk Assessment and Alert System

- **Purpose:** Convert raw model scores into human-readable risk levels and trigger timely visual/audio warnings.
- **Planned Functionality:**
  - Combine model spoof probability with contextual factors (e.g., audio duration, signal quality, repeated high-risk chunks, or user-marked sensitive context such as a money request).
  - Categorize results into clear risk tiers (e.g., **Low Risk**, **Medium Risk / Uncertain**, **High Risk / Suspected Clone**).
  - Trigger real-time UI alerts (warning banner, color-coded risk badge, confidence caveat) when risk exceeds configurable thresholds.
- **Inputs:** Detection scores from Module 4/5 and audio quality metadata.
- **Outputs:** Risk score, risk category, explanation summary, and real-time alert notification.

---

## Module 7: Impersonation Prevention and Verification

- **Purpose:** Help users actively **prevent** financial loss or data leakage when suspicious voice audio is detected—even when AI detection alone may be uncertain.
- **Planned Functionality:**
  - Present immediate, step-by-step **out-of-band verification prompts** (e.g., *"Pause any transfer. Call the person back on their known saved number or verify via an independent messaging channel."*).
  - Support user-configured **safe-word / challenge-question checklists** for family or workplace verification.
  - Provide a quick *"Mark Verification Outcome"* action (Verified Genuine / Confirmed Scam / Unsure) to record whether secondary verification succeeded.
  - Display clear reminders about social engineering red flags (urgency, secrecy, requests for gift cards/crypto/wire transfers/passwords).
- **Inputs:** Risk tier from Module 6 and user verification actions.
- **Outputs:** Verification checklist UI, preventive recommendations, and recorded verification status.

---

## Module 8: Dashboard, History and Reports

- **Purpose:** Provide visibility into past voice checks, alert trends, and downloadable incident documentation.
- **Planned Functionality (using SQLite + React):**
  - Store scan metadata (timestamp, input type, duration, risk score, risk tier, verification outcome, optional user notes) in **SQLite**.
  - Display summary statistics (total scans, high-risk alerts, verified incidents) on an interactive React dashboard.
  - Support filtering/searching past analyses by date or risk level.
  - Export individual or summary reports (e.g., JSON/CSV/printable summary) for personal records or organizational security review.
- **Inputs:** Completed analysis records, risk alerts, and verification outcomes.
- **Outputs:** Dashboard charts/tables, audit logs, and exportable reports.
