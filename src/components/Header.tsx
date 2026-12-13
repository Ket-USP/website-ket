import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import KetLogoTitle from "../../public/images/KetLogoTitle.png"
import { LanguageSelector } from "./LanguageSelector";

export function Header() {
  const location = useLocation();
  const { t } = useTranslation("common");

  return (
    <header className="backdrop-blur-md fixed w-full top-0 z-50">
      {/* Menu desktop */}
      <div className="hidden lg:flex items-center justify-evenly">
        <NavLink href="/" isActive={location.pathname === "/"} className="brand-link">
          <img
            src={KetLogoTitle}
            alt="KET USP Logo"
            className="brand-logo h-auto w-full max-w-[150px] object-contain"
          />
        </NavLink>
        <NavLink href="/projetos" isActive={location.pathname === "/projetos"}>
          {t("navigation.projects")}
        </NavLink>
        <NavLink
          href="/ensino"
          isActive={location.pathname.startsWith("/ensino")}
        >
          {t("navigation.teaching")}
        </NavLink>
        <NavLink href="/sobre" isActive={location.pathname === "/sobre"}>
          {t("navigation.about")}
        </NavLink>
        <NavLink href="/contato" isActive={location.pathname === "/contato"}>
          {t("navigation.contact")}
        </NavLink>
        <LanguageSelector />

      </div>

      <div className="flex h-[70px] items-center justify-between bg-black/80 px-4 lg:hidden">
        <Link to="/" aria-label="KET">
          <img src={KetLogoTitle} alt="KET USP Logo" className="brand-logo h-[54px] w-auto" />
        </Link>
        <LanguageSelector />
      </div>
    </header>
  );
}

function NavLink({href, children, isActive, className = ""}: {href: string; children: React.ReactNode; isActive: boolean; className?: string;}) {
  return (
    <Link
      to={href}
      className={`h-[70px] min-w-0 flex-[2] flex items-center justify-center border-[1px]
        text-2xl font-semibold
        ${isActive ? "bg-black" : ""} ${className}`}
    >
      {children}
    </Link>
  );
}
