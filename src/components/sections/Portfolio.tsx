import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import "./Portfolio.css";

const projects = [
  {
    key: "vintage",
    url: "https://vintage-marketplace-omega.vercel.app/",
    number: "01",
    image: "/images/portfolio/vintage.webp",
  },
  {
    key: "bestia",
    url: "https://bestia-umber.vercel.app/#services",
    number: "02",
    image: "/images/portfolio/bestia.webp",
  },
  {
    key: "wegweiser",
    url: "https://yurijfedor.github.io/wegweiser/",
    number: "03",
    image: "/images/portfolio/wegweiser.webp",
  },
  {
    key: "gruenwerk",
    url: "https://grunwerk-gartenpflege.vercel.app/",
    number: "04",
    image: "/images/portfolio/gruenwerk.webp",
  },
] as const;

function Portfolio() {
  const { t } = useTranslation();

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="section-heading">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {t("portfolio.label")}
        </div>

        <h2>{t("portfolio.title")}</h2>
        <p>{t("portfolio.description")}</p>
      </div>

      <div className="portfolio-grid">
        {projects.map(({ key, url, number, image }) => (
          <a
            className="portfolio-card"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            key={key}
          >
            <div className="portfolio-card-preview">
              {image ? (
                <img src={image} alt={t(`portfolio.items.${key}.title`)} />
              ) : null}

              <span>{number}</span>
              <ArrowUpRight size={24} />
            </div>

            <div className="portfolio-card-content">
              <span className="portfolio-category">
                {t(`portfolio.items.${key}.category`)}
              </span>

              <h3>{t(`portfolio.items.${key}.title`)}</h3>

              <p>{t(`portfolio.items.${key}.description`)}</p>

              <div className="portfolio-card-link">
                <span>{t("portfolio.viewProject")}</span>
                <ArrowUpRight size={18} />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
