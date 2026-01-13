"use client"

import { Volume2 } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function SpeakerTicker() {
  const { t } = useLanguage()

  const welcomeText = `VISUAL INVESTMENT MOVIE ORGANISATION (VIMO) - Empowering Your Future Through Cinema! Welcome to VIMO (Visual Investment Movie Organisation), the premier platform where movie passion meets financial growth. We are a global organisation dedicated to movie promotion and strategic investment, offering you a unique way to earn by rating the world's biggest films. Why Choose VIMO? Movie Rating Tasks: Earn consistent profits by providing valuable ratings for major production houses. The 10-Level Growth System: Start your journey at Level 1 with 5 daily tasks. As you upgrade your VIP level, your earning capacity grows significantly. The Ultimate Goal (Level 10): Once you reach our Maximum Level (Level 10), you will unlock the full power of VIMO with a massive 650 tasks every single day! High-Yield Investment Funds: Diversify your earnings with our investment funds. Choose from top-tier companies, view your daily percentage returns, and grow your capital securely. Instant Recharge & Reliable Withdrawals: We offer Instant Recharge for seamless upgrades and a guaranteed 24-hour withdrawal system via Bank Account or UPI. At VISUAL INVESTMENT MOVIE ORGANISATION, we believe in transparency, speed, and massive growth. Join us today and start your journey to Level 10!`

  return (
    <div className="mx-4 mt-4 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 rounded-full flex items-center p-1 overflow-hidden">
      <div className="bg-[#1a3a5a] rounded-full p-2 flex-shrink-0">
        <Volume2 className="w-5 h-5 lg:w-6 lg:h-6 text-gray-300" />
      </div>
      <div className="flex-1 overflow-hidden mx-2">
        <div className="ticker-wrapper">
          <p className="ticker-text text-white text-sm font-medium whitespace-nowrap">{welcomeText}</p>
        </div>
      </div>
      <button className="bg-white text-red-600 px-4 py-1 lg:px-6 lg:py-2 rounded-full text-sm font-bold flex-shrink-0 hover:bg-gray-100 transition-colors">
        {t("update")}
      </button>
    </div>
  )
}
