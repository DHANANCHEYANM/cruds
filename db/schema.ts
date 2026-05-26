import {
  pgTable,
  serial,
  text,
} from "drizzle-orm/pg-core";

export const contactsTable = pgTable(
  "contacts",
  {

    id: serial("id")
      .primaryKey(),

    name: text("name")
      .notNull(),

    email: text("email")
      .notNull(),

    subject: text("subject"),

    message: text("message")
      .notNull(),
  }
);