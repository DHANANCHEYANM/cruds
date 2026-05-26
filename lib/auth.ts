import { betterAuth } from "better-auth";

import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { db } from "@/db";

import {

  users,
  accounts,
  sessions,
  verifications,

} from "@/db/schema/";

import { EmailService } from "@/lib/email/email.service";


// =========================
// AUTH CONFIG
// =========================

export const auth = betterAuth({

  // DATABASE
  database: drizzleAdapter(db, {

    provider: "pg",

    schema: {

      user: users,

      account: accounts,

      session: sessions,

      verification: verifications,

    },
  }),


  // EMAIL & PASSWORD LOGIN
  emailAndPassword: {

    enabled: true,

    sendResetPassword: async ({

      user,
      url,

    }) => {

      await EmailService.sendResetPasswordEmail({

        email: user.email,

        url,

      });
    },
  },


  // GOOGLE LOGIN
  socialProviders: {

    google: {

      clientId:
        process.env.GOOGLE_CLIENT_ID ?? "",

      clientSecret:
        process.env.GOOGLE_CLIENT_SECRET ?? "",
    },
  },
});