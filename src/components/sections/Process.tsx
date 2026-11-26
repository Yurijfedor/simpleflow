import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowUpRight, Search, Code2, Rocket } from "lucide-react";

const steps = [
  {
    key: "discovery",
    icon: Search,
  },
  {
    key: "solution",
    icon: Code2,
  },
  {
    key: "launch",
    icon: Rocket,
  },
] as const;

function Process() {
  const { t } = useTranslation();

  return (
    <section className="process-section" id="process">
      <div className="section-heading">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {t("process.label")}
        </div>

        <h2>{t("process.title")}</h2>
        <p>{t("process.description")}</p>
      </div>

      <div className="process-grid">
        {steps.map(({ key, icon: Icon }) => (
          <article className="process-card" key={key}>
            <div className="process-card-top">
              <span className="process-icon">
                <Icon size={23} strokeWidth={1.7} />
              </span>
              <span className="process-number">
                {t(`process.steps.${key}.number`)}
              </span>
            </div>

            <h3>{t(`process.steps.${key}.title`)}</h3>

            <p>{t(`process.steps.${key}.description`)}</p>

            <div className="process-card-line">
              <span />
              <ArrowUpRight size={17} />
            </div>
          </article>
        ))}
      </div>

      <div className="process-bottom">
        <ArrowDown size={16} />
        <span>{t("process.label")}</span>
      </div>
    </section>
  );
}

export default Process;
