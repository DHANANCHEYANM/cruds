

import { db } from "./index";

import { users } from "@/db/schema/auth-schema";

import { eq } from "drizzle-orm";

import { auth } from "@/lib/auth";




const usersToSeed = [

  {
    email: "admin@gmail.com",

    name: "Admin User",

    password: "admin@123",

    role: "admin",
  }

  
 
];


// =========================
// SEED USERS
// =========================

export async function seedUsers() {

  console.log(
    "🌱 Seeding users..."
  );


  // LOOP USERS
  for (const userData of usersToSeed) {


    // CHECK EXISTING USER
    const existingUser =
      await db

        .select()

        .from(users)

        .where(
          eq(
            users.email,
            userData.email
          )
        )

        .limit(1);


    // USER EXISTS
    if (existingUser.length > 0) {

      console.log(
        `⚠️ User already exists: ${userData.email}`
      );

      continue;
    }


    // CREATE USER
    await auth.api.signUpEmail({

      body: {

        email:
          userData.email,

        name:
          userData.name,

        password:
          userData.password,
      },
    });


    // UPDATE USER ROLE
    await db

      .update(users)

      .set({

        role:
          userData.role as string,

        emailVerified:
          true,
      })

      .where(
        eq(
          users.email,
          userData.email
        )
      );


    console.log(
      `✅ Created: ${userData.email}`
    );
  }


  console.log(
    "\n✅ Seeding Completed!"
  );


  // DISPLAY USERS
  usersToSeed.forEach((user) => {

    console.log(
      `\n👤 ${user.name}`
    );

    console.log(
      `📧 Email    : ${user.email}`
    );

    console.log(
      `🔑 Password : ${user.password}`
    );

    console.log(
      `🛡️ Role     : ${user.role}`
    );
  });
}


// =========================
// RUN SEED
// =========================

seedUsers();