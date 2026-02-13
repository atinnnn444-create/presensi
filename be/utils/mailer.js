import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  logger: true,
  debug: true,
});


export const sendResetPasswordEmail = async (email, token) => {
  try {
    await transporter.sendMail({
      from: `"sipensa" <${process.env.EMAIL_USER}>`, // ⬅️ WAJIB
      to: email,
      subject: "Reset Password SIPENSA",
      html: `
        <p>Klik link berikut untuk reset password:</p>
        <a href="http://localhost:3000/reset-password/${token}">
          Reset Password
        </a>
        <p>Link berlaku 15 menit.</p>
      `,
    });

    console.log("EMAIL TERKIRIM KE:", email);
  } catch (err) {
    console.error("EMAIL ERROR DETAIL:", err);
    throw err; // ⬅️ BIAR KETAHUAN DI CONTROLLER
  }
};
