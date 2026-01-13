"use client"

import { useLanguage } from "@/contexts/language-context"

export function WelcomeCard() {
  const { t } = useLanguage()

  return (
    <div className="mx-4 mt-4 bg-gradient-to-br from-[#1a4a6a] to-[#0a3a5a] rounded-xl p-4 lg:p-6 border border-yellow-500/20 shadow-lg">
      <h3 className="text-lg lg:text-xl font-bold text-yellow-400 mb-3">{t("welcomeTitle")}</h3>
      <div className="text-sm lg:text-base text-gray-200 leading-relaxed space-y-3">
        <p className="font-semibold text-yellow-300">{t("welcomeTagline")}</p>
        <p>{t("welcomeIntro")}</p>
        <div>
          <p className="font-bold text-cyan-400 mt-2">{t("whyChooseTitle")}</p>
          <ul className="list-disc list-inside space-y-1 mt-1 ml-2">
            <li>
              <span className="text-yellow-400 font-semibold">{t("ratingTasksTitle")}</span> {t("ratingTasksDesc")}
            </li>
            <li>
              <span className="text-yellow-400 font-semibold">{t("growthSystemTitle")}</span> {t("growthSystemDesc")}
            </li>
            <li>
              <span className="text-yellow-400 font-semibold">{t("ultimateGoalTitle")}</span> {t("ultimateGoalDesc")}
            </li>
            <li>
              <span className="text-yellow-400 font-semibold">{t("investmentFundsTitle")}</span>{" "}
              {t("investmentFundsDesc")}
            </li>
            <li>
              <span className="text-yellow-400 font-semibold">{t("withdrawalsTitle")}</span> {t("withdrawalsDesc")}
            </li>
          </ul>
        </div>
        <p className="text-cyan-300 font-semibold mt-2">{t("closingMessage")}</p>
      </div>
    </div>
  )
}
