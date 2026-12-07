# Non-Functional Requirements

> **Status:** Research & Planning Stage — Targets below represent **planned quality goals** for future engineering phases.

## 1. Performance & Real-Time Responsiveness
- **NFR-01 (Low Latency):** Chunked analysis in real-time mode should target sub-2-second end-to-end turnaround per audio window on standard CPU/GPU hardware (exact latency targets to be benchmarked once a model is selected).
- **NFR-02 (Uploaded File Processing):** Short voice clips (up to 30 seconds) should be preprocessed and scored promptly without blocking the user interface.
- **NFR-03 (Non-Blocking API):** FastAPI endpoints should handle file validation, preprocessing, and inference cleanly without freezing concurrent UI requests.

## 2. Security & Privacy
- **NFR-04 (Password & Token Security):** User passwords must be stored using a strong adaptive hashing algorithm (e.g., bcrypt/argon2), never in plain text.
- **NFR-05 (Audio Data Minimization):** Sensitive voice recordings should only be retained when explicitly required or configured; temporary audio buffers should be cleaned up promptly after analysis.
- **NFR-06 (Input Sanitization):** Uploaded files must be strictly validated by size, type, and safe file handling to prevent path traversal or denial-of-service from oversized uploads.
- **NFR-07 (Consent Awareness):** The UI must clearly indicate when live microphone recording is active.

## 3. Reliability & Scientific Honesty
- **NFR-08 (Graceful Degradation):** If audio is too short, noisy, or corrupted, the system must return a clear warning ("Insufficient audio quality for reliable analysis") rather than failing silently or overstating confidence.
- **NFR-09 (No Overclaiming):** System alerts and documentation must explicitly acknowledge false positives and false negatives and never claim 100% detection accuracy.
- **NFR-10 (Error Handling):** Backend API errors must return structured HTTP error messages without exposing internal stack traces to end users.

## 4. Usability & Accessibility
- **NFR-11 (Beginner-Friendly UI):** Risk levels, warnings, and verification instructions must be written in plain, non-technical language suitable for general users under stress.
- **NFR-12 (Responsive Design):** The React + Vite interface should work cleanly on both desktop and mobile-sized browser viewports.

## 5. Maintainability & Portability
- **NFR-13 (Modular Code Structure):** Frontend, backend, dataset utilities, and model inference logic must be cleanly separated so detection models can be swapped or upgraded without rewriting the UI.
- **NFR-14 (Reproducibility):** Python dependencies, configuration templates (`.env.example`), and setup instructions must be documented for easy local setup across Windows, macOS, and Linux.
- **NFR-15 (Automated Testing):** Core preprocessing, API routes, and risk-threshold logic should be covered by automated tests before deployment.
