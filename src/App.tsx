import { useTranslation } from "react-i18next";
import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";

function App() {
  const { t } = useTranslation();

  return (
    <>
      <Header />

      <main>
        <Hero />
        <Services />

        <section className="placeholder-section" id="process">
          <span className="eyebrow">SIMPLE PROCESS</span>
          <h2>{t("nav.process")}</h2>
        </section>

        <section className="placeholder-section" id="about">
          <span className="eyebrow">ABOUT SIMPLEFLOW</span>
          <h2>{t("nav.about")}</h2>
        </section>

        <section className="placeholder-section" id="contact">
          <span className="eyebrow">LET'S TALK</span>
          <h2>{t("nav.contact")}</h2>
        </section>
      </main>
    </>
  );
}

export default App;
