import { lazy, Suspense, useState } from 'react';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Locations from './components/Locations';
import Social from './components/Social';

// El visor de PDF se descarga recién cuando se abre la carta.
const MenuModal = lazy(() => import('./components/MenuModal'));

export default function App() {
  const [selectedMenu, setSelectedMenu] = useState<{ file: string; title: string } | null>(null);
  return (
    <>
      <main className="page">
        <Hero />
        <Locations onOpenMenu={(file, title) => setSelectedMenu({ file, title })} />
        <Social />
      </main>
      <Footer />
      {selectedMenu && (
        <Suspense fallback={null}>
          <MenuModal
            file={selectedMenu.file}
            title={selectedMenu.title}
            onClose={() => setSelectedMenu(null)}
          />
        </Suspense>
      )}
    </>
  );
}
