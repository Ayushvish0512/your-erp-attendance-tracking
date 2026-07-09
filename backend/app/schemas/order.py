from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class OrderCreate(BaseModel):
    total_amount: int # In paise
    device_id: str

class OrderResponse(BaseModel):
    id: str
    user_id: str
    device_id: str
    total_amount: int
    currency: str
    status: str
    payment_id: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
