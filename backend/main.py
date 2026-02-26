from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
import time
import logging
from datetime import datetime
from app.services.nlp_service import NLPService
from app.services.parser_service import ParserService
from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.deps import get_current_user

from app.core.database import db

# Setup Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("hiresight-ai")

app = FastAPI(title="HireSight AI API")

# SaaS Middleware: CORS & Timing
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Tighten in production
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    response.headers["X-Process-Time"] = str(process_time)
    logger.info(f"Request {request.url.path} processed in {process_time:.4f}s")
    return response

# Include Routers
app.include_router(auth_router)
app.include_router(users_router)


# Services
nlp_service = NLPService()
parser_service = ParserService()

@app.get("/")
async def root():
    return {
        "status": "healthy",
        "service": "HireSight AI API",
        "version": "1.0.0"
    }

@app.post("/evaluate")
async def evaluate_resume(
    jd: str = Form(...), 
    file: UploadFile = File(...), 
    current_user: dict = Depends(get_current_user)
):
    # Performance & UX Validation
    if len(jd) < 50:
        raise HTTPException(status_code=400, detail="Job description is too short for meaningful AI analysis.")
    
    logger.info(f"User {current_user['email']} evaluating resume: {file.filename}")
    try:
        # 1. Parse Resume
        resume_text = await parser_service.parse(file)
        
        if len(resume_text.strip()) < 100:
            raise HTTPException(status_code=400, detail="Resume content too sparse. Please upload a valid CV.")

        # 2. Extract Features & Score
        results = nlp_service.evaluate(resume_text, jd)
        
        # 3. Save to History
        scan_data = {
            "user_id": str(current_user["_id"]),
            "job_role": jd.split('\n')[0][:50], # Use first line of JD as role name
            "overall_score": results["overall_score"],
            "breakdown": results["breakdown"],
            "matched_skills": results["matched_skills"],
            "missing_skills": results["missing_skills"],
            "feedback": results["feedback"],
            "timestamp": datetime.utcnow()
        }
        await db.scans.insert_one(scan_data)
        
        return results
    except HTTPException as he:
        raise he
    except Exception as e:
        logger.error(f"Evaluation failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal analysis error")

@app.get("/scans")
async def get_scans(current_user: dict = Depends(get_current_user)):
    scans = await db.scans.find({"user_id": str(current_user["_id"])}).sort("timestamp", -1).to_list(100)
    for scan in scans:
        scan["id"] = str(scan["_id"])
        del scan["_id"]
    return scans



if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
