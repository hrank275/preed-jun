import { useState } from 'react';
import { BottomCallBar } from './components/BottomCallBar';
import { BranchSection } from './components/BranchSection';
import { BrochureModal } from './components/BrochureModal';
import { BrochureSection } from './components/BrochureSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import type { BrochureItem } from './data/branchData';

export default function App() {
  const [selectedBrochure, setSelectedBrochure] = useState<BrochureItem | null>(null);

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <Header />

      <main id="top" className="flex-1">
        <HeroSection />
        <BrochureSection onSelectBrochure={setSelectedBrochure} />
        <ProcessSection />
        <BranchSection />
      </main>

      <Footer />
      <BottomCallBar />

      <BrochureModal
        item={selectedBrochure}
        onClose={() => setSelectedBrochure(null)}
      />
    </div>
  );
}
