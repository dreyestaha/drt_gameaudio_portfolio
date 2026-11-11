import Header from "./components/Header";
import Hero from "./components/Hero";
import Showreel from "./components/Showreel";
import Demos from "./components/Demos";
import Games from "./components/Games";
import OtherProjects from "./components/OtherProjects";
import About from "./components/About";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-black text-white min-h-svh font-sans overflow-x-hidden">
      <Header />
      <Hero />

      <main>
        <Showreel />
        <Demos />
        <Games />
        <OtherProjects />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
