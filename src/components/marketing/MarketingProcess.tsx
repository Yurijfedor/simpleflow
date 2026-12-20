import { Search, Lightbulb, Rocket, BarChart3 } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./MarketingProcess.css";

const steps = [
  { key: "analysis", icon: Search },
  { key: "strategy", icon: Lightbulb },
  { key: "implementation", icon: Rocket },
  { key: "optimization", icon: BarChart3 },
];

function MarketingProcess() {
  const { t } = useTranslation();

  return (
    <section className="marketing-process">
      <div className="marketing-process__heading">
        <div className="marketing-process__eyebrow">
          {t("marketing.process.label")}
        </div>

        <h2>{t("marketing.process.title")}</h2>

        <p>{t("marketing.process.description")}</p>
      </div>

      <div className="marketing-process__steps">
        {steps.map(({ key, icon: Icon }, index) => (
          <article className="marketing-process__step" key={key}>
            <div className="marketing-process__step-top">
              <span>0{index + 1}</span>
              <Icon size={25} />
            </div>

            <h3>{t(`marketing.process.steps.${key}.title`)}</h3>

            <p>{t(`marketing.process.steps.${key}.description`)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MarketingProcess;
