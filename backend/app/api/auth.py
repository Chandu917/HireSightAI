from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from app.models.user_model import UserCreate, UserInDB, Token
from app.services.auth_service import AuthService
from app.core.database import get_database
from datetime import timedelta

router = APIRouter(prefix="/auth", tags=["auth"])
auth_service = AuthService()

@router.post("/signup", response_model=dict)
async def signup(user: UserCreate, db=Depends(get_database)):
    email_lower = user.email.lower()
    existing_user = await db.users.find_one({"email": email_lower})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth_service.get_password_hash(user.password)
    new_user = UserInDB(
        email=email_lower,
        full_name=user.full_name,
        hashed_password=hashed_password
    )
    
    await db.users.insert_one(new_user.dict())
    return {"message": "User created successfully"}

@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db=Depends(get_database)):
    email_lower = form_data.username.lower()
    user = await db.users.find_one({"email": email_lower})
    if not user or not auth_service.verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = auth_service.create_access_token(data={"sub": user["email"]})
    return {"access_token": access_token, "token_type": "bearer"}
