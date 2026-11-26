import { useTranslation } from "react-i18next";
import { Check, MousePointer2, ShieldCheck, Lightbulb } from "lucide-react";

const principles = [
  {
    key: "practical",
    icon: Lightbulb,
  },
  {
    key: "simple",
    icon: MousePointer2,
  },
  {
    key: "personal",
    icon: ShieldCheck,
  },
] as const;

function About() {
  const { t } = useTranslation();

  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {t("about.label")}
        </div>

        <h2>{t("about.title")}</h2>

        <p className="about-description">{t("about.description")}</p>

        <div className="about-principle">
          <span className="principle-icon">
            <Lightbulb size={22} />
          </span>

          <div>
            <h3>{t("about.principleTitle")}</h3>
            <p>{t("about.principle")}</p>
          </div>
        </div>
      </div>

      <div className="about-points">
        {principles.map(({ key, icon: Icon }) => (
          <div className="about-point" key={key}>
            <span className="about-point-icon">
              <Icon size={21} />
            </span>

            <p>{t(`about.points.${key}`)}</p>

            <Check size={17} className="about-check" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
