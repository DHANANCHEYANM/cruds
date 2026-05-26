import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: "http://localhost:3000",
});

export const {
  signIn,
  signOut,
  signUp,
  useSession,
} = authClient;

export const signInWithPassword = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  try {
    const result = await signIn.email({
      email,
      password,
      callbackURL: "/cruds",
    });

    if (result?.error) {
      console.log("Login Failed:", result.error.message);
    }

    return result;
  } catch (error) {
    console.error("Login Error:", error);

    return {
      error: {
        message: "Something went wrong",
      },
    };
  }
};