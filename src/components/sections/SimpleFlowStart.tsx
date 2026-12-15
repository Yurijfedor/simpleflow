import { useTranslation } from "react-i18next";
import { ArrowRight, Check, Clock3 } from "lucide-react";
import "./SimpleFlowStart.css";

function SimpleFlowStart() {
  const { t } = useTranslation();

  return (
    <section className="simpleflow-start-section" id="simpleflow-start">
      <div className="simpleflow-start-content">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {t("simpleflowStart.label")}
        </div>

        <h2>{t("simpleflowStart.title")}</h2>

        <p className="simpleflow-start-description">
          {t("simpleflowStart.description")}
        </p>

        <div className="simpleflow-start-price">
          <span>{t("simpleflowStart.priceLabel")}</span>
          <strong>99 €</strong>
        </div>

        <div className="simpleflow-start-features">
          {(
            ["featureOne", "featureTwo", "featureThree", "featureFour"] as const
          ).map((feature) => (
            <div className="simpleflow-start-feature" key={feature}>
              <Check size={17} />
              <span>{t(`simpleflowStart.${feature}`)}</span>
            </div>
          ))}
        </div>

        <div className="simpleflow-start-delivery">
          <Clock3 size={18} />
          <span>{t("simpleflowStart.delivery")}</span>
        </div>

        <a
          className="button button-primary"
          href="#contact"
          onClick={() => window.dispatchEvent(new Event("simpleflow:start"))}
        >
          {t("simpleflowStart.button")}
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

export default SimpleFlowStart;
