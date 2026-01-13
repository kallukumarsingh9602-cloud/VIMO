"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "hi"

interface Translations {
  [key: string]: {
    en: string
    hi: string
  }
}

const translations: Translations = {
  support: { en: "Support", hi: "सहायता" },
  language: { en: "LANGUAGE", hi: "भाषा" },
  aboutVimo: { en: "About VIMO", hi: "VIMO के बारे में" },
  startEarningMoney: { en: "Start Earning Money", hi: "पैसा कमाना शुरू करें" },
  joinVimo: { en: "Join VIMO", hi: "VIMO से जुड़ें" },
  growthPoint: { en: "Growth Point", hi: "विकास बिंदु" },
  inviteFriend: { en: "Invite Friend", hi: "मित्र को आमंत्रित करें" },
  luckyWheel: { en: "LUCKY WHEEL", hi: "लकी व्हील" },
  redEnvelope: { en: "RED ENVELOPE", hi: "रेड एनवेलप" },
  home: { en: "Home", hi: "होम" },
  profit: { en: "Profit", hi: "लाभ" },
  fund: { en: "Fund", hi: "फंड" },
  profile: { en: "Profile", hi: "प्रोफाइल" },
  update: { en: "UPDATE", hi: "अपडेट" },
  welcomeTitle: { en: "Welcome to VIMO", hi: "VIMO में आपका स्वागत है" },
  welcomeTagline: {
    en: "VISUAL INVESTMENT MOVIE ORGANISATION (VIMO) - Empowering Your Future Through Cinema!",
    hi: "विजुअल इन्वेस्टमेंट मूवी ऑर्गनाइजेशन (VIMO) - सिनेमा के माध्यम से आपके भविष्य को सशक्त बनाना!",
  },
  welcomeIntro: {
    en: "Welcome to VIMO (Visual Investment Movie Organisation), the premier platform where movie passion meets financial growth. We are a global organisation dedicated to movie promotion and strategic investment, offering you a unique way to earn by rating the world's biggest films.",
    hi: "VIMO (विजुअल इन्वेस्टमेंट मूवी ऑर्गनाइजेशन) में आपका स्वागत है, प्रमुख प्लेटफॉर्म जहां फिल्मों का जुनून वित्तीय विकास से मिलता है। हम फिल्म प्रचार और रणनीतिक निवेश के लिए समर्पित एक वैश्विक संगठन हैं, जो आपको दुनिया की सबसे बड़ी फिल्मों को रेटिंग देकर कमाई करने का एक अनूठा तरीका प्रदान करते हैं।",
  },
  whyChooseTitle: { en: "Why Choose VIMO?", hi: "VIMO क्यों चुनें?" },
  ratingTasksTitle: { en: "Movie Rating Tasks:", hi: "मूवी रेटिंग टास्क:" },
  ratingTasksDesc: {
    en: "Earn consistent profits by providing valuable ratings for major production houses.",
    hi: "प्रमुख प्रोडक्शन हाउस के लिए मूल्यवान रेटिंग प्रदान करके लगातार लाभ कमाएं।",
  },
  growthSystemTitle: { en: "The 10-Level Growth System:", hi: "10-स्तरीय विकास प्रणाली:" },
  growthSystemDesc: {
    en: "Start your journey at Level 1 with 5 daily tasks. As you upgrade your VIP level, your earning capacity grows significantly.",
    hi: "5 दैनिक कार्यों के साथ लेवल 1 से अपनी यात्रा शुरू करें। जैसे-जैसे आप अपने VIP स्तर को अपग्रेड करते हैं, आपकी कमाई की क्षमता काफी बढ़ जाती है।",
  },
  ultimateGoalTitle: { en: "The Ultimate Goal (Level 10):", hi: "अंतिम लक्ष्य (स्तर 10):" },
  ultimateGoalDesc: {
    en: "Once you reach our Maximum Level (Level 10), you will unlock the full power of VIMO with a massive 650 tasks every single day!",
    hi: "एक बार जब आप हमारे अधिकतम स्तर (स्तर 10) तक पहुंच जाते हैं, तो आप हर दिन 650 कार्यों के साथ VIMO की पूर्ण शक्ति को अनलॉक करेंगे!",
  },
  investmentFundsTitle: { en: "High-Yield Investment Funds:", hi: "उच्च-उपज निवेश फंड:" },
  investmentFundsDesc: {
    en: "Diversify your earnings with our investment funds. Choose from top-tier companies, view your daily percentage returns, and grow your capital securely.",
    hi: "हमारे निवेश फंड के साथ अपनी कमाई में विविधता लाएं। शीर्ष स्तरीय कंपनियों में से चुनें, अपने दैनिक प्रतिशत रिटर्न देखें, और अपनी पूंजी को सुरक्षित रूप से बढ़ाएं।",
  },
  withdrawalsTitle: { en: "Instant Recharge & Reliable Withdrawals:", hi: "तत्काल रिचार्ज और विश्वसनीय निकासी:" },
  withdrawalsDesc: {
    en: "We offer Instant Recharge for seamless upgrades and a guaranteed 24-hour withdrawal system via Bank Account or UPI.",
    hi: "हम सहज अपग्रेड के लिए तत्काल रिचार्ज और बैंक खाते या UPI के माध्यम से गारंटीकृत 24 घंटे निकासी प्रणाली प्रदान करते हैं।",
  },
  closingMessage: {
    en: "At VISUAL INVESTMENT MOVIE ORGANISATION, we believe in transparency, speed, and massive growth. Join us today and start your journey to Level 10!",
    hi: "विजुअल इन्वेस्टमेंट मूवी ऑर्गनाइजेशन में, हम पारदर्शिता, गति और बड़े पैमाने पर विकास में विश्वास करते हैं। आज ही हमसे जुड़ें और स्तर 10 तक अपनी यात्रा शुरू करें!",
  },
  enterCode: {
    en: "Please input your code and claim your money and enjoy your day",
    hi: "कृपया अपना कोड दर्ज करें और अपना पैसा प्राप्त करें और अपने दिन का आनंद लें",
  },
  wrongCode: { en: "Wrong code", hi: "गलत कोड" },
  codeAlreadyClaimed: {
    en: "This code has been claimed, change your code",
    hi: "यह कोड पहले ही दावा किया जा चुका है, अपना कोड बदलें",
  },
  congratulations: { en: "Congratulations!", hi: "बधाई हो!" },
  confirm: { en: "Confirm", hi: "पुष्टि करें" },
  backToHome: { en: "Back to Home", hi: "होम पर वापस जाएं" },
  submit: { en: "Submit", hi: "जमा करें" },
  close: { en: "Close", hi: "बंद करें" },
  partnerCompanies: { en: "Our Partner Companies", hi: "हमारी साझेदार कंपनियां" },
}

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"))
  }

  const t = (key: string): string => {
    return translations[key]?.[language] || key
  }

  return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
