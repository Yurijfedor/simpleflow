import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./MarketingHero.css";

function MarketingHero() {
  const { t } = useTranslation();

  return (
    <section className="marketing-hero" id="marketing-home">
      <div className="marketing-hero__content">
        <div className="marketing-hero__eyebrow">
          <span />
          {t("marketing.hero.label")}
        </div>

        <h1>
          {t("marketing.hero.titleStart")}
          <span>{t("marketing.hero.titleAccent")}</span>
        </h1>

        <p className="marketing-hero__description">
          {t("marketing.hero.description")}
        </p>

        <div className="marketing-hero__actions">
          <a href="#marketing-contact" className="marketing-hero__primary">
            {t("marketing.hero.primaryButton")}
            <ArrowRight size={18} />
          </a>

          <a href="#marketing-services" className="marketing-hero__secondary">
            {t("marketing.hero.secondaryButton")}
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="marketing-hero__note">{t("marketing.hero.note")}</div>
      </div>

      <div className="marketing-hero__visual">
        <div className="marketing-hero__visual-card">
          <div className="marketing-hero__visual-top">
            <span className="marketing-hero__status-dot" />
            {t("marketing.hero.visualLabel")}
          </div>

          <div className="marketing-hero__visual-title">
            {t("marketing.hero.visualTitle")}
          </div>

          <div className="marketing-hero__flow">
            <div>{t("marketing.hero.stepOne")}</div>
            <ArrowRight size={16} />
            <div>{t("marketing.hero.stepTwo")}</div>
            <ArrowRight size={16} />
            <div>{t("marketing.hero.stepThree")}</div>
          </div>

          <div className="marketing-hero__visual-footer">
            {t("marketing.hero.visualFooter")}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MarketingHero;
