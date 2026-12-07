# Backend (Planned)

> **Status:** Initial Research & Planning Stage — **No Python/FastAPI code, PyTorch models, or SQLite schemas have been implemented yet.**

## 1. Purpose

This directory will hold the **Python + FastAPI** backend service, **Librosa** audio preprocessing pipeline, **PyTorch** voice-cloning inference engine, risk assessment logic, and **SQLite** database layer.

## 2. Planned Responsibilities

- **Authentication & Access Control:** User registration, password hashing, and token-based authentication.
- **Audio Ingestion APIs:** File upload validation endpoints and WebSocket endpoints for chunked real-time audio analysis.
- **Audio Preprocessing:** Resampling to 16 kHz mono, normalization, silence handling, and feature extraction with **Librosa**.
- **AI Detection Inference:** Running the selected **PyTorch** model and returning probabilistic spoof scores.
- **Risk & Prevention Logic:** Mapping model scores and quality checks into risk tiers and verification recommendations.
- **Database Persistence:** Storing scan history, alerts, and verification outcomes in **SQLite**.

## 3. Planned Setup & Run Commands (Future Development)

Once `requirements.txt` and `app/main.py` are created during implementation:

```bash
cd backend
python -m venv .venv
# Windows (PowerShell):
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

By default, FastAPI with Uvicorn serves the API at `http://127.0.0.1:8000` and interactive API docs at `http://127.0.0.1:8000/docs`.
