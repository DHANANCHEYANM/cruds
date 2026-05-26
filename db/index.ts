import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { contactsTable } from './schema/contacts-schema';

export const db = drizzle(process.env.DATABASE_URL!);

async function main() {

  const contact: typeof contactsTable.$inferInsert = {
    name: 'Dhana',
    email: 'dhana@gmail.com',
    phone: '9876543210',
    subject: 'Project',
    message: 'Need quotation',
  };

  // INSERT
  await db.insert(contactsTable).values(contact);
  console.log('New contact created!');

  // SELECT
  const contacts = await db.select().from(contactsTable);
  console.log('All contacts:', contacts);

  // UPDATE
  await db
    .update(contactsTable)
    .set({
      subject: 'Updated Subject',
    })
    .where(eq(contactsTable.email, contact.email));

  console.log('Contact updated!');

  // DELETE
  await db
    .delete(contactsTable)
    .where(eq(contactsTable.email, contact.email));

  console.log('Contact deleted!');
}

main();