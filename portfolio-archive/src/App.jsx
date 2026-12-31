import { useState } from 'react';
import Header from './components/Header';
import RetroTV from './components/RetroTV';
import Clouds from './components/Clouds';
import NavMenu from './components/NavMenu';
import Footer from './components/Footer';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      <Clouds />

      <Header onLogoClick={() => setActivePage('home')} />

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">
        {activePage === 'home' ? (
          <>
            <RetroTV subtitle="005 // PERSONAL ARCHIVE" />
            <NavMenu activePage={activePage} onSelect={setActivePage} />
          </>
        ) : (
          /* Placeholder sementara buat pindah menu */
          <div className="w-full max-w-md border border-[#1d4ed8] bg-[#f1f1f1]/90 p-6 text-center animate-glitch-enter">
            <p className="text-xs tracking-[0.2em] uppercase text-[#1d4ed8]/70">
              // SECTION
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[0.15em] text-[#0b2478] uppercase">
              {activePage === 'about' && 'ABOUT ME'}
              {activePage === 'portfolio' && 'PORTFOLIO'}
              {activePage === 'contact' && 'CONTACT ME'}
            </h2>
            <p className="mt-3 text-xs text-[#1d4ed8]">
              Halaman ini belum dibuat. Nanti tinggal ganti komponennya di sini.
            </p>
            <button
              onClick={() => setActivePage('home')}
              className="mt-5 px-4 py-1.5 border border-[#1d4ed8] text-xs tracking-[0.15em] cursor-pointer transition-all hover:bg-[#0b2478] hover:text-white hover:scale-105"
            >
              ← BACK HOME
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}