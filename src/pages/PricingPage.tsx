import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ParticleBackground from "../components/layout/ParticleBackground";
import "./PricingPage.css";

import PricingConfigurator from "../components/pricing/PricingConfigurator";

function PricingPage() {
  return (
    <>
      <Header />
      <ParticleBackground />

      <main>
        <section className="pricing-page">
          <div className="pricing-page__intro">
            <div className="pricing-page__eyebrow">
              <span />
              SIMPLEFLOW SERVICES
            </div>

            <h1>
              Preisrechner
              <span> für dein Business.</span>
            </h1>

            <p className="pricing-page__description">
              Stelle deine individuelle Kombination aus Web, Marketing und
              Automatisierung zusammen. Wähle die Leistungen aus und erhalte
              eine erste Kostenübersicht.
            </p>
          </div>
        </section>
        <PricingConfigurator />
      </main>

      <Footer />
    </>
  );
}

export default PricingPage;
