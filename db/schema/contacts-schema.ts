import {
  pgTable,
  integer,
  varchar,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const contactsTable = pgTable("contacts", {

  id: integer("id")
    .primaryKey()
    .generatedAlwaysAsIdentity(),

  name: varchar("name", {
    length: 255,
  }).notNull(),

  email: varchar("email", {
    length: 255,
  })
    .notNull()
    .unique(),

  phone: varchar("phone", {
    length: 20,
  }).notNull(),

  company: varchar("company", {
    length: 255,
  }),

  group: varchar("group", {
    length: 100,
  }),

  subject: varchar("subject", {
    length: 255,
  }),

  message: text("message"),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});