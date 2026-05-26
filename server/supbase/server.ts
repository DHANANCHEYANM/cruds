
"use server";

import { db } from "@/db";

import { contactsTable } from "@/db/schema/contacts-schema";

import { eq } from "drizzle-orm";



export async function getContacts() {

  try {

    const allContacts =
      await db

        .select()

        .from(contactsTable);

    return allContacts;

  } catch (error) {

    console.error(
      "Get Contacts Error:",
      error
    );

    return [];
  }
}


// =========================
// DELETE CONTACT
// =========================

export async function deleteContact(
  id: number
) {

  try {

    await db

      .delete(contactsTable)

      .where(
        eq(
          contactsTable.id,
          id
        )
      );

    return {
      success: true,
    };

  } catch (error) {

    console.error(
      "Delete Contact Error:",
      error
    );

    return {
      success: false,
    };
  }
}