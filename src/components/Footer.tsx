
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation("footer");

  return (
    <footer className="bg-[linear-gradient(to_bottom,transparent,rgba(0,0,4,0.5)),linear-gradient(to_right,#80601a_0%,#783842_14%,#431b46_40%,#371740_65%,#522044_100%)] py-4 gap-3 px-12 flex flex-col text-white">
        <div className="flex justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-white/90">{t("contact")}</span>
            <img src="/images/contato-email.png" alt={t("contact:emailImageAlt")} className="h-auto w-40 max-w-full" />
          </div>

          <div>
            <span>{t("code")}</span>
            <a href="https://github.com/Ket-USP/website-ket"> Github</a>
          </div>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-white/90">© 2026 Ket — ICMC USP | IFSC - USP</span>
          <div>
            <span>{t("developed")}</span>
            <a href="https://github.com/reckatt"> Reckat</a>
          </div>
        </div>
    </footer>
  );
}
