import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import LegalPage from "./pages/LegalPage";
import Seo from "./components/layout/Seo";

function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <Seo />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/impressum" element={<LegalPage />} />
        <Route path="/datenschutz" element={<LegalPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;
