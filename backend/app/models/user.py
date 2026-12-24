from sqlalchemy import Column, String, Integer, DateTime
from datetime import datetime
from app.db.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="operator")
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
