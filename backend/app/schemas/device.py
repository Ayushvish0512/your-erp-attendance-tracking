from pydantic import BaseModel
from typing import Optional

class DeviceBase(BaseModel):
    device_serial: str
    device_name: str
    status: str = "active"

class DeviceCreate(DeviceBase):
    id: str
    terminal_id: Optional[str] = None
    merchant_id: Optional[str] = None
    config_json: Optional[str] = None

class DeviceResponse(DeviceBase):
    id: str
    terminal_id: Optional[str] = None
    merchant_id: Optional[str] = None
    config_json: Optional[str] = None

    class Config:
        from_attributes = True
