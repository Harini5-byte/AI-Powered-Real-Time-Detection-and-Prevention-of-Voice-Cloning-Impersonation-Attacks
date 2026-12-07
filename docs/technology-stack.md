# Technology Stack

> **Status:** Research & Planning Stage — Dependencies and frameworks listed below are **proposed** for future development and are **not installed yet**.

## 1. Stack Overview

| Layer | Proposed Technology | Primary Purpose |
|---|---|---|
| **Frontend** | React.js + Vite | User interface, audio capture/upload, live alerts, dashboard |
| **Backend** | Python + FastAPI | REST & WebSocket APIs, authentication, orchestration |
| **AI / ML** | PyTorch | Deep learning model training, evaluation, and inference |
| **Audio Processing** | Librosa | Audio decoding, resampling, normalization, spectral feature extraction |
| **Database** | SQLite | Lightweight local relational persistence |
| **Version Control** | Git + GitHub | Source code management, branching, and collaboration |

---

## 2. Detailed Justification

### Frontend: React.js + Vite
- **Planned role:** Will render the browser interface where users log in, record or upload audio, view real-time risk alerts, follow verification checklists, and browse history/reports.
- **Why chosen:**
  - Component-based UI makes it easy to organize distinct modules (Recorder, Alert Banner, Verification Checklist, Dashboard).
  - **Vite** offers fast startup, hot module replacement, and a clean build pipeline for beginners and rapid prototyping.
  - Good browser support for Web Audio / `MediaRecorder` APIs needed for live microphone input.

### Backend: Python + FastAPI
- **Planned role:** Will serve API endpoints for authentication, audio uploads, WebSocket streaming for real-time analysis, risk scoring, and database queries.
- **Why chosen:**
  - Python is the primary ecosystem for audio signal processing (`librosa`) and deep learning (`torch`).
  - **FastAPI** provides high performance, automatic interactive API documentation (Swagger/OpenAPI), built-in request validation with Pydantic, and native async/WebSocket support for real-time audio chunks.

### AI / ML: PyTorch
- **Planned role:** Will power model experimentation, training/fine-tuning on candidate speech datasets, and runtime inference for spoof/clone detection.
- **Why chosen:**
  - Widely adopted in audio anti-spoofing research (including official baselines for ASVspoof, RawNet2, AASIST, and Hugging Face / `torchaudio` speech models).
  - Flexible tensor operations and clean Python integration with FastAPI.

### Audio Processing: Librosa
- **Planned role:** Will load audio files, standardize sample rates (e.g., 16 kHz mono), trim silence, and compute acoustic features such as STFT, Mel-spectrograms, and MFCC/LFCC representations.
- **Why chosen:**
  - Industry-standard, beginner-friendly Python library for music and speech feature extraction.
  - Simplifies visualization of waveforms and spectrograms during research and debugging.

### Database: SQLite
- **Planned role:** Will store user accounts, analysis history, risk scores, verification outcomes, and report metadata.
- **Why chosen:**
  - Zero-configuration, file-based relational database built into Python's standard library.
  - Ideal for initial prototyping, academic projects, and single-node deployments, with a straightforward migration path to PostgreSQL later if needed.

### Version Control: Git + GitHub
- **Planned role:** Tracks documentation, research scripts, application code, and collaboration history.
- **Why chosen:**
  - Standard workflow for reproducible development, pull requests, issue tracking, and maintaining clean commit history.

---

## 3. Future Considerations (Optional Later Upgrades)

- **Audio Decoding Helpers:** Libraries such as `soundfile` or `ffmpeg` may be evaluated alongside Librosa when handling compressed formats (`.mp3`, `.webm`, `.ogg`) during backend implementation.
- **ORM / Migrations:** `SQLAlchemy` or `SQLModel` may be used with SQLite for cleaner database schema management.
- **Production Scaling:** If multi-user concurrency grows beyond prototype scale, SQLite can be replaced with PostgreSQL and inference can be moved to a dedicated worker service.
