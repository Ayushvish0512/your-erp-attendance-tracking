from sqlalchemy.orm import Session
from app.models.order import Order
from app.schemas.order import OrderCreate
import uuid

def get_order(db: Session, order_id: str):
    return db.query(Order).filter(Order.id == order_id).first()

def create_order(db: Session, order_in: OrderCreate, user_id: str):
    order_id = "ORD_" + uuid.uuid4().hex[:12].upper()
    db_order = Order(
        id=order_id,
        user_id=user_id,
        device_id=order_in.device_id,
        total_amount=order_in.total_amount,
        status="pending"
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order
