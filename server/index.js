import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import crypto from 'node:crypto';
import { createMailer, verifyMailer } from './config/mailer.js';
import { buildAdminEnquiryEmail, buildCustomerReplyEmail } from './templates/enquiryEmail.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

// Allowed CORS origins
const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    }
  })
);

app.use(express.json({ limit: '1mb' }));

// File upload handler (in-memory, max 15 MB for CAD / PDF drawings)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 }
});

// Initialize SMTP transporter lazily/gracefully
let transporter = null;
try {
  transporter = createMailer();
  verifyMailer(transporter);
} catch (err) {
  console.warn('[SMTP] Not configured yet:', err.message);
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'jupiter-gauges-smtp-api',
    smtpConfigured: Boolean(transporter)
  });
});

app.post('/api/enquiry', upload.single('drawing'), async (req, res) => {
  try {
    if (!transporter) {
      return res.status(503).json({
        ok: false,
        message: 'SMTP email service is not configured. Please check server/.env.'
      });
    }

    const body = req.body || {};
    const name = String(body.name || '').trim();
    const company = String(body.company || '').trim();
    const phone = String(body.phone || '').replace(/\D/g, '');
    const email = String(body.email || '').trim();
    const product = String(body.product || '').trim();
    const source = String(body.source || 'Enquiry').trim();
    const message = String(body.message || '').trim();
    const toleranceClass = String(body.toleranceClass || '').trim();
    const nominalSize = String(body.nominalSize || '').trim();
    const quantity = String(body.quantity || '').trim();
    const file = req.file;

    // Server-side validation
    if (!name || !company) {
      return res.status(400).json({
        ok: false,
        message: 'Full name and company name are required.'
      });
    }
    if (phone.length !== 10) {
      return res.status(400).json({
        ok: false,
        message: 'A valid 10-digit phone number is required.'
      });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        ok: false,
        message: 'Please provide a valid email address.'
      });
    }

    const referenceId = `JG-${crypto.randomInt(100000, 999999)}`;
    const mailFrom = process.env.MAIL_FROM || process.env.SMTP_USER;
    const mailTo = process.env.MAIL_TO || 'jupitergauges@gmail.com';

    const payload = {
      referenceId,
      source,
      name,
      company,
      phone,
      email,
      product,
      toleranceClass,
      nominalSize,
      quantity,
      message,
      fileName: file ? file.originalname : ''
    };

    const adminEmail = buildAdminEnquiryEmail(payload);

    await transporter.sendMail({
      from: mailFrom,
      to: mailTo,
      replyTo: email || undefined,
      subject: adminEmail.subject,
      html: adminEmail.html,
      text: adminEmail.text,
      attachments: file
        ? [
            {
              filename: file.originalname,
              content: file.buffer,
              contentType: file.mimetype
            }
          ]
        : undefined
    });

    // Optional auto-reply confirmation to the customer
    if (process.env.SEND_AUTO_REPLY === 'true' && email) {
      const customerEmail = buildCustomerReplyEmail(payload);
      await transporter
        .sendMail({
          from: mailFrom,
          to: email,
          subject: customerEmail.subject,
          html: customerEmail.html,
          text: customerEmail.text
        })
        .catch((err) => {
          console.warn('[SMTP] Auto-reply failed:', err.message);
        });
    }

    return res.status(200).json({
      ok: true,
      referenceId,
      message: 'Enquiry sent successfully.'
    });
  } catch (err) {
    console.error('[SMTP] Failed to send enquiry:', err);
    return res.status(500).json({
      ok: false,
      message: 'Unable to send email right now. Please try again or contact +91 97663 64841.'
    });
  }
});

// Handle multer file size errors cleanly
app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      ok: false,
      message: 'Attachment exceeds the 15 MB limit.'
    });
  }
  return res.status(400).json({
    ok: false,
    message: err.message || 'Invalid request.'
  });
});

app.listen(PORT, () => {
  console.log(`[API] Jupiter Gauges SMTP server running at http://localhost:${PORT}`);
});
