import os
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./db.sqlite3"
    JWT_SECRET: str = "supersecretyourerpbrandtokenkey"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440
    
    PHONEPE_MERCHANT_ID: str = "YOUR_ERP_MERCHANT_POS"
    PHONEPE_TERMINAL_ID: str = "TERMINAL_01"
    PHONEPE_SALT_KEY: str = "099eb0cd-02cf-4e2a-8aca-3e6c6aff0399"
    PHONEPE_SALT_INDEX: str = "1"
    PHONEPE_CALLBACK_URL: str = "http://localhost:8000/api/payment/callback"

    # Use configuration dictionary to read from .env if present
    model_config = SettingsConfigDict(
        env_file=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env"),
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()

