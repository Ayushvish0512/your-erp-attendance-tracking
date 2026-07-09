from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.schemas.payment import PaymentStartRequest, PaymentStartResponse
from app.services import payment_service, device_service
from app.config import settings
import json

router = APIRouter(tags=["Payments & Devices"])

@router.post("/payment/start", response_model=PaymentStartResponse)
def start_payment(pay_req: PaymentStartRequest, db: Session = Depends(get_db)):
    try:
        payment = payment_service.start_payment_transaction(db, pay_req.order_id, pay_req.amount)
        return {
            "payment_id": payment.id,
            "phonepe_transaction_id": payment.phonepe_transaction_id,
            "amount": payment.amount,
            "status": payment.status
        }
    except ValueError as ve:
        raise HTTPException(status_code=404, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/device/config")
def get_device_config(serial: str = "DEFAULT_POS_SN", db: Session = Depends(get_db)):
    device = device_service.get_or_create_device(db, serial, "POS Terminal Wrapper")
    
    # Return PhonePe custom config parameters
    config = {
        "merchantId": settings.PHONEPE_MERCHANT_ID,
        "terminalId": settings.PHONEPE_TERMINAL_ID,
        "saltKey": settings.PHONEPE_SALT_KEY,
        "saltIndex": settings.PHONEPE_SALT_INDEX,
        "callbackUrl": settings.PHONEPE_CALLBACK_URL,
    }
    
    if device.config_json:
        try:
            custom_config = json.loads(device.config_json)
            config.update(custom_config)
        except Exception:
            pass
            
    return {
        "device_serial": device.device_serial,
        "device_name": device.device_name,
        "status": device.status,
        "config": config
    }
