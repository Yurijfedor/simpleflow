import {
  Search,
  Share2,
  MapPin,
  BarChart3,
  Workflow,
  ArrowUpRight,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import "./MarketingServices.css";

const services = [
  { key: "content", icon: Share2 },
  { key: "google", icon: MapPin },
  { key: "seo", icon: Search },
  { key: "analytics", icon: BarChart3 },
  { key: "automation", icon: Workflow },
];

function MarketingServices() {
  const { t } = useTranslation();

  return (
    <section className="marketing-services" id="marketing-services">
      <div className="marketing-services__heading">
        <div className="marketing-services__eyebrow">
          {t("marketing.services.label")}
        </div>

        <h2>{t("marketing.services.title")}</h2>

        <p>{t("marketing.services.description")}</p>
      </div>

      <div className="marketing-services__grid">
        {services.map(({ key, icon: Icon }, index) => (
          <article className="marketing-services__card" key={key}>
            <div className="marketing-services__card-top">
              <span className="marketing-services__number">0{index + 1}</span>
              <Icon size={24} />
            </div>

            <h3>{t(`marketing.services.items.${key}.title`)}</h3>

            <p>{t(`marketing.services.items.${key}.description`)}</p>

            <div className="marketing-services__link">
              {t("marketing.services.more")}
              <ArrowUpRight size={16} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MarketingServices;
