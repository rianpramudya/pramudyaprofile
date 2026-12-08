import { useState, useEffect, useRef } from "react";
import { dictionary } from "@/i18n/dictionary";
import { navigation } from "@/content/site";
import { setLang, getLang } from "@/i18n/index";
import "./MobileNav.css";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function navHref(href, lang) {
  const subpage = /\/(accesscv|cekpin|404)(\/|$)/i.test(window.location.pathname);
  return subpage ? `${basePath}/?lang=${lang}${href}` : href;
}

export default function MobileNav() {
  const [isOpen, setOpen] = useState(false);
  const [lang, setLanguage] = useState("id");
  const [theme, setTheme] = useState("dark");
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const t = key => dictionary[lang]?.[key] ?? key;

  function closeMenu(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }

  useEffect(() => {
    const syncLanguage = () => setLanguage(getLang());
    const syncTheme = () => setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
    syncLanguage();
    syncTheme();
    window.addEventListener("langchange", syncLanguage);
    window.addEventListener("themechange", syncTheme);
    const breakpoint = window.matchMedia("(min-width: 981px)");
    const onResize = () => { if (breakpoint.matches) setOpen(false); };
    breakpoint.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("langchange", syncLanguage);
      window.removeEventListener("themechange", syncTheme);
      breakpoint.removeEventListener("change", onResize);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector("a")?.focus();
    function onKeyDown(event) {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); triggerRef.current?.focus(); }
      if (event.key !== "Tab") return;
      const controls = panelRef.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  function switchTheme(mode) {
    document.documentElement.classList.add("theme-transition");
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("pramudya-theme", mode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "light" ? "#edf7f2" : "#080e0d");
    setTheme(mode);
    window.dispatchEvent(new Event("themechange"));
    setTimeout(() => document.documentElement.classList.remove("theme-transition"), 450);
  }

  return (
    <div className="mobile-nav">
      <button
        ref={triggerRef}
        className={`mobile-nav-trigger ${isOpen ? "is-open" : ""}`}
        type="button"
        aria-label={t(isOpen ? "layout.closeMenu" : "layout.openMenu")}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(open => !open)}
      >
        <span className="mobile-trigger-line" /><span className="mobile-trigger-line" />
      </button>
      {isOpen && (
        <>
          <div className="mobile-nav-backdrop" onClick={() => closeMenu(true)} aria-hidden="true" />
          <div ref={panelRef} id="mobile-navigation" className="mobile-nav-panel" role="dialog" aria-modal="true" aria-label={t("layout.menu")}>
            <div className="mobile-panel-heading">
              <span>{t("layout.menu")}</span>
              <span className="mobile-availability"><i />{t("availability.available")}</span>
              <button className="mobile-panel-close" type="button" aria-label={t("layout.closeMenu")} onClick={() => closeMenu(true)}>×</button>
            </div>
            <nav aria-label={t("layout.menu")} className="mobile-nav-links">
              {navigation.map((item, index) => (
                <a key={item.key} href={navHref(item.href, lang)} onClick={() => closeMenu()}>
                  <span className="mobile-nav-index">{String(index + 1).padStart(2, "0")}</span>
                  <span>{t(item.key)}</span><span className="mobile-nav-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
            <div className="mobile-nav-settings">
              <div className="mobile-setting">
                <span className="mobile-setting-label">{t("layout.language")}</span>
                <div role="group" aria-label={t("layout.language")}>
                  {["id", "en"].map(code => <button type="button" key={code} aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>)}
                </div>
              </div>
              <div className="mobile-setting">
                <span className="mobile-setting-label">{t("layout.theme")}</span>
                <div role="group" aria-label={t("layout.theme")}>
                  {["light", "dark"].map(mode => (
                    <button type="button" key={mode} aria-label={t(mode === "light" ? "layout.light" : "layout.dark")} aria-pressed={theme === mode} onClick={() => switchTheme(mode)}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {mode === "light" ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" /></> : <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />}
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button className="mobile-cv-button" type="button" onClick={() => {
              closeMenu();
              window.dispatchEvent(new CustomEvent("open-cv-modal"));
            }}><span>{t("layout.cv")}</span><span aria-hidden="true">↓</span></button>
          </div>
        </>
      )}
    </div>
  );
}
