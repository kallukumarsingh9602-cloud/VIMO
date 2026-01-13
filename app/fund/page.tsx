"use client"

import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/contexts/language-context"

export default function FundPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-[#2378a4] text-white font-sans">
      <div className="max-w-4xl mx-auto pb-24">
        <Header />

        <div className="px-4 mt-4">
          <h1 className="text-2xl lg:text-3xl font-bold mb-4">{t("fund")}</h1>

          <div className="bg-gradient-to-br from-[#1a4a6a] to-[#0a3a5a] rounded-xl p-6 border border-white/10">
            <p className="text-gray-200 leading-relaxed">
              Manage your funds, deposits, and 24h withdrawals via Bank/UPI.
            </p>
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  )
}
