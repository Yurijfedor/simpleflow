import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./PricingConfigurator.css";

import { pricingOptions, pricingPackages } from "../../data/pricingCatalog";
import { calculatePricing } from "../../utils/pricingCalculator";
import Contact from "../sections/Contact";

type PricingDirection = "web" | "marketing" | "automation";

function PricingConfigurator() {
  const { t } = useTranslation();

  const [activeDirection, setActiveDirection] =
    useState<PricingDirection>("web");
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([]);
  const [showContact, setShowContact] = useState(false);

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

  const selectedOptions = pricingOptions.filter((item) =>
    calculation.selectedOptionIds.includes(item.id),
  );

  const selectedPackages = pricingPackages.filter((item) =>
    calculation.selectedPackageIds.includes(item.id),
  );

  const selectedDirections = new Set([
    ...selectedOptions.map((item) => item.direction),
    ...selectedPackages.map((item) => item.direction),
  ]);

  const defaultService =
    selectedDirections.size === 1
      ? [...selectedDirections][0] === "web"
        ? "website"
        : [...selectedDirections][0] === "marketing"
          ? "marketing"
          : "automation"
      : "other";

  const defaultMessage = [
    t("pricing.contactIntro", "Meine gewünschte Konfiguration:"),
    "",
    ...directions
      .filter((direction) => selectedDirections.has(direction))
      .flatMap((direction) => {
        const options = selectedOptions.filter(
          (item) => item.direction === direction,
        );
        const packages = selectedPackages.filter(
          (item) => item.direction === direction,
        );

        return [
          `${t(`pricing.directions.${direction}`)}:`,
          ...packages.map((item) => `- ${t(item.nameKey)}`),
          ...options.map((item) => `- ${t(item.nameKey)}`),
          "",
        ];
      }),
    `${t("pricing.oneTime")}: ${calculation.oneTimeTotal.toFixed(2)} €`,
    `${t("pricing.monthly")}: ${calculation.monthlyTotal.toFixed(2)} €`,
    ...(calculation.individualOfferItems.length > 0
      ? [
          "",
          `${t("pricing.individual")}:`,
          ...calculation.individualOfferItems.map((id) => {
            const item =
              pricingOptions.find((option) => option.id === id) ??
              pricingPackages.find((pkg) => pkg.id === id);

            return `- ${item ? t(item.nameKey) : id}`;
          }),
        ]
      : []),
  ].join("\n");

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
                          ? item.billingType === "monthly"
                            ? `${item.monthlyPrice?.toFixed(2)} € / ${t("pricing.perMonth", "Monat")}`
                            : `${item.oneTimePrice?.toFixed(2)} € / ${t("pricing.oneTimeLabel", "einmalig")}`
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

          {selectedDirections.size > 0 && (
            <div className="pricing-configurator__summary-details">
              <h3>{t("pricing.selectedServices", "Ausgewählte Leistungen")}</h3>

              {directions
                .filter((direction) => selectedDirections.has(direction))
                .map((direction) => (
                  <div key={direction}>
                    <strong>{t(`pricing.directions.${direction}`)}</strong>
                    <ul>
                      {selectedPackages
                        .filter((item) => item.direction === direction)
                        .map((item) => (
                          <li key={item.id}>{t(item.nameKey)}</li>
                        ))}

                      {selectedOptions
                        .filter((item) => item.direction === direction)
                        .map((item) => (
                          <li key={item.id}>{t(item.nameKey)}</li>
                        ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}

          {calculation.individualOfferItems.length > 0 && (
            <div className="pricing-configurator__summary-offer">
              <strong>{t("pricing.individual")}</strong>
              <p>{t("pricing.individualNote")}</p>
            </div>
          )}
        </div>
        <div className="pricing-configurator__contact-action">
          <button
            type="button"
            onClick={() => {
              setShowContact(true);

              setTimeout(() => {
                document.getElementById("pricing-contact")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }, 100);
            }}
            disabled={selectedDirections.size === 0}
          >
            {t("pricing.continue")}
          </button>
        </div>

        {showContact && (
          <div id="pricing-contact">
            <Contact
              defaultService={defaultService}
              defaultMessage={defaultMessage}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default PricingConfigurator;
