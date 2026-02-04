"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { VIMOHome } from "@/components/vimo-home"
import { auth } from "@/lib/firebase"
import { onAuthStateChanged } from "firebase/auth"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true)
        setIsLoading(false)
      } else {
        router.push("/login")
      }
    })

    return () => unsubscribe()
  }, [router])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen bg-[#2378a4]"><div className="text-white">Loading...</div></div>
  }

  return isLoggedIn ? <VIMOHome /> : null
}
