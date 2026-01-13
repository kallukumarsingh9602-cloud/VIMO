"use client"

import { useState } from "react"
import { Header } from "./header"
import { ImageSlider } from "./image-slider"
import { SpeakerTicker } from "./speaker-ticker"
import { MenuCards } from "./menu-cards"
import { PromoCards } from "./promo-cards"
import { WelcomeCard } from "./welcome-card"
import { CompanySlider } from "./company-slider"
import { BottomNav } from "./bottom-nav"
import { RedEnvelopeModal } from "./red-envelope-modal"

export function VIMOHome() {
  const [showRedEnvelope, setShowRedEnvelope] = useState(false)

  return (
    <div className="min-h-screen bg-[#2378a4] text-white font-sans">
      <div className="max-w-4xl mx-auto pb-24">
        {/* Header */}
        <Header />

        {/* Logo - Never translates */}
        <div className="text-center mt-4">
          <h1 className="text-4xl lg:text-6xl font-black tracking-wider">
            <span className="bg-gradient-to-r from-pink-500 via-yellow-400 to-yellow-300 bg-clip-text text-transparent drop-shadow-lg">
              VIMO
            </span>
          </h1>
          <p className="text-xs lg:text-sm font-bold tracking-widest mt-1 bg-gradient-to-r from-orange-500 via-yellow-500 to-yellow-400 bg-clip-text text-transparent">
            VISUAL INVESTMENT MOVIE ORGANISATION
          </p>
        </div>

        {/* Image Slider */}
        <div className="relative">
          <ImageSlider />
        </div>

        {/* Speaker Ticker */}
        <SpeakerTicker />

        {/* Menu Cards */}
        <MenuCards />

        {/* Promo Cards */}
        <PromoCards onRedEnvelopeClick={() => setShowRedEnvelope(true)} />

        {/* Welcome Card */}
        <WelcomeCard />

        <CompanySlider />

        {/* Bottom Navigation */}
        <BottomNav />

        {/* Red Envelope Modal */}
        <RedEnvelopeModal isOpen={showRedEnvelope} onClose={() => setShowRedEnvelope(false)} />
      </div>
    </div>
  )
}
