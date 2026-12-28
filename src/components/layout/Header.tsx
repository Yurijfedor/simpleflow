import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Menu, X } from "lucide-react";

function Header() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const isMarketingPage = pathname === "/marketing";
  const [menuOpen, setMenuOpen] = useState(false);

  const changeLanguage = (language: "de" | "uk") => {
    void i18n.changeLanguage(language);
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="logo" href="/#home" onClick={closeMenu}>
        Simple<span>Flow</span>
        <i>.</i>
      </a>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <div className={`header-content ${menuOpen ? "is-open" : ""}`}>
        <nav className="main-nav">
          <a href="/#services" onClick={closeMenu}>
            {t("nav.services")}
          </a>
          <a href="/marketing" onClick={closeMenu}>
            {t("nav.marketing")}
          </a>
          <NavLink
            to="/pricing"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {t("nav.pricing")}
          </NavLink>
          <a href="/#portfolio" onClick={closeMenu}>
            {t("nav.portfolio")}
          </a>
          <a href="/#process" onClick={closeMenu}>
            {t("nav.process")}
          </a>
          <a href="/#about" onClick={closeMenu}>
            {t("nav.about")}
          </a>
          <a href="/#contact" onClick={closeMenu}>
            {t("nav.contact")}
          </a>
        </nav>

        <div className="header-actions">
          <Link to="/portal" className="header-portal-link" onClick={closeMenu}>
            {i18n.resolvedLanguage === "uk"
              ? "Кабінет клієнта"
              : "Kundenportal"}
          </Link>
          <div className="language-switch">
            <button
              className={i18n.resolvedLanguage === "de" ? "active" : ""}
              onClick={() => changeLanguage("de")}
              type="button"
              aria-pressed={i18n.resolvedLanguage === "de"}
            >
              DE
            </button>
            <button
              className={i18n.resolvedLanguage === "uk" ? "active" : ""}
              onClick={() => changeLanguage("uk")}
              type="button"
              aria-pressed={i18n.resolvedLanguage === "uk"}
            >
              UA
            </button>
          </div>

          <a
            className="header-cta"
            href={
              isMarketingPage ? "/marketing#marketing-contact" : "/#contact"
            }
            onClick={() => {
              if (!isMarketingPage) {
                window.dispatchEvent(new Event("simpleflow:start"));
              }
              closeMenu();
            }}
          >
            {isMarketingPage ? t("marketing.hero.primaryButton") : t("nav.cta")}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
