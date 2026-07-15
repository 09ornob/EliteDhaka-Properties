const nodemailer = require('nodemailer');
const config = require('../config/env');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  if (!config.email.host || !config.email.user) {
    // eslint-disable-next-line no-console
    console.warn('[email] SMTP not configured — emails will be logged instead of sent.');
    return null;
  }

  transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    secure: config.email.secure,
    auth: { user: config.email.user, pass: config.email.pass },
  });

  return transporter;
}

/**
 * Sends an email. Falls back to console logging if SMTP isn't configured,
 * so the app keeps working in local/dev environments without crashing flows
 * like "forgot password" or "new lead notification".
 */
async function sendEmail({ to, subject, html, text }) {
  const t = getTransporter();

  if (!t) {
    // eslint-disable-next-line no-console
    console.log(`[email:dev] To: ${to} | Subject: ${subject}`);
    return { delivered: false, devMode: true };
  }

  const info = await t.sendMail({
    from: config.email.from,
    to,
    subject,
    text: text || undefined,
    html: html || undefined,
  });

  return { delivered: true, messageId: info.messageId };
}

module.exports = sendEmail;
