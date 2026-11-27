import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft } from "lucide-react";

function LegalPage() {
  const { t } = useTranslation();
  const location = useLocation();

  const isImpressum = location.pathname === "/impressum";

  return (
    <>
      <Header />

      <main className="legal-page">
        <Link to="/" className="legal-back">
          <ArrowLeft size={16} />
          {t("legal.back")}
        </Link>

        <div className="eyebrow">
          <span className="eyebrow-dot" />
          SIMPLEFLOW / LEGAL
        </div>

        <h1>
          {isImpressum ? t("legal.impressumTitle") : t("legal.privacyTitle")}
        </h1>

        <div className="legal-notice">
          <strong>{t("legal.draftNotice")}</strong>
          <p>{t("legal.missingInfo")}</p>
        </div>

        {isImpressum ? (
          <div className="legal-content">
            <h2>Angaben gemäß § 5 DDG</h2>
            <p>[Vor- und Nachname des Diensteanbieters]</p>
            <p>[Vollständige ladungsfähige Anschrift]</p>

            <h2>Kontakt</h2>
            <p>E-Mail: [Geschäftliche E-Mail-Adresse]</p>

            <h2>Weitere Angaben</h2>
            <p>
              [Rechtsform und weitere erforderliche Angaben, falls zutreffend]
            </p>
            <p>[Umsatzsteuer-Identifikationsnummer, falls vorhanden]</p>
          </div>
        ) : (
          <div className="legal-content">
            <p>{t("legal.privacyIntro")}</p>

            <h2>1. Verantwortlicher</h2>
            <p>[Name und Anschrift des Verantwortlichen]</p>
            <p>[Kontakt-E-Mail]</p>

            <h2>2. Hosting</h2>
            <p>
              [Angaben zum Hosting-Anbieter, Serverstandort, Rechtsgrundlage und
              Speicherdauer]
            </p>

            <h2>3. Kontaktaufnahme</h2>
            <p>
              [Beschreibung der tatsächlich verwendeten Kontaktmöglichkeiten und
              Datenverarbeitung]
            </p>

            <h2>4. Cookies und externe Dienste</h2>
            <p>
              [Nur die tatsächlich eingesetzten Cookies, Analyse- und
              Drittanbieterdienste aufführen]
            </p>

            <h2>5. Ihre Rechte</h2>
            <p>
              [Informationen zu den Betroffenenrechten nach der DSGVO und zum
              Beschwerderecht]
            </p>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default LegalPage;
