# Functional Requirements

> **Status:** Research & Planning Stage — All requirements listed below are **planned specifications** for future implementation and are **not implemented yet**.

## 1. User Authentication & Access Management (Module 1)
- **FR-01:** The system shall allow new users to register with a unique username/email and password.
- **FR-02:** The system shall authenticate registered users and issue secure session tokens before granting access to protected endpoints.
- **FR-03:** The system shall allow authenticated users to log out and invalidate or clear their active session.
- **FR-04:** The system shall support basic role separation (e.g., standard user and administrator) for viewing system-wide or personal logs.

## 2. Audio Input & Collection (Module 2)
- **FR-05:** The system shall allow users to upload pre-recorded audio files in supported formats (e.g., `.wav`, `.mp3`, `.flac`, `.ogg`).
- **FR-06:** The system shall allow users to capture live speech through a browser microphone after explicit user permission.
- **FR-07:** The system shall validate uploaded audio for maximum file size, supported MIME/extension type, and minimum playable duration before processing.

## 3. Audio Preprocessing (Module 3)
- **FR-08:** The system shall convert incoming audio into a uniform sample rate (e.g., 16 kHz) and mono channel format using Librosa.
- **FR-09:** The system shall normalize audio amplitude and segment long recordings into consistent analysis windows.
- **FR-10:** The system shall extract the acoustic representations (e.g., spectrograms or normalized waveforms) required by the detection model and flag overly short or silent inputs.

## 4. AI Voice Cloning Detection (Module 4)
- **FR-11:** The system shall analyze preprocessed audio using a PyTorch-based voice-cloning detection model.
- **FR-12:** The system shall generate a numerical spoof/clone probability score and an interpretable classification label for each analyzed sample or chunk.
- **FR-13:** The system shall aggregate chunk-level scores into an overall assessment for multi-second recordings.

## 5. Real-Time Voice Analysis (Module 5)
- **FR-14:** The system shall accept sequential audio chunks over a low-latency channel (such as WebSocket) during live microphone analysis.
- **FR-15:** The system shall return incremental risk updates to the frontend while a live recording session is ongoing.
- **FR-16:** The system shall allow users to start, pause, and stop real-time monitoring cleanly.

## 6. Risk Assessment & Alert System (Module 6)
- **FR-17:** The system shall map detection scores and signal-quality checks into clear risk tiers (e.g., Low, Medium, High).
- **FR-18:** The system shall display immediate visual alerts in the UI when Medium or High risk is detected.
- **FR-19:** The system shall display a clear disclaimer alongside every result noting that AI detection is probabilistic and not 100% accurate.

## 7. Impersonation Prevention & Verification (Module 7)
- **FR-20:** When Medium or High risk is detected, the system shall present recommended out-of-band identity verification steps (e.g., callback on a saved number, safe-word check, pause financial action).
- **FR-21:** The system shall allow users to record their verification outcome (e.g., Confirmed Genuine, Suspected Impersonation, Unresolved) for the analyzed call or clip.

## 8. Dashboard, History & Reports (Module 8)
- **FR-22:** The system shall store scan metadata, risk scores, alerts, and verification outcomes in an SQLite database.
- **FR-23:** The system shall provide a dashboard showing summary metrics and a searchable/filterable history of past analyses.
- **FR-24:** The system shall allow users to export analysis history or individual incident summaries (e.g., CSV or JSON/printable format).
