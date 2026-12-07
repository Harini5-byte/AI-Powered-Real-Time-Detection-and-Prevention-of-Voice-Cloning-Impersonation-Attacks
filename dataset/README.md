# Dataset Directory (Planned)

> **Status:** Initial Research & Planning Stage — **No datasets have been downloaded, stored, or tested here yet.**

## 1. Purpose

This directory is reserved for dataset documentation, metadata manifests, download scripts (added later), and local instructions for organizing speech datasets during experimentation.

## 2. Candidate Datasets Under Study

- **ASVspoof (2019 / 2021)** — Research candidate for TTS, voice conversion, and codec-degraded deepfake detection.
- **WaveFake** — Research candidate for neural vocoder deepfake detection.

See [../research/dataset-research.md](../research/dataset-research.md) for detailed candidate analysis.

## 3. Planned Storage & Git Hygiene Guidelines

- **Do not commit large raw audio files** (`.wav`, `.flac`, `.mp3`, `.zip`, `.tar.gz`) to GitHub. Update `.gitignore` for large data subfolders before downloading any corpus locally.
- Keep separate `train/`, `dev/`, and `eval/` splits intact without speaker leakage across splits.
- Document dataset versions, licenses, and preprocessing parameters in this folder once acquisition begins.
