
// We are creating an **`Email` utility class** to send emails to users.

// We write:
// To automate sending emails like **welcome emails** and **password reset emails** instead of writing email logic repeatedly.

// We use:
// Whenever the application needs to communicate with users through email.

// What does it use?

//Nodemailer → Actually sends the email.

//Pug → Creates beautiful HTML email templates.

//html-to-text → Converts HTML emails into plain text versions for better compatibility.

// ------

//What can it do?

//`sendWelcome()` → Sends a welcome email after registration.

//sendPasswordReset()→ Sends a password reset email with a reset link.

// -----

//Development vs Production

// Development: Use tools like Mailtrap to test emails safely without sending them to real users.
// Production: Use email services like SendGrid to deliver actual emails to customers.

// ---

// > This `Email` class centralizes all email-related tasks, making it easy to send professional emails to users whenever needed.

// > Think of it as the application's digital post office — it prepares the message, chooses the recipient, and delivers important notifications automatically.



const nodemailer = require("nodemailer");

const sendEmail = async (options) => {

    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USERNAME,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    const message = {
        from: process.env.EMAIL_FROM,
        to: options.email,
        subject: options.subject,
        text: options.message,
    };

    await transporter.sendMail(message);
};

module.exports = sendEmail;
// mail traps for development
//  this service, you can fake to send emails to clients, but these emails will then never reach these clients, and instead be trapped in your Mailtrap,
// And so that way you cannot accidentally send some development emails to all of your clients or users,

// webside used for dealing emails
// SendGrid provides an SMTP service that allows you to deliver your email via its servers instead of  own client or server
// Make up any email address @mailsac.com and you can instantly receive mail. No need to create the email first! Everything is public, unless you create an account.
