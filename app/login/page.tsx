"use client"

import { FirebaseAuth } from "@/components/firebase-auth"

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#2378a4]">
      <div className="p-8 bg-white rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4 text-gray-800 text-center">Login / Sign Up</h1>
        <FirebaseAuth />
      </div>
    </div>
  )
}
