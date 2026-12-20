import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="logo" href="/">
            Simple<span>Flow</span>
            <i>.</i>
          </a>

          <p>{t("footer.tagline")}</p>
          <span className="footer-location">{t("footer.location")}</span>
        </div>

        <div className="footer-column">
          <h3>{t("footer.navigation")}</h3>
          <a href="/#services">{t("nav.services")}</a>
          <a href="/marketing">{t("nav.marketing")}</a>
          <a href="/#process">{t("nav.process")}</a>
          <a href="/#about">{t("nav.about")}</a>
          <a href="/#contact">{t("footer.contact")}</a>
        </div>

        <div className="footer-column">
          <h3>{t("footer.legal")}</h3>
          <a href="/impressum">{t("footer.impressum")}</a>
          <a href="/datenschutz">{t("footer.privacy")}</a>
          <a href="/admin/login">Admin Login</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} SimpleFlow. {t("footer.copyright")}
        </span>

        <a href="/#home" className="footer-top-link">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
