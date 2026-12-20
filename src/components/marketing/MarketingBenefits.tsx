import { TrendingUp, Target, Clock, BarChart3 } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./MarketingBenefits.css";

const benefits = [
  { key: "visibility", icon: TrendingUp },
  { key: "customers", icon: Target },
  { key: "time", icon: Clock },
  { key: "control", icon: BarChart3 },
];

function MarketingBenefits() {
  const { t } = useTranslation();

  return (
    <section className="marketing-benefits">
      <div className="marketing-benefits__heading">
        <div className="marketing-benefits__eyebrow">
          {t("marketing.benefits.label")}
        </div>

        <h2>{t("marketing.benefits.title")}</h2>

        <p>{t("marketing.benefits.description")}</p>
      </div>

      <div className="marketing-benefits__grid">
        {benefits.map(({ key, icon: Icon }) => (
          <article className="marketing-benefits__item" key={key}>
            <div className="marketing-benefits__icon">
              <Icon size={25} />
            </div>

            <h3>{t(`marketing.benefits.items.${key}.title`)}</h3>

            <p>{t(`marketing.benefits.items.${key}.description`)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MarketingBenefits;
