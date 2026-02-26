from pydantic import BaseModel, Field
from datetime import datetime
from typing import List, Dict, Optional

class ScanBase(BaseModel):
    job_role: str
    overall_score: float
    breakdown: Dict[str, float]
    matched_skills: List[str]
    missing_skills: List[str]
    feedback: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class ScanInDB(ScanBase):
    id: str = Field(alias="_id")
    user_id: str

class ScanResponse(ScanBase):
    id: str
