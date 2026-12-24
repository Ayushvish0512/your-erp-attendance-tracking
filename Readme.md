# Your-ERP - Field Operations MVP (erp-mvp)

This is a standalone React + Vite frontend application for field operations management. It communicates directly with Supabase as its backend (Backend-as-a-Service) and does not include a custom API server.

## Project Structure

```
your-erp-field-ops/
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/             # Application pages
│   ├── services/          # Supabase client and service logic
│   ├── config/            # Field configs and JSON schemas
│   ├── utils/             # Date, device, image, IP, storage helpers
│   ├── App.jsx
│   ├── main.jsx
│   ├── routes.jsx
│   └── vite-env.d.ts
├── public/
├── index.html
├── vite.config.js
├── package.json
├── .env                   # Supabase credentials
└── schema.md              # Supabase table definitions (context only)
```

## Capabilities

- **Login** — User authentication via Supabase.
- **Opening** — Record shift opening details (location, fields, images).
- **Closing** — Record shift closing details.
- **Attendance** — Track employee attendance with selfie and stall images, device ID, and IP address.
- **Challenges** — Manage field challenges with configurable fields and options.
- **Maintenance** — Log maintenance requests and status.
- **Stock Request** — Submit and track stock requests.
- **Operation** — General operations dashboard.
- **Supabase Integration** — Direct reads/writes to Supabase tables (`login`, `attendance_completions`, `app_logs`, `Login_history`).

## What You Can Achieve

- Manage field shift opening and closing cycles.
- Track field employee attendance with photo verification and geolocation/IP logging.
- Submit and monitor maintenance and stock requests from the field.
- Configure dynamic form fields via JSON config files without code changes.
- Store all data in Supabase with row-level security and authentication.
- Run as a standalone web application (no custom backend required).

## How to Tailor for Your Use

### Supabase Setup
1. Create a Supabase project and copy your `URL` and `anon key` into `.env`.
2. Apply the schema in `schema.md` to your Supabase project (tables: `login`, `attendance_completions`, `app_logs`, `Login_history`).
3. Update `src/services/supabaseClient.js` if you use a different Supabase instance.

### Pages and Components
- Edit `src/pages/*.jsx` to add, remove, or reorder field operation pages.
- Reuse `src/components/*` (Button, FormContainer, InputField, SelectField, Header, AttendanceLock) for consistent UI.
- Modify `src/config/*.json` files to change form fields, options, and locations without touching code.

### Services and Utils
- Update `src/services/` for custom Supabase queries, validation, attendance checks, device attendance, webhooks, and image uploads.
- Adjust `src/utils/` for date/time formatting, device ID generation, image upload handling, IP detection, and local storage logic.

### Styling
- Update component styles directly in each `.jsx` file or add a global CSS file imported in `main.jsx`.

## Running the Application

```bash
npm install
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run preview # Preview production build
```

## Tech Stack

- **Frontend:** React 18, Vite, React Router, TypeScript types
- **Backend:** Supabase (PostgreSQL, Auth, Realtime)
- **Styling:** Inline/component CSS