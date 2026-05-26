// db/auth-schema.ts

import {

  pgTable,
  text,
  boolean,
  timestamp,

} from "drizzle-orm/pg-core";


// =========================
// USERS TABLE
// =========================

export const users =

  pgTable("users", {

    id:
      text("id")
        .primaryKey(),

    name:
      text("name")
        .notNull(),

    email:
      text("email")
        .notNull()
        .unique(),

    role:
      text("role")
        .notNull()
        .default("user"),

    emailVerified:
      boolean("email_verified")
        .notNull()
        .default(false),

    image:
      text("image"),

    createdAt:
      timestamp("created_at")
        .defaultNow()
        .notNull(),

    updatedAt:
      timestamp("updated_at")
        .defaultNow()
        .notNull(),
  });


// =========================
// ACCOUNTS TABLE
// =========================

export const accounts =

  pgTable("accounts", {

    id:
      text("id")
        .primaryKey(),

    accountId:
      text("account_id")
        .notNull(),

    providerId:
      text("provider_id")
        .notNull(),

    userId:
      text("user_id")
        .notNull(),

    accessToken:
      text("access_token"),

    refreshToken:
      text("refresh_token"),

    password:
      text("password"),

    createdAt:
      timestamp("created_at")
        .defaultNow()
        .notNull(),

    updatedAt:
      timestamp("updated_at")
        .defaultNow()
        .notNull(),
  });


// =========================
// SESSIONS TABLE
// =========================

export const sessions =

  pgTable("sessions", {

    id:
      text("id")
        .primaryKey(),

    token:
      text("token")
        .notNull(),

    userId:
      text("user_id")
        .notNull(),

    expiresAt:
      timestamp("expires_at")
        .notNull(),

    createdAt:
      timestamp("created_at")
        .defaultNow()
        .notNull(),

    updatedAt:
      timestamp("updated_at")
        .defaultNow()
        .notNull(),
  });


// =========================
// VERIFICATIONS TABLE
// =========================

export const verifications =

  pgTable("verifications", {

    id:
      text("id")
        .primaryKey(),

    identifier:
      text("identifier")
        .notNull(),

    value:
      text("value")
        .notNull(),

    expiresAt:
      timestamp("expires_at")
        .notNull(),

    createdAt:
      timestamp("created_at")
        .defaultNow()
        .notNull(),

    updatedAt:
      timestamp("updated_at")
        .defaultNow()
        .notNull(),
  });