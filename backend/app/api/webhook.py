from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.schemas.payment import PhonePeCallback
from app.services import payment_service
import base64
import json
import hashlib

router = APIRouter(prefix="/payment", tags=["Webhooks"])

@router.post("/callback")
async def phonepe_callback(request: Request, db: Session = Depends(get_db)):
    # Standard PhonePe callback often sends a JSON payload with a base64 encoded response block
    # and a checksum signature in headers.
    # For PoC/mock validation, we support direct JSON or decoded payload processing.
    try:
        body = await request.json()
        
        # If payload is wrapped in PhonePe envelope (base64)
        if "response" in body:
            decoded_bytes = base64.b64decode(body["response"])
            payload = json.loads(decoded_bytes.decode("utf-8"))
        else:
            payload = body
            
        # Extract details
        success = payload.get("success", False)
        code = payload.get("code", "PAYMENT_ERROR")
        data = payload.get("data", {})
        transaction_id = data.get("merchantTransactionId") or data.get("transactionId")
        provider_ref = data.get("providerReferenceId", "MOCK_REF")
        
        if not transaction_id:
            raise HTTPException(status_code=400, detail="Missing transaction identifier")
            
        payment = await payment_service.process_phonepe_callback(
            db, 
            transaction_id=transaction_id, 
            success=success, 
            provider_reference_id=provider_ref, 
            raw_payload=payload
        )
        
        if not payment:
            raise HTTPException(status_code=404, detail="Transaction not found")
            
        return {"status": "SUCCESS", "message": "Callback processed successfully"}
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid callback format: {str(e)}")

# Helper simulation endpoint to test from postman/cURL/WebView easily
@router.post("/simulate-callback")
async def simulate_payment_callback(txn_id: str, success: bool = True, db: Session = Depends(get_db)):
    payment = payment_service.get_payment_by_phonepe_id(db, txn_id)
    if not payment:
        raise HTTPException(status_code=404, detail="Transaction not found")
        
    mock_payload = {
        "success": success,
        "code": "PAYMENT_SUCCESS" if success else "PAYMENT_ERROR",
        "message": "Payment simulation successful" if success else "Payment simulation failed",
        "data": {
            "merchantTransactionId": txn_id,
            "transactionId": txn_id,
            "amount": payment.amount,
            "providerReferenceId": "REF_" + hashlib.md5(txn_id.encode()).hexdigest()[:12].upper()
        }
    }
    
    result = await payment_service.process_phonepe_callback(
        db, 
        transaction_id=txn_id, 
        success=success, 
        provider_reference_id=mock_payload["data"]["providerReferenceId"], 
        raw_payload=mock_payload
    )
    
    return {"status": "SUCCESS", "transaction": result.phonepe_transaction_id, "order_status": result.order.status}
