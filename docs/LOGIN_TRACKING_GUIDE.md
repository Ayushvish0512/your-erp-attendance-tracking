# Login Tracking Guide – Your-ERP SoftPOS POS System

## What is Login Tracking in Your-ERP?

Login tracking is the process of recording every time an operator signs into the Your-ERP SoftPOS terminal. The system captures the operator's username, login timestamp, device ID, IP address, and location so managers can audit who accessed the POS machine and when.

## Why Login Tracking Matters

- **Security** – Know exactly which staff member opened a shift on the PhonePe POS terminal.
- **Accountability** – Tie every order and payment to the operator who logged in.
- **Audit trail** – Maintain a tamper-resistant log for compliance and dispute resolution.
- **Shift management** – Track opening and closing times per operator for payroll reconciliation.

## How Login Tracking Works in This Repository

1. An operator enters their credentials on the `Login.jsx` screen.
2. The FastAPI backend verifies the username and password against the `user` model.
3. On successful login, the backend creates a record in the `login` table with:
   - `username`
   - `timestamp`
   - `device_id`
   - `ip_address`
   - `location`
4. The frontend stores the session token in `localStorage` under `your_erp_pos_token`.
5. Every subsequent API request includes the token, so all actions are attributed to that logged-in operator.

## Viewing Login Logs

Login records are stored in the backend database. Administrators can query the `login` table to see:

- Who logged in and when
- Which POS terminal (device) was used
- The IP address and location of each login
- Failed login attempts for security monitoring

## Keywords

login tracking, pos login, softpos login, your-erp login, track employee login, pos terminal login audit, phonepe pos login tracking, repository login system
