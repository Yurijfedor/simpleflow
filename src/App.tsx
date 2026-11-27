import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";

function App() {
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
    </>
  );
}

export default App;
