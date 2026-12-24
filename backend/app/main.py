from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import Base, engine
from app.api import auth, orders, payment, webhook
from app.config import settings

# Create database tables if they do not exist
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Coca-Cola SoftPOS Payment PoC API",
    version="1.0.0",
    description="Proof of Concept API managing orders and PhonePe POS integration callbacks"
)

# Enable CORS for all hosts to ensure the React frontend running on local dev (5173) or WebView can query it
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router, prefix="/api")
app.include_router(orders.router, prefix="/api")
app.include_router(payment.router, prefix="/api")
app.include_router(webhook.router, prefix="/api")

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Your-ERP SoftPOS PoC Backend",
        "phonepe_configured": settings.PHONEPE_MERCHANT_ID
    }

