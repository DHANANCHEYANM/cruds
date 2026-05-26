// lib/email/email-service.ts

import { render }
from "@react-email/render";

import { createElement }
from "react";

import nodemailer
from "nodemailer";


// =========================
// EMAIL TEMPLATES
// =========================

import WelcomeEmail
from "@/emails/templates/welcomeEmail";

import ResetPasswordEmail
from"@/emails/resetpassword/resetpassword";

import ContactEmail
from "@/emails/templates/contactEmail";


// =========================
// SMTP TRANSPORTER
// =========================

const transporter =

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
// EMAIL SERVICE
// =========================

export class EmailService {


  // =========================
  // COMMON EMAIL FUNCTION
  // =========================

  private static async send({

    template,
    props,
    to,
    subject,

  }: {

    template:
      React.ComponentType<any>;

    props: any;

    to: string;

    subject: string;
  }) {

    try {

      // =========================
      // CONVERT TEMPLATE TO HTML
      // =========================

      const html =

        await render(

          createElement(
            template,
            props
          )
        );


      // =========================
      // SEND EMAIL
      // =========================

      await transporter.sendMail({

        from:
          process.env
            .SMTP_FROM_EMAIL,

        to,

        subject,

        html,
      });


      console.log(

        `✅ ${subject} email sent to ${to}`
      );

    } catch (error) {

      console.error(

        "❌ Email send error:",

        error
      );

      throw error;
    }
  }


  // =========================
  // WELCOME EMAIL
  // =========================

  static async sendWelcomeEmail({

    email,
    username,

  }: {

    email: string;

    username: string;
  }) {

    await this.send({

      template:
        WelcomeEmail,

      props: {

        username,
      },

      to: email,

      subject:
        "Welcome to Our Platform",
    });
  }


  // =========================
  // RESET PASSWORD EMAIL
  // =========================

  static async sendResetPasswordEmail({

    email,
    url,

  }: {

    email: string;

    url: string;
  }) {

    await this.send({

      template:
        ResetPasswordEmail,

      props: {

        email,
        url,
      },

      to: email,

      subject:
        "Reset Your Password",
    });
  }


  // =========================
  // CONTACT EMAIL
  // =========================

  static async sendContactEmail({

    name,
    email,
    phone,
    company,
    group,
    subject,
    message,

  }: {

    name: string;

    email: string;

    phone: string;

    company?: string;

    group?: string;

    subject?: string;

    message?: string;

  }) {

    await this.send({

      template:
        ContactEmail,

      props: {

        name,
        email,
        phone,
        company,
        group,
        subject,
        message,
      },

      to:
        process.env
          .CONTACT_RECEIVER_EMAIL ||

        "admin@gmail.com",

      subject:
        subject ||

        "New Contact Message",
    });
  }


  // =========================
  // VERIFY SMTP
  // =========================

  static async verifySMTP() {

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
}