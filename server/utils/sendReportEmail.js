const nodemailer = require("nodemailer");

async function sendReportEmail(to, reportId) {
  const transporter = nodemailer.createTransport({
    host: "smtp.resend.com",
    port: 2465,
    secure: true,
    auth: { user: "resend", pass: process.env.RESEND_API_KEY },
    connectionTimeout: 8000,
  });

  await transporter.sendMail({
    from: "onboarding@resend.dev",
    to,
    subject: "Your LLM savings report",
    text: `View your report: ${process.env.CLIENT_URL}/r/${reportId}`,
  });
}

module.exports = sendReportEmail;
