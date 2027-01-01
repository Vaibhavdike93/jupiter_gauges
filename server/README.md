# Jupiter Gauges — SMTP Enquiry Email Server

Node.js + Express + Nodemailer backend that securely sends website enquiries (including optional CAD/PDF drawing attachments up to 15 MB) to `jupitergauges@gmail.com`.

## 1. Install Dependencies
```bash
cd server
npm install
```

## 2. Configure SMTP Credentials
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Fill in your SMTP credentials inside `server/.env`:
- **Gmail**: Enable 2-Step Verification → create an **App Password** → set `SMTP_USER=jupitergauges@gmail.com`, `SMTP_PASS=<16-char-app-password>`, `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`.
- **Hostinger / Zoho / Custom Domain SMTP**: Replace `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, and `SMTP_PASS` with your hosting provider's SMTP details.

## 3. Run Locally
```bash
npm run dev
```
The API runs at `http://localhost:5000`.
- Health check: `GET http://localhost:5000/api/health`
- Enquiry endpoint: `POST http://localhost:5000/api/enquiry`

## 4. Production Hosting Note
GitHub Pages / GitLab Pages only serve **static files** and cannot run Node.js SMTP code. Deploy the `server/` folder to a Node host (e.g. Render, Railway, VPS, or cPanel Node.js App), add your SMTP env vars there, and set `VITE_API_URL` in the frontend `.env` to your deployed API URL before building.
