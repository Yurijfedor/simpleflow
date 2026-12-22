import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./PricingConfigurator.css";

import { pricingOptions, pricingPackages } from "../../data/pricingCatalog";
import { calculatePricing } from "../../utils/pricingCalculator";

type PricingDirection = "web" | "marketing" | "automation";

function PricingConfigurator() {
  const { t } = useTranslation();

  const [activeDirection, setActiveDirection] =
    useState<PricingDirection>("web");
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([]);

  const directions: PricingDirection[] = ["web", "marketing", "automation"];

  const toggleOption = (id: string) => {
    setSelectedOptionIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const togglePackage = (id: string) => {
    setSelectedPackageIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const visibleOptions = pricingOptions.filter(
    (option) => option.direction === activeDirection && option.available,
  );

  const visiblePackages = pricingPackages.filter(
    (item) => item.direction === activeDirection && item.available,
  );

  const calculation = calculatePricing({
    optionIds: selectedOptionIds,
    packageIds: selectedPackageIds,
  });

  return (
    <section className="pricing-configurator">
      <div className="pricing-configurator__container">
        <div className="pricing-configurator__tabs">
          {directions.map((direction) => (
            <button
              key={direction}
              type="button"
              className={
                activeDirection === direction
                  ? "pricing-configurator__tab active"
                  : "pricing-configurator__tab"
              }
              onClick={() => setActiveDirection(direction)}
            >
              {t(`pricing.directions.${direction}`)}
            </button>
          ))}
        </div>

        <div className="pricing-configurator__content">
          <h2>{t(`pricing.directions.${activeDirection}`)}</h2>

          {visiblePackages.length > 0 && (
            <div className="pricing-configurator__packages">
              <h3>{t("pricing.packagesTitle", "Pakete")}</h3>

              <div className="pricing-configurator__grid">
                {visiblePackages.map((item) => {
                  const selected = selectedPackageIds.includes(item.id);

                  return (
                    <article
                      key={item.id}
                      className={`pricing-card ${selected ? "selected" : ""}`}
                    >
                      <h4>{t(item.nameKey)}</h4>
                      <p>{t(item.descriptionKey)}</p>

                      <strong>{t("pricing.individual")}</strong>

                      <button
                        type="button"
                        onClick={() => togglePackage(item.id)}
                      >
                        {selected ? t("pricing.selected") : t("pricing.select")}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pricing-configurator__options">
            <h3>{t("pricing.servicesTitle", "Einzelne Leistungen")}</h3>

            <div className="pricing-configurator__grid">
              {visibleOptions.map((item) => {
                const selected = selectedOptionIds.includes(item.id);

                return (
                  <article
                    key={item.id}
                    className={`pricing-card ${selected ? "selected" : ""}`}
                  >
                    <h4>{t(item.nameKey)}</h4>
                    <p>{t(item.descriptionKey)}</p>

                    <strong>
                      {item.pricingType === "individual"
                        ? t("pricing.individual")
                        : item.pricingType === "fixed"
                          ? `${item.oneTimePrice ?? item.monthlyPrice} €`
                          : t("pricing.individual")}
                    </strong>

                    <button type="button" onClick={() => toggleOption(item.id)}>
                      {selected ? t("pricing.selected") : t("pricing.select")}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        <div className="pricing-configurator__summary">
          <h2>{t("pricing.summary")}</h2>

          <div className="pricing-configurator__summary-row">
            <span>{t("pricing.oneTime")}</span>
            <strong>{calculation.oneTimeTotal.toFixed(2)} €</strong>
          </div>

          <div className="pricing-configurator__summary-row">
            <span>{t("pricing.monthly")}</span>
            <strong>{calculation.monthlyTotal.toFixed(2)} €</strong>
          </div>

          {calculation.individualOfferItems.length > 0 && (
            <div className="pricing-configurator__summary-offer">
              <strong>{t("pricing.individual")}</strong>
              <p>{t("pricing.individualNote")}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PricingConfigurator;
