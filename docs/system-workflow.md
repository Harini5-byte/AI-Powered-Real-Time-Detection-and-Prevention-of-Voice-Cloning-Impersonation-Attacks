# System Workflow

> **Status:** Research & Planning Stage — This document describes the **planned** end-to-end runtime workflow. No backend or frontend workflow code has been implemented yet.

## 1. End-to-End Architecture Flow

```mermaid
flowchart TD
    A["Step 1: User Authentication (Login / Session Check)"] --> B{"Step 2: Audio Input Mode"}
    B -->|"Upload File"| C["Audio File Validation"]
    B -->|"Live Microphone"| D["Chunked Stream Capture (Module 5: Real-Time Voice Analysis)"]
    C --> E["Step 3: Audio Preprocessing (Librosa: 16kHz Mono, Normalize, Features)"]
    D --> E
    E --> F["Step 4: AI Voice Cloning Detection (PyTorch Model Inference)"]
    F --> G["Step 5: Risk Assessment Engine (Score + Quality Checks: Low / Medium / High)"]
    G --> H{"Risk Tier Check"}
    H -->|"Low Risk"| I["Display Low-Risk Status + Caveat Reminder"]
    H -->|"Medium / High Risk"| J["Trigger Real-Time Alert + Step 6: Impersonation Prevention Checklist"]
    I --> K["Step 7: Log Scan Result & Optional Verification Outcome to SQLite"]
    J --> K
    K --> L["Update Dashboard, History & Exportable Reports"]
```

---

## 2. Step-by-Step Workflow

### Step 1: User Authentication
1. The user opens the React web application and signs in (or registers a new account).
2. FastAPI validates the credentials against SQLite and issues an authenticated session token.
3. Access to audio analysis and historical logs is granted based on the user's session.

### Step 2: Audio Input & Collection
The user chooses one of two planned input modes:
- **File Upload Mode:** The user uploads a suspicious voice message or recorded clip (e.g., `.wav`, `.mp3`). The frontend checks basic file constraints and sends it to the FastAPI upload endpoint.
- **Real-Time Microphone Mode:** The user grants browser microphone permission. Audio is captured in short consecutive time windows (e.g., 2–4 seconds per chunk) and streamed to FastAPI via WebSocket.

### Step 3: Audio Preprocessing
1. FastAPI passes the received audio to the **Librosa** preprocessing pipeline.
2. Audio is converted to mono, resampled to a standard rate (e.g., 16 kHz), and normalized.
3. Silent segments are handled and basic quality metrics (duration, clipping, excessive silence) are checked.
4. Depending on the chosen model architecture, Librosa/PyTorch transforms the waveform into spectrograms (e.g., Mel-spectrogram or LFCC) or normalized raw frames.

### Step 4: AI Voice Cloning Detection
1. The preprocessed tensor is passed to the **PyTorch** voice-cloning detection model.
2. The model outputs a raw likelihood/probability indicating whether the audio exhibits synthetic/cloned speech characteristics or genuine human speech characteristics.
3. For longer clips or streaming sessions, chunk-level predictions are aggregated over a rolling window.

### Step 5: Risk Assessment & Alert Generation
1. The Risk Assessment module evaluates the model score alongside audio quality indicators (for example, marking very short or noisy clips as lower certainty).
2. The result is mapped into a clear risk tier:
   - **Low Risk:** Acoustic features appear consistent with genuine speech (with a reminder that AI checks are not 100% infallible).
   - **Medium Risk (Uncertain / Review Recommended):** Ambiguous signals or borderline confidence; advise caution.
   - **High Risk (Suspected Voice Cloning):** Strong synthetic indicators detected; display prominent visual alert immediately.

### Step 6: Impersonation Prevention & Secondary Verification
1. When Medium or High Risk is flagged (or when the user indicates the caller is requesting money or sensitive data), the UI displays an **Impersonation Prevention Checklist**:
   - Pause any financial transfer or credential sharing immediately.
   - End the call or ignore the urgent voice note.
   - Call the person back using a **known, previously saved phone number** (not a number provided in the suspicious call).
   - Verify using a pre-agreed family/team **safe word** or out-of-band confirmation (e.g., video call or secondary platform).
2. The user can record what verification action they took and the outcome.

### Step 7: Logging, Dashboard & Reporting
1. FastAPI saves the scan metadata, risk score, risk tier, and user verification outcome into **SQLite** (handling raw audio according to privacy retention rules).
2. The React dashboard updates to reflect recent scans, risk trends, and alert history.
3. Users can review past incidents and export summary reports when needed.
