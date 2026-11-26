import { useTranslation } from "react-i18next";
import {
  ArrowUpRight,
  Globe2,
  Workflow,
  Bot,
  CalendarCheck,
} from "lucide-react";

const services = [
  {
    key: "website",
    icon: Globe2,
    number: "01",
  },
  {
    key: "automation",
    icon: Workflow,
    number: "02",
  },
  {
    key: "ai",
    icon: Bot,
    number: "03",
  },
  {
    key: "booking",
    icon: CalendarCheck,
    number: "04",
  },
] as const;

function Services() {
  const { t } = useTranslation();

  return (
    <section className="services-section" id="services">
      <div className="section-heading">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {t("services.label")}
        </div>

        <h2>{t("services.title")}</h2>
        <p>{t("services.description")}</p>
      </div>

      <div className="services-grid">
        {services.map(({ key, icon: Icon, number }) => (
          <article className="service-card" key={key}>
            <div className="service-card-top">
              <span className="service-icon">
                <Icon size={23} strokeWidth={1.7} />
              </span>
              <span className="service-number">{number}</span>
            </div>

            <h3>{t(`services.items.${key}.title`)}</h3>

            <p>{t(`services.items.${key}.description`)}</p>

            <div className="service-card-bottom">
              <span>{t(`services.items.${key}.detail`)}</span>
              <ArrowUpRight size={18} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
