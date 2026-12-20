import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ParticleBackground from "../components/layout/ParticleBackground";
import Contact from "../components/sections/Contact";

import MarketingHero from "../components/marketing/MarketingHero";
import MarketingServices from "../components/marketing/MarketingServices";
import MarketingSystem from "../components/marketing/MarketingSystem";
import MarketingProcess from "../components/marketing/MarketingProcess";
import MarketingBenefits from "../components/marketing/MarketingBenefits";

function MarketingPage() {
  return (
    <>
      <Header />
      <ParticleBackground />

      <main>
        <MarketingHero />
        <MarketingServices />
        <MarketingSystem />
        <MarketingProcess />
        <MarketingBenefits />

        <div id="marketing-contact">
          <Contact defaultService="marketing" />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default MarketingPage;
