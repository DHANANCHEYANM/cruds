"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { signInWithPassword } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const result =
      await signInWithPassword({
        email,
        password,
      });

    if (result?.error) {
      setError(
        result.error.message ||
          "Invalid credentials"
      );
      setLoading(false);
      return;
    }

    router.push("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white px-4">

      <div className="w-full max-w-md rounded-2xl border border-gray-700 bg-zinc-900 p-6 shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-2">
          Login
        </h1>

        <p className="text-center text-gray-400 mb-6">
          Welcome back
        </p>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full mt-1 p-2 rounded-md bg-black border border-gray-600 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="text-sm">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full mt-1 p-2 rounded-md bg-black border border-gray-600 outline-none"
              required
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm mb-4">
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-lime-400 text-black py-2 rounded-md font-semibold hover:bg-lime-300"
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>

          {/* Forgot Password */}
          <div className="text-right mt-3">
            <Link
              href="/forgotpassword"
              className="text-sm text-gray-400 hover:text-white"
            >
              Forgot Password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}