import nodemailer from 'nodemailer';

/**
 * Creates a reusable Nodemailer SMTP transporter from environment variables.
 */
export function createMailer() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error(
      'Missing SMTP configuration. Please set SMTP_HOST, SMTP_USER, and SMTP_PASS in server/.env'
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass }
  });
}

/**
 * Verifies SMTP connectivity on server startup without crashing the process.
 */
export async function verifyMailer(transporter) {
  try {
    await transporter.verify();
    console.log('[SMTP] Connection verified and ready to send emails.');
    return true;
  } catch (err) {
    console.error('[SMTP] Verification failed:', err.message);
    return false;
  }
}
