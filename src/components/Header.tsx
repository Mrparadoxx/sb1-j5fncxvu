import { Search } from 'lucide-react';
import AnnouncementBar from './AnnouncementBar';

export default function Header() {
  return (
    <>
      <AnnouncementBar />

      <header className="bg-transparent text-white absolute top-[34px] left-0 right-0 z-50">
        <div className="w-full px-4 md:px-6 py-4">
          <div className="flex items-center justify-between gap-4 md:gap-8">
            <div className="flex items-center gap-10">
              <img
                src="/realbig.hero.text.svg"
                alt="REAL BIG"
                className="h-5 md:h-7"
              />

              <nav className="hidden lg:flex items-center gap-8">
                <a href="#men" className="text-white text-xs font-normal tracking-wider hover:text-[#E63946] transition-colors">
                  MEN
                </a>
                <a href="#collections" className="text-white text-xs font-normal tracking-wider hover:text-[#E63946] transition-colors">
                  COLLECTIONS
                </a>
                <a href="#accessories" className="text-white text-xs font-normal tracking-wider hover:text-[#E63946] transition-colors">
                  ACCESSORIES
                </a>
                <a href="#sale" className="text-[#E63946] text-xs font-normal tracking-wider">
                  SALE
                </a>
              </nav>
            </div>

            <div className="w-[180px] hidden md:block ml-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full bg-white/10 border border-white/60 rounded px-3 py-1.5 text-sm text-white placeholder-white/70 focus:outline-none focus:border-white"
                />
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/70" />
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <button className="group relative hidden md:block text-xs border border-white px-4 py-2 overflow-hidden">
                <span className="absolute inset-0 bg-white origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out" />
                <span className="relative z-10 text-white group-hover:text-black transition-colors duration-200">
                  MEMBERSHIP
                </span>
              </button>

              <button className="hover:text-[#E63946] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="7" r="4" />
                  <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
                </svg>
              </button>

              <button className="hover:text-[#E63946] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="7" width="16" height="14" rx="2" />
                  <path d="M8 7V5a4 4 0 0 1 8 0v2" />
                </svg>
              </button>
            </div>

            <div className="flex md:hidden items-center gap-5">
              <button className="hover:text-[#E63946] transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>

              <button className="hover:text-[#E63946] transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="7" width="16" height="14" rx="2" />
                  <path d="M8 7V5a4 4 0 0 1 8 0v2" />
                </svg>
              </button>

              <button className="hover:text-[#E63946] transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
