

import Link from "next/link";

import { Button }
from "@/components/ui/button";


export default function Home() {

  return (

    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center shadow-2xl">

      

        <h1 className="text-4xl font-bold text-white mb-3">

          Welcome

        </h1>

        <p className="text-zinc-400 mb-8">

          Login to continue to your dashboard

        </p>


      

        <Link href="/login">

          <Button
            className="w-full bg-lime-400 hover:bg-lime-300 text-black font-semibold py-6 text-lg rounded-2xl"
          >

            Login

          </Button>

        </Link>

      </div>

    </div>
  );
}