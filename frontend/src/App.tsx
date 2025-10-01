import { useEffect, useState } from "react";
import HomePage from "./components/HomePage";
import BenchScope from "./components/BenchScope";
import ClientIntake from "./components/ClientIntake";
import Navigation from "./components/Navigation";
import RequireAuth from "./components/RequireAuth";

// NEW: analytics helpers
import { initAnalytics, trackPage, trackEvent } from "./analytics";

export type Language = 'en' | 'fr';
type Page = 'home' | 'benchscope' | 'intake';

// NEW: stable names/paths for page views
const pageToName: Record<Page, string> = {
  home: "Home",
  benchscope: "BenchScope",
  intake: "ClientIntake",
};
const pageToPath: Record<Page, string> = {
  home: "/home",
  benchscope: "/benchscope",
  intake: "/intake",
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [language, setLanguage] = useState<Language>('en');

  // init analytics once + record initial page view
  useEffect(() => {
    initAnalytics();
    trackPage("Home", "/home");
  }, []);

  // track SPA page changes
  useEffect(() => {
    trackPage(pageToName[currentPage], pageToPath[currentPage]);
  }, [currentPage]);

  // restore BenchScope (or other post-login targets) after Entra login
  useEffect(() => {
    const target = sessionStorage.getItem("hb:postLoginTarget");
    if (target) {
      sessionStorage.removeItem("hb:postLoginTarget");
      setCurrentPage(target as Page);
    }
  }, []);  

  const handleLanguageChange = (lang: Language) => setLanguage(lang);

  const handlePageChange = (page: Page) => {
    trackEvent('nav_click', { to: page, from: currentPage });
    setCurrentPage(page);
  };

  const handleNavigateToIntake = () => {
    console.log("→ navigate to BenchScope");      // TEMP
    trackEvent('nav_click', { to: 'intake', from: currentPage });
    setCurrentPage('intake');
  };

  const handleNavigateToBenchScope = () => {
    console.log("App: → navigate to BenchScope"); 
    trackEvent('nav_click', { to: 'benchscope', from: currentPage });
    setCurrentPage('benchscope');
  };

  return (
    <>
      <Navigation
        currentPage={currentPage}
        onPageChange={handlePageChange}
        language={language}
        onLanguageChange={handleLanguageChange}
      />

      {currentPage === 'home' && (
        <HomePage
          language={language}
          onNavigateToIntake={handleNavigateToIntake}
          onNavigateToBenchScope={handleNavigateToBenchScope}
        />
      )}

      {currentPage === 'intake' && <ClientIntake language={language} />}

      {currentPage === 'benchscope' && (
        <RequireAuth>
          <BenchScope language={language} />
        </RequireAuth>
      )}
    </>
  );
}
