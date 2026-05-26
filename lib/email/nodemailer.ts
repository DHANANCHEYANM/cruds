// lib/email/nodemailer.ts

import nodemailer
from "nodemailer";


// =========================
// CONTACT EMAIL TYPE
// =========================

type ContactEmailPayload = {

  name: string;

  email: string;

  phone: string;

  company?: string;

  group?: string;

  subject?: string;

  message?: string;
};


// =========================
// SMTP TRANSPORTER
// =========================

export const transporter =

  nodemailer.createTransport({

    host:
      process.env.SMTP_HOST,

    port:
      Number(
        process.env.SMTP_PORT
      ),

    secure: false,

    auth: {

      user:
        process.env.SMTP_USER,

      pass:
        process.env.SMTP_PASSWORD,
    },
  });


// =========================
// SEND CONTACT EMAIL
// =========================

export async function sendContactEmail(

  payload: ContactEmailPayload
) {

  try {

    // =========================
    // GET FORM DATA
    // =========================

    const {

      name,
      email,
      phone,
      company,
      group,
      subject,
      message,

    } = payload;


    // =========================
    // SEND EMAIL
    // =========================

    const info =

      await transporter.sendMail({

        from:
          process.env
            .SMTP_FROM_EMAIL,

        to:
          process.env
            .CONTACT_RECEIVER_EMAIL,

        subject:
          subject ||

          "New Contact Form Submission",


        // =========================
        // EMAIL TEMPLATE
        // =========================

        html: `

          <div
            style="
              font-family: Arial, sans-serif;
              padding: 20px;
            "
          >

            <h2>
              New Contact Message
            </h2>

            <p>

              <strong>Name:</strong>

              ${name}

            </p>

            <p>

              <strong>Email:</strong>

              ${email}

            </p>

            <p>

              <strong>Phone:</strong>

              ${phone}

            </p>

            <p>

              <strong>Company:</strong>

              ${company || "-"}

            </p>

            <p>

              <strong>Group:</strong>

              ${group || "-"}

            </p>

            <p>

              <strong>Subject:</strong>

              ${subject || "No Subject"}

            </p>

            <p>

              <strong>Message:</strong>

            </p>

            <div
              style="
                padding: 15px;
                background: #f4f4f4;
                border-radius: 8px;
              "
            >

              ${message || "-"}

            </div>

          </div>
        `,
      });


    // =========================
    // SUCCESS LOG
    // =========================

    console.log(

      "✅ Email sent successfully:",

      info.messageId
    );


    return info;

  } catch (error) {

    // =========================
    // ERROR
    // =========================

    console.error(

      "❌ Failed to send email:",

      error
    );

    throw error;
  }
}


// =========================
// VERIFY SMTP
// =========================

export async function verifySMTP() {

  try {

    await transporter.verify();

    console.log(
      "✅ SMTP server is ready"
    );

  } catch (error) {

    console.error(
      "❌ SMTP verification failed:",
      error
    );
  }
}