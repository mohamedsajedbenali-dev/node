//task 5
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "@gmail.com",
    pass: "", 
  },
});

const mailOptions = {
  from: "@gmail.com",
  to: "@gmail.com",
  subject: "Hello from Node.js",
  text: "This email was sent using Node.js and Nodemailer!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log("Email sent: " + info.response);
  }
});