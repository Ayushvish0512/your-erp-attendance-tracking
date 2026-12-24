from sqlalchemy.orm import Session
from app.models.device import Device
import json
import uuid

def get_device_by_serial(db: Session, serial: str):
    return db.query(Device).filter(Device.device_serial == serial).first()

def get_or_create_device(db: Session, serial: str, name: str):
    device = get_device_by_serial(db, serial)
    if not device:
        # Auto register mock devices for ease of PoC
        device = Device(
            id=str(uuid.uuid4()),
            device_serial=serial,
            device_name=name,
            status="active",
            terminal_id="TERM_MOCK_101",
            merchant_id="MERCH_MOCK_YOUR_ERP",
            config_json=json.dumps({
                "print_header": "Coca-Cola Refreshment",
                "enable_nfc": True,
                "environment": "sandbox"
            })
        )
        db.add(device)
        db.commit()
        db.refresh(device)
    return device

