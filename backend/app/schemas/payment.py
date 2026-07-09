from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class PaymentStartRequest(BaseModel):
    order_id: str
    amount: int # in paise

class PaymentStartResponse(BaseModel):
    payment_id: str
    phonepe_transaction_id: str
    amount: int
    status: str

class PhonePeCallback(BaseModel):
    success: bool
    code: str # e.g. PAYMENT_SUCCESS
    message: str
    data: dict # details of transaction (transactionId, merchantId, amount, providerReferenceId)
