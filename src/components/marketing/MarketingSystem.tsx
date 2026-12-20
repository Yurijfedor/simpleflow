import { Megaphone, Globe, Workflow, ArrowRight, Target } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./MarketingSystem.css";

const stages = [
  { key: "marketing", icon: Megaphone },
  { key: "web", icon: Globe },
  { key: "automation", icon: Workflow },
];

function MarketingSystem() {
  const { t } = useTranslation();

  return (
    <section className="marketing-system">
      <div className="marketing-system__heading">
        <div className="marketing-system__eyebrow">
          {t("marketing.system.label")}
        </div>

        <h2>{t("marketing.system.title")}</h2>

        <p>{t("marketing.system.description")}</p>
      </div>

      <div className="marketing-system__flow">
        {stages.map(({ key, icon: Icon }, index) => (
          <div className="marketing-system__stage-wrapper" key={key}>
            <article className="marketing-system__stage">
              <div className="marketing-system__stage-icon">
                <Icon size={28} />
              </div>

              <span className="marketing-system__stage-number">
                0{index + 1}
              </span>

              <h3>{t(`marketing.system.stages.${key}.title`)}</h3>

              <p>{t(`marketing.system.stages.${key}.description`)}</p>
            </article>

            {index < stages.length - 1 && (
              <ArrowRight className="marketing-system__arrow" size={24} />
            )}
          </div>
        ))}

        <div className="marketing-system__result">
          <div className="marketing-system__result-icon">
            <Target size={28} />
          </div>

          <h3>{t("marketing.system.result.title")}</h3>

          <p>{t("marketing.system.result.description")}</p>
        </div>
      </div>
    </section>
  );
}

export default MarketingSystem;
