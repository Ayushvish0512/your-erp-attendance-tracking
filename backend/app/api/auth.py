from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.user import User
from app.schemas.user import LoginRequest, Token
from app.services.auth_service import verify_password, create_access_token, get_password_hash
import uuid

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/login", response_model=Token)
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    # Auto-seed the operator user on the first login attempt to simplify PoC setup
    username = login_data.username.lower()
    user = db.query(User).filter(User.username == username).first()
    
    if not user and username in ["admin", "your_erp_op"]:
        user = User(
            id=str(uuid.uuid4()),
            username=username,
            hashed_password=get_password_hash("yourerp123" if username == "your_erp_op" else "password123"),
            role="operator",
            is_active=1
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
    access_token = create_access_token(data={"sub": user.id, "role": user.role})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "username": user.username,
        "role": user.role
    }

