-- Users Table: Store terminal operators / merchants
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    hashed_password TEXT NOT NULL,
    role TEXT DEFAULT 'operator',
    is_active INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Devices Table: Registered Android POS hardware terminals
CREATE TABLE IF NOT EXISTS devices (
    id TEXT PRIMARY KEY,
    device_serial TEXT UNIQUE NOT NULL,
    device_name TEXT NOT NULL,
    status TEXT DEFAULT 'active', -- active, inactive, maintenance
    terminal_id TEXT, -- merchant configuration terminal identification
    merchant_id TEXT,
    config_json TEXT, -- custom configurations for PhonePe POS
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table: POS customer orders
CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    device_id TEXT NOT NULL,
    total_amount INTEGER NOT NULL, -- in paise to avoid float errors
    currency TEXT DEFAULT 'INR',
    status TEXT DEFAULT 'pending', -- pending, processing, completed, failed, cancelled
    payment_id TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(device_id) REFERENCES devices(id)
);

-- Payments Table: Payment transactions lifecycle tracking
CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL,
    amount INTEGER NOT NULL, -- in paise
    status TEXT DEFAULT 'pending', -- pending, success, failed, reversed
    phonepe_transaction_id TEXT, -- local transaction id generated for PhonePe SDK
    provider_reference_id TEXT, -- reference code returned by PhonePe system
    callback_response TEXT, -- full webhook callback payload as json text
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(order_id) REFERENCES orders(id)
);
