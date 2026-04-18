const nodemailer = require('nodemailer');

/**
 * Send email utility using nodemailer.
 * Falls back gracefully if SMTP is not configured.
 */
const sendEmail = async ({ to, subject, html }) => {
  try {
    // If SMTP is not configured, log and skip
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log(`[Email Skipped] To: ${to} | Subject: ${subject}`);
      console.log('[Email] Configure SMTP_USER and SMTP_PASS in .env to enable email sending.');
      return { success: true, skipped: true };
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.ethereal.email',
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"Complaint Portal" <${process.env.FROM_EMAIL || 'noreply@complaintportal.com'}>`,
      to,
      subject,
      html,
    });

    console.log(`[Email Sent] To: ${to} | MessageId: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('[Email Error]', error.message);
    return { success: false, error: error.message };
  }
};

module.exports = sendEmail;
