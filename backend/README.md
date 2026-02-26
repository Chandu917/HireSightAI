# HireSight AI - Backend

FastAPI-based backend for resume ranking and evaluation.

## Getting Started

1. **Setup Virtual Environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

2. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run Server**:
   ```bash
   python3 main.py
   ```

## API Endpoints
- `GET /`: Health check.
- `POST /evaluate`: Upload a resume and provide a JD to get a compatibility score.
