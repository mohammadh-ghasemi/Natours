const nodemailer = require('nodemailer');

const sendMail = async options => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: 587,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD
    }
  });
  const mailOptions = {
    from: '"Merghez" <merghez@gmail.com>',
    to: options.email,
    subject: options.subject,
    text: options.message // Plain-text version of the message
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendMail;
