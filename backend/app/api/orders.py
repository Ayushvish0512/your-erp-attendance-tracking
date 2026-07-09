from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.schemas.order import OrderCreate, OrderResponse
from app.services import order_service, device_service
from app.services.auth_service import verify_token
import jwt

router = APIRouter(prefix="/orders", tags=["Orders"])

def get_current_user_id(authorization: str = Header(None)):
    if not authorization:
        return "MOCK_OPERATOR_ID" # Fallback for easy WebView debugging
    try:
        token = authorization.split(" ")[1]
        payload = verify_token(token)
        if payload and "sub" in payload:
            return payload["sub"]
    except Exception:
        pass
    return "MOCK_OPERATOR_ID"

@router.post("", response_model=OrderResponse)
def create_new_order(order_data: OrderCreate, db: Session = Depends(get_db), user_id: str = Depends(get_current_user_id)):
    # Auto-ensure device serial is registered
    device_service.get_or_create_device(db, order_data.device_id, "POS Terminal Wrapper")
    
    try:
        return order_service.create_order(db, order_data, user_id)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/{id}", response_model=OrderResponse)
def get_order_by_id(id: str, db: Session = Depends(get_db)):
    order = order_service.get_order(db, id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order
