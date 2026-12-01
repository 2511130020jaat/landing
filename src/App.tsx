import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { TabId } from './data/landingData';
import { AboutSection } from './sections/AboutSection';
import { ApproachSection } from './sections/ApproachSection';
import { HomeSection } from './sections/HomeSection';
import { NewsSection } from './sections/NewsSection';
import { ProductsSection } from './sections/ProductsSection';
import { ReachSection } from './sections/ReachSection';

const OFFICIAL_ASIR_LOGIN_URL = 'https://campoproyecto-production.up.railway.app?from=landing';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab]);

  const handleOpenLogin = () => {
    window.location.assign(OFFICIAL_ASIR_LOGIN_URL);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827] selection:bg-emerald-950 selection:text-white">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenLogin={handleOpenLogin}
      />

      <main className="flex-1">
        {activeTab === 'home' && <HomeSection onSelectTab={setActiveTab} />}
        {activeTab === 'nosotros' && <AboutSection />}
        {activeTab === 'enfoque' && <ApproachSection />}
        {activeTab === 'productos' && <ProductsSection onOpenLogin={handleOpenLogin} />}
        {activeTab === 'alcance' && <ReachSection />}
        {activeTab === 'noticias' && <NewsSection />}
      </main>

      <Footer onSelectTab={setActiveTab} onOpenLogin={handleOpenLogin} />
    </div>
  );
}

export default App;