"use client"

import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/contexts/language-context"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-[#2378a4] text-white font-sans">
      <div className="max-w-4xl mx-auto pb-24">
        <Header />

        <div className="px-4 mt-4">
          <Link href="/" className="inline-flex items-center gap-2 text-yellow-400 mb-4">
            <ArrowLeft className="w-5 h-5" />
            <span>{t("backToHome")}</span>
          </Link>

          <h1 className="text-2xl lg:text-3xl font-bold mb-4">{t("aboutVimo")}</h1>

          <div className="bg-gradient-to-br from-[#1a4a6a] to-[#0a3a5a] rounded-xl p-6 border border-white/10">
            <p className="text-gray-200 leading-relaxed">
              VISUAL INVESTMENT MOVIE ORGANISATION (VIMO) is a revolutionary platform that combines your love for cinema
              with smart investment opportunities. Our mission is to empower individuals through the entertainment
              industry.
            </p>
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  )
}
