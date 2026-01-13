"use client"

const companies = [
  // Multinational Tech Companies
  { name: "TechGlobal", logo: "/company-techglobal.jpg" },
  { name: "DigiCorp", logo: "/company-digicorp.jpg" },
  { name: "CloudNex", logo: "/company-cloudnex.jpg" },
  { name: "DataSync", logo: "/company-datasync.jpg" },
  { name: "NetVision", logo: "/company-netvision.jpg" },
  { name: "CyberPrime", logo: "/company-cyberprime.jpg" },
  { name: "SmartEdge", logo: "/company-smartedge.jpg" },
  { name: "InnovateTech", logo: "/company-innovatetech.jpg" },
  { name: "GlobalNet", logo: "/company-globalnet.jpg" },
  { name: "FutureSoft", logo: "/company-futuresoft.jpg" },
  // Finance & Investment Companies
  { name: "WealthMax", logo: "/company-wealthmax.jpg" },
  { name: "InvestPro", logo: "/company-investpro.jpg" },
  { name: "CapitalOne", logo: "/company-capitalone.jpg" },
  { name: "TrustBank", logo: "/company-trustbank.jpg" },
  { name: "FinanceHub", logo: "/company-financehub.jpg" },
  { name: "GoldVest", logo: "/company-goldvest.jpg" },
  { name: "SecureWealth", logo: "/company-securewealth.jpg" },
  { name: "PrimeInvest", logo: "/company-primeinvest.jpg" },
  { name: "AssetGrow", logo: "/company-assetgrow.jpg" },
  { name: "MoneyWise", logo: "/company-moneywise.jpg" },
  // Film Production Companies
  { name: "CinemaWorld", logo: "/company-cinemaworld.jpg" },
  { name: "StarStudios", logo: "/company-starstudios.jpg" },
  { name: "DreamFilms", logo: "/company-dreamfilms.jpg" },
  { name: "GlobalPictures", logo: "/company-globalpictures.jpg" },
  { name: "EpicEntertainment", logo: "/company-epicentertainment.jpg" },
  { name: "VisionaryFilms", logo: "/company-visionaryfilms.jpg" },
  { name: "MegaMovies", logo: "/company-megamovies.jpg" },
  { name: "PremierStudios", logo: "/company-premierstudios.jpg" },
  { name: "BollywoodKings", logo: "/company-bollywoodkings.jpg" },
  { name: "HollywoodDreams", logo: "/company-hollywooddreams.jpg" },
]

export function CompanySlider() {
  return (
    <div className="mx-4 mt-4 bg-gradient-to-r from-[#1a3a5a] to-[#0a4a6a] rounded-xl p-4 border border-yellow-400/30">
      <h4 className="text-center text-yellow-400 font-bold text-sm mb-3 tracking-wide">OUR PARTNER COMPANIES</h4>
      <div className="overflow-hidden">
        <div className="flex company-scroll" style={{ width: "max-content" }}>
          {/* First set of companies */}
          {companies.map((company, i) => (
            <div
              key={`first-${company.name}-${i}`}
              className="flex-shrink-0 w-24 h-14 mx-2 bg-white rounded-lg flex items-center justify-center p-1 border border-yellow-400/30 shadow-md"
            >
              <img
                src={company.logo || "/placeholder.svg"}
                alt={company.name}
                className="h-full w-full object-contain rounded"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {companies.map((company, i) => (
            <div
              key={`second-${company.name}-${i}`}
              className="flex-shrink-0 w-24 h-14 mx-2 bg-white rounded-lg flex items-center justify-center p-1 border border-yellow-400/30 shadow-md"
            >
              <img
                src={company.logo || "/placeholder.svg"}
                alt={company.name}
                className="h-full w-full object-contain rounded"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
