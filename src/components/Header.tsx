import { useState } from 'react';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };


  return (
    
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/65 backdrop-blur-sm ">
          <link rel="icon" type="image/png" href="./public/img/assets/favicon.png" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="min-w-0 truncate text-lg font-semibold tracking-[0.18em] sm:text-xl sm:tracking-widest">
                DRT GAME AUDIO
              </h1>

              <div className="hidden md:flex space-x-8">
                <button
                  onClick={() => scrollToSection('showreel')}
                  className="text-gray-300 hover:text-white transition-colors scroll-smooth"
                >
                  Showreel
                </button>
                <button
                  onClick={() => scrollToSection('demos')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Demos
                </button>
                <button
                  onClick={() => scrollToSection('games')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Games
                </button>
                <button
                  onClick={() => scrollToSection('other-projects')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Other Projects
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </div>

              

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-gray-300 hover:text-white"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {mobileMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-black border-t border-gray-800">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button
                  onClick={() => scrollToSection('showreel')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Showreel
                </button>
                <button
                  onClick={() => scrollToSection('demos')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Demos
                </button>
                <button
                  onClick={() => scrollToSection('games')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Games
                </button>
                <button
                  onClick={() => scrollToSection('other-projects')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Other Projects
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  About
                </button>
              </div>
            </div>
          )}
        </nav>
  )
}