import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export function LanguageSelector() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    const onOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onOutsideClick);
    return () => document.removeEventListener("pointerdown", onOutsideClick);
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="relative shrink-0 basis-[48px] text-white lg:basis-[max(48px,calc((100%_-_48px)/25))]"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          close();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="flex h-12 w-full cursor-pointer items-center justify-center border border-white/60 bg-transparent text-inherit focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white lg:h-[70px]"
        aria-label={t("languageSelector.label")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
      <svg aria-hidden="true" className="h-[26px] w-[26px] shrink-0 lg:h-8 lg:w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </svg>
      </button>
      {open && (
        <div
          id={menuId}
          className="absolute top-full right-0 w-[170px] border border-white/35 bg-[var(--preto)] p-1.5 shadow-[0_10px_24px_rgb(0_0_0/40%)]"
          role="menu"
          aria-label={t("languageSelector.label")}
          onKeyDown={(event) => {
            const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
            const index = items.indexOf(document.activeElement as HTMLButtonElement);
            let next: number;
            if (event.key === "ArrowDown") next = (index + 1) % items.length;
            else if (event.key === "ArrowUp") next = (index - 1 + items.length) % items.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = items.length - 1;
            else return;
            event.preventDefault();
            items[next]?.focus();
          }}
        >
          {["pt", "en"].map((language) => (
            <button
              key={language}
              type="button"
              role="menuitemradio"
              className="flex w-full cursor-pointer items-center justify-between p-3 text-base text-inherit hover:bg-[var(--azul)] focus-visible:bg-[var(--azul)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white aria-checked:bg-[var(--azul)]"
              aria-checked={i18n.resolvedLanguage === language}
              onClick={() => {
                void i18n.changeLanguage(language);
                close();
              }}
            >
              {t(`languageSelector.${language}`)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
