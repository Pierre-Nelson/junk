import { Button } from "./ui/button";
import { Language } from "../App";
import { getTranslation } from "../translations";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export default function Navigation({ currentPage, onPageChange, language, onLanguageChange }: NavigationProps) {
  const t = getTranslation(language);
  const scrollToSection = (sectionId: string) => {
    if (currentPage !== 'home') {
      onPageChange('home');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = () => {
    if (currentPage === 'home') {
      // If already on home page, scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // If on another page, navigate to home
      onPageChange('home');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200/50 shadow-sm">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <button 
            onClick={handleLogoClick}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <svg 
                width="32" 
                height="32" 
                viewBox="0 0 80 80" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="40" cy="40" r="6" fill="#475569"/>
                <circle cx="40" cy="40" r="3" fill="#0891b2"/>
                <circle cx="20" cy="20" r="2" fill="#0891b2" opacity="0.8"/>
                <circle cx="60" cy="20" r="2" fill="#475569" opacity="0.8"/>
                <circle cx="20" cy="60" r="2" fill="#475569" opacity="0.8"/>
                <circle cx="60" cy="60" r="2" fill="#0891b2" opacity="0.8"/>
              </svg>
            </div>
            <div className="flex items-baseline">
              <span className="text-lg font-bold italic text-teal-600 transform skew-x-[-8deg]">
                Hustle
              </span>
              <span className="text-lg font-bold text-slate-700">
                Bench
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection('about')}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            >
              {t.about.title}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection('delivery')}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            >
              {t.delivery.title}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection('leadership')}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            >
              Leadership
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection('services')}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            >
              {t.services.title}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection('contact')}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            >
              Contact
            </Button>
          </div>

          {/* Language Toggle & CTA */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                  language === 'en' 
                    ? 'bg-white text-slate-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('fr')}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                  language === 'fr' 
                    ? 'bg-white text-slate-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                FR
              </button>
            </div>

            {/* CTA Button */}
            <Button
              size="sm"
              onClick={() => scrollToSection('contact')}
              className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg shadow-md"
            >
              {language === 'en' ? "Let's Get Started" : "Commençons"}
            </Button>
          </div>

          {/* Mobile Language Toggle & Menu */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Language Toggle */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                  language === 'en' 
                    ? 'bg-white text-slate-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('fr')}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                  language === 'fr' 
                    ? 'bg-white text-slate-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                FR
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const menu = document.getElementById('mobile-menu');
                if (menu) {
                  menu.classList.toggle('hidden');
                }
              }}
              className="text-slate-700"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div id="mobile-menu" className="hidden md:hidden pb-4">
          <div className="flex flex-col space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                scrollToSection('about');
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100 justify-start"
            >
              {t.about.title}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                scrollToSection('delivery');
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100 justify-start"
            >
              {t.delivery.title}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                scrollToSection('leadership');
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100 justify-start"
            >
              Leadership
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                scrollToSection('services');
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100 justify-start"
            >
              {t.services.title}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                scrollToSection('contact');
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="text-slate-700 hover:text-slate-900 hover:bg-slate-100 justify-start"
            >
              Contact
            </Button>
            <Button
              size="sm"
              onClick={() => {
                scrollToSection('contact');
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="bg-slate-700 hover:bg-slate-600 text-white mt-2 justify-start"
            >
              {language === 'en' ? "Let's Get Started" : "Commençons"}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}