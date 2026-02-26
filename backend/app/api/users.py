from fastapi import APIRouter, Depends, HTTPException
from app.api.deps import get_current_user
from app.models.user_model import UserBase
from app.core.database import db
from typing import Optional

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    # Convert MongoDB _id to string for JSON serialization
    current_user["id"] = str(current_user["_id"])
    # Don't send the hashed password to the frontend
    if "hashed_password" in current_user:
        del current_user["hashed_password"]
    if "_id" in current_user:
        del current_user["_id"]
    return current_user

class ProfileUpdate(UserBase):
    email: Optional[str] = None # Prevent email changes for simple demo

@router.put("/update")
async def update_profile(profile: ProfileUpdate, current_user: dict = Depends(get_current_user)):
    update_data = {k: v for k, v in profile.dict().items() if v is not None}
    
    # We shouldn't allow updating email through this simple endpoint for now
    if "email" in update_data:
        del update_data["email"]
        
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$set": update_data}
    )
    
    # Return updated user
    updated_user = await db.users.find_one({"_id": current_user["_id"]})
    updated_user["id"] = str(updated_user["_id"])
    del updated_user["_id"]
    if "hashed_password" in updated_user:
        del updated_user["hashed_password"]
    return updated_user
