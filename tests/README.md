# Tests (Planned)

> **Status:** Initial Research & Planning Stage — **No test suites have been written or executed yet.**

## 1. Purpose

This directory will contain automated tests once backend, frontend, and ML inference code are developed.

## 2. Planned Testing Scope

- **Audio Preprocessing Tests:** Verify Librosa resampling, mono conversion, normalization, silence handling, and short/corrupted file errors.
- **Backend API Tests:** Test authentication, file upload validation, WebSocket streaming, risk-tier mapping, and SQLite persistence using FastAPI `TestClient` and `pytest`.
- **Model Inference Smoke Tests:** Verify deterministic tensor shapes, probability bounds (`0.0` to `1.0`), and graceful error handling on invalid inputs.
- **Frontend UI Tests:** Verify audio upload state, alert rendering, and verification checklist interactions.

## 3. Planned Run Command (Future Development)

Once backend tests are added:

```bash
pytest
```
