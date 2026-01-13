"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface RedEnvelopeModalProps {
  isOpen: boolean
  onClose: () => void
}

// Simulated Firebase data - in production, connect to actual Firebase
const mockFirebaseData: Record<string, { amount: number; claimed: boolean }> = {
  VIMO2024: { amount: 174.0, claimed: false },
  WELCOME100: { amount: 100.0, claimed: false },
  BONUS500: { amount: 500.0, claimed: true },
}

export function RedEnvelopeModal({ isOpen, onClose }: RedEnvelopeModalProps) {
  const { t } = useLanguage()
  const [code, setCode] = useState("")
  const [status, setStatus] = useState<"input" | "wrong" | "claimed" | "success">("input")
  const [amount, setAmount] = useState(0)
  const [showCongrats, setShowCongrats] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setCode("")
      setStatus("input")
      setAmount(0)
      setShowCongrats(false)
    }
  }, [isOpen])

  // Auto-add money if user closes without confirming
  useEffect(() => {
    if (showCongrats && amount > 0) {
      // This would normally update the user's balance in Firebase
      console.log(`[v0] Auto-adding ${amount} to user balance on close`)
    }
  }, [showCongrats, amount])

  const handleSubmit = () => {
    const data = mockFirebaseData[code.toUpperCase()]

    if (!data) {
      setStatus("wrong")
      setTimeout(() => {
        onClose()
      }, 1000)
      return
    }

    if (data.claimed) {
      setStatus("claimed")
      return
    }

    // Valid code
    setAmount(data.amount)
    setShowCongrats(true)
    setStatus("success")
  }

  const handleConfirm = () => {
    // Add money to balance - in production, update Firebase
    console.log(`[v0] Confirmed: Adding ${amount} to user balance`)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      {!showCongrats ? (
        <div className="bg-gradient-to-br from-[#1a4a6a] to-[#0a3a5a] rounded-2xl p-6 w-full max-w-sm border border-white/20 shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">{t("redEnvelope")}</h3>
            <button onClick={onClose} className="text-white/70 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          {status === "wrong" && (
            <div className="text-center py-8">
              <p className="text-red-400 text-lg font-bold">{t("wrongCode")}</p>
            </div>
          )}

          {status === "claimed" && (
            <div className="text-center py-8">
              <p className="text-yellow-400 text-lg font-bold">{t("codeAlreadyClaimed")}</p>
              <button
                onClick={() => setStatus("input")}
                className="mt-4 bg-yellow-500 text-black px-6 py-2 rounded-full font-bold"
              >
                Try Again
              </button>
            </div>
          )}

          {status === "input" && (
            <>
              <p className="text-gray-300 text-sm mb-4">{t("enterCode")}</p>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter code..."
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50 mb-4 focus:outline-none focus:border-yellow-400"
              />
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                {t("submit")}
              </button>
            </>
          )}
        </div>
      ) : (
        // Congratulations Popup
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-6 w-full max-w-sm border-4 border-yellow-400 shadow-2xl relative">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <div className="bg-yellow-400 text-red-800 px-4 py-1 rounded-full font-black text-sm">
              🎉 {t("congratulations")} 🎉
            </div>
          </div>

          <div className="text-center pt-6 pb-4">
            <div className="w-24 h-24 mx-auto mb-4">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <rect x="20" y="10" width="60" height="80" rx="5" fill="#dc2626" />
                <rect x="20" y="10" width="60" height="25" fill="#991b1b" />
                <circle cx="50" cy="35" r="12" fill="#fbbf24" />
                <text x="50" y="40" textAnchor="middle" fill="#991b1b" fontSize="14" fontWeight="bold">
                  ₹
                </text>
                <rect x="35" y="55" width="30" height="3" fill="#fbbf24" opacity="0.6" />
                <rect x="40" y="62" width="20" height="3" fill="#fbbf24" opacity="0.4" />
              </svg>
            </div>

            <p className="text-yellow-300 text-sm mb-2">You have received</p>
            <p className="text-5xl font-black text-yellow-400 mb-1">₹{amount.toFixed(2)}</p>
            <p className="text-yellow-300/70 text-xs mb-6">Added to your balance</p>

            <button
              onClick={handleConfirm}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-red-800 font-black py-3 rounded-xl hover:opacity-90 transition-opacity mb-3"
            >
              {t("confirm")}
            </button>

            <button onClick={onClose} className="text-yellow-300/70 text-sm underline hover:text-yellow-300">
              {t("backToHome")}
            </button>
          </div>

          <button
            onClick={onClose}
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/50 hover:text-white"
          >
            <X className="w-8 h-8" />
          </button>
        </div>
      )}
    </div>
  )
}
