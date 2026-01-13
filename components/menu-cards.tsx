"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

const menuItems = [
  {
    key: "aboutVimo",
    href: "/about",
    bgImage: "/about-vimo-bg.jpg",
    gradient: "from-[#1a4a6a]/70 via-[#1a5a7a]/50 to-transparent",
  },
  {
    key: "startEarningMoney",
    href: "/earnings",
    bgImage: "/earning-money-bg.jpg",
    gradient: "from-[#1a4a6a]/70 via-[#1a5a7a]/50 to-transparent",
  },
  {
    key: "joinVimo",
    href: "/join",
    bgImage: "/join-vimo-bg.jpg",
    gradient: "from-[#0a5a4a]/70 via-[#0a6a5a]/50 to-transparent",
  },
  {
    key: "growthPoint",
    href: "/growth",
    bgImage: "/growth-point-bg.jpg",
    gradient: "from-[#0a5a4a]/70 via-[#0a6a5a]/50 to-transparent",
  },
  {
    key: "inviteFriend",
    href: "/invite",
    bgImage: "/invite-friend-bg.jpg",
    gradient: "from-[#0a5a4a]/70 via-[#0a6a5a]/50 to-transparent",
  },
]

export function MenuCards() {
  const { t } = useLanguage()

  return (
    <div className="px-4 mt-4 space-y-3">
      {menuItems.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className="block rounded-xl relative overflow-hidden hover:scale-[1.02] transition-transform border border-white/20 shadow-lg"
        >
          <img
            src={item.bgImage || "/placeholder.svg"}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient overlay for text readability */}
          <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient}`} />
          {/* Content */}
          <div className="relative z-10 p-4 lg:p-6 min-h-[80px] lg:min-h-[100px] flex items-center">
            <h3 className="text-xl lg:text-2xl font-bold text-white drop-shadow-lg tracking-wide">{t(item.key)}</h3>
          </div>
        </Link>
      ))}
    </div>
  )
}
