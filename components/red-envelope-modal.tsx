"use client"
import { useState } from "react"
import { X, Gift } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { db } from "@/lib/firebase" 
import { doc, updateDoc, increment, getDoc } from "firebase/firestore"

interface RedEnvelopeModalProps {
  isOpen: boolean
  onClose: () => void
  userId: string 
}

export function RedEnvelopeModal({ isOpen, onClose, userId }: RedEnvelopeModalProps) {
  const { t } = useLanguage()
  const [code, setCode] = useState("")
  const [status, setStatus] = useState<"input" | "wrong" | "claimed" | "success" | "loading">("input")
  const [amount, setAmount] = useState(0)
  const [showCongrats, setShowCongrats] = useState(false)

  const handleSubmit = async () => {
    // Hamara final secret code
    if (code.toUpperCase() === "VIMO9602") {
      setStatus("loading")
      try {
        const userRef = doc(db, "users", userId)
        
        // 1. Firebase mein ₹500 turant add karna
        await updateDoc(userRef, {
          balance: increment(500)
        })
        
        // 2. Success state set karna
        setAmount(500)
        setShowCongrats(true)
        setStatus("success")
      } catch (error: any) {
        console.error("Firebase Error:", error)
        setStatus("wrong")
      }
    } else {
      setStatus("wrong")
      setTimeout(() => setStatus("input"), 2000)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      {!showCongrats ? (
        <div className="bg-gradient-to-br from-[#1a4a6a] to-[#0a3a5a] rounded-2xl p-6 w-full max-w-sm border border-white/20 shadow-2xl relative">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Gift className="text-yellow-400 w-6 h-6" />
              <h3 className="text-xl font-bold text-white">Red Envelope</h3>
            </div>
            <button onClick={onClose} className="text-white/70 hover:text-white"><X /></button>
          </div>

          <p className="text-gray-300 text-sm mb-4">Enter your lucky gift code below</p>
          
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter VIMO9602..."
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white mb-4 focus:outline-none focus:border-yellow-400"
          />

          <button 
            onClick={handleSubmit} 
            disabled={status === "loading"}
            className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-extrabold py-3 rounded-lg hover:scale-105 transition-transform"
          >
            {status === "loading" ? "Processing..." : "Claim Now"}
          </button>

          {status === "wrong" && (
            <p className="text-red-400 text-center mt-3 font-bold animate-bounce">Invalid or Expired Code!</p>
          )}
        </div>
      ) : (
        /* Congratulations Screen - Final Design */
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 w-full max-w-sm border-4 border-yellow-400 shadow-[0_0_50px_rgba(234,179,8,0.3)] relative text-center">
           <h2 className="text-yellow-400 text-3xl font-black mb-2 italic">CONGRATULATIONS!</h2>
           
           <div className="py-6">
             <span className="text-white text-6xl font-black drop-shadow-lg">₹{amount}</span>
           </div>

           <p className="text-yellow-200 mb-8 font-medium">Successfully added to your VIMO wallet</p>
           
           <button 
             onClick={onClose} 
             className="w-full bg-yellow-400 text-red-800 font-black py-4 rounded-xl text-lg hover:bg-yellow-300 transition-colors shadow-lg"
           >
             CONFIRM
           </button>
        </div>
      )}
    </div>
  )
}
