"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {

  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="flex justify-between items-center p-4 bg-black text-white">

      <Link href="/dashboard">
        <h1 className="text-xl font-bold cursor-pointer">
          AI Travel Planner
        </h1>
      </Link>

      <div className="flex gap-4">

        <Link
          href="/create-trip"
          className="bg-blue-500 px-3 py-2 rounded"
        >
          Create Trip
        </Link>
         <Link
          href="/dashboard"
          className="bg-blue-500 px-3 py-2 rounded"
        >
          Dashboard
        </Link>

        <button
          onClick={logout}
          className="bg-red-500 px-3 py-2 rounded"
        >
          Logout
        </button>

      </div>
    </div>
  );
}