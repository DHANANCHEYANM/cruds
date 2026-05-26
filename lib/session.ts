import { NextRequest } from "next/server";


// =========================
// GET SESSION FROM COOKIE
// =========================

export async function getSessionFromCookie(
  request: NextRequest
) {

  // GET SESSION TOKEN
  const sessionToken =

    request.cookies.get(
      "better-auth.session_token"
    )?.value;


  // NO SESSION
  if (!sessionToken) {

    return null;
  }


  try {

    // FETCH SESSION
    const response = await fetch(

      new URL(
        "/api/auth/get-session",
        request.url
      ).toString(),

      {
        headers: {

          cookie:
            `better-auth.session_token=${sessionToken}`,

        },

        cache: "no-store",
      }
    );


    // INVALID SESSION
    if (!response.ok) {

      return null;
    }


    // RETURN SESSION
    const session =
      await response.json();

    return session ?? null;

  } catch (error) {

    console.error(error);

    return null;
  }
}