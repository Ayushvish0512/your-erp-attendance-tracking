from sqlalchemy.orm import Session
from app.models.order import Order, Payment
from app.config import settings
import uuid
import httpx
import json

def get_payment(db: Session, payment_id: str):
    return db.query(Payment).filter(Payment.id == payment_id).first()

def get_payment_by_phonepe_id(db: Session, transaction_id: str):
    return db.query(Payment).filter(Payment.phonepe_transaction_id == transaction_id).first()

def start_payment_transaction(db: Session, order_id: str, amount: int):
    # Verify order exists
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise ValueError("Order not found")

    payment_id = "PAY_" + uuid.uuid4().hex[:12].upper()
    # Generate PhonePe Merchant Transaction ID
    phonepe_transaction_id = "TXN_" + uuid.uuid4().hex[:16].upper()

    db_payment = Payment(
        id=payment_id,
        order_id=order_id,
        amount=amount,
        status="pending",
        phonepe_transaction_id=phonepe_transaction_id
    )
    db.add(db_payment)
    
    # Associate payment with order
    order.payment_id = payment_id
    order.status = "processing"
    
    db.commit()
    db.refresh(db_payment)
    return db_payment

async def process_phonepe_callback(db: Session, transaction_id: str, success: bool, provider_reference_id: str, raw_payload: dict):
    payment = get_payment_by_phonepe_id(db, transaction_id)
    if not payment:
        return None

    status_str = "success" if success else "failed"
    payment.status = status_str
    payment.provider_reference_id = provider_reference_id
    payment.callback_response = json.dumps(raw_payload)

    # Update associated order
    order = db.query(Order).filter(Order.id == payment.order_id).first()
    if order:
        order.status = "completed" if success else "failed"
        order.updated_at = payment.updated_at

    db.commit()
    db.refresh(payment)
    return payment
