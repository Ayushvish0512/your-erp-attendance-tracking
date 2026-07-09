from sqlalchemy import Column, String, DateTime
from datetime import datetime
from app.db.database import Base

class Device(Base):
    __tablename__ = "devices"

    id = Column(String, primary_key=True, index=True)
    device_serial = Column(String, unique=True, index=True, nullable=False)
    device_name = Column(String, nullable=False)
    status = Column(String, default="active")
    terminal_id = Column(String, nullable=True)
    merchant_id = Column(String, nullable=True)
    config_json = Column(String, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
