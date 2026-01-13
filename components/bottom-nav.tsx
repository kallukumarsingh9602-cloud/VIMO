"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, User, TrendingUp, Wallet } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const navItems = [
  { key: "home", href: "/", icon: Home },
  { key: "profit", href: "/profit", icon: TrendingUp },
  { key: "fund", href: "/fund", icon: Wallet },
  { key: "profile", href: "/profile", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()
  const { t } = useLanguage()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#1a3a5a] border-t border-white/10 px-4 py-2 lg:py-3 z-50">
      <div className="max-w-4xl mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-colors ${
                isActive ? "text-yellow-400" : "text-white/70 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
              <span className="text-xs font-medium">{t(item.key)}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
