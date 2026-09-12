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
    <div className="bg-black text-white min-h-screen font-sans">
      <div className="">

   
      <header>
        <Header />
      </header>

      {/* Hero Section */}
      <Hero />

        <main className="pt-16 ">
          <section className="">
            <div className="bg-[url(/img/site/bg2.jpg)] bg-cover bg-scroll z-20"/>
              <Showreel />
              
              <Demos/>  
            

          </section>

          <section>
            <Games />
          </section>

          {/* Other Projects Section */}
          <section>
            <OtherProjects/>
          </section>

          {/* About Section */}
          <section>
            <About/>

          </section>
        </main>
        
        {/* Contact */}
          <section>
            <Contact/>
          </section>
        {/* Footer */}
        <Footer/>
        
        </div>

        
    </div>
  );
}

export default App;
