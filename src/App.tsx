import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import About from "./components/sections/About";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Services />
        <Process />
        <About />

        <section className="placeholder-section" id="contact">
          <span className="eyebrow">LET'S TALK</span>
          <h2>Contact</h2>
        </section>
      </main>
    </>
  );
}

export default App;
