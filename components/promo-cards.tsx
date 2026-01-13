"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

interface PromoCardsProps {
  onRedEnvelopeClick: () => void
}

export function PromoCards({ onRedEnvelopeClick }: PromoCardsProps) {
  const { t } = useLanguage()

  return (
    <div className="px-4 mt-4 grid grid-cols-2 gap-3">
      {/* Lucky Wheel - Professional lucky wheel design with full background */}
      <Link
        href="/lucky-wheel"
        className="rounded-xl relative overflow-hidden hover:scale-[1.02] transition-transform border border-yellow-500/30 shadow-lg min-h-[80px]"
      >
        {/* Full background image */}
        <img src="/lucky-wheel-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a5a]/60 to-transparent" />
        {/* Content */}
        <div className="relative z-10 p-3 lg:p-4 flex items-center justify-center gap-2 h-full min-h-[80px]">
          <span className="text-yellow-400 font-black text-base lg:text-lg tracking-wide drop-shadow-lg">
            {t("luckyWheel")}
          </span>
        </div>
      </Link>

      {/* Red Envelope - Full background coverage */}
      <button
        onClick={onRedEnvelopeClick}
        className="rounded-xl relative overflow-hidden hover:scale-[1.02] transition-transform border border-red-500/30 shadow-lg min-h-[80px] text-left"
      >
        {/* Full background image */}
        <img src="/red-envelope-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#5a2a2a]/60 to-transparent" />
        {/* Content */}
        <div className="relative z-10 p-3 lg:p-4 flex items-center justify-center gap-2 h-full min-h-[80px]">
          <span className="text-cyan-400 font-black text-base lg:text-lg tracking-wide drop-shadow-lg">
            {t("redEnvelope")}
          </span>
        </div>
      </button>
    </div>
  )
}
