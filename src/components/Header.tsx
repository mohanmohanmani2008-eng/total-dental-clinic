import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_NAME } from '../data/clinicData';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
        >
          {CLINIC_NAME}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="/#treatments"
            onClick={(e) => handleLinkClick(e, '/', 'treatments')}
            className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0284C7]"
          >
            Treatments
          </a>
          <a
            href="/#gallery"
            onClick={(e) => handleLinkClick(e, '/', 'gallery')}
            className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0284C7]"
          >
            Clinic Gallery
          </a>
          <a
            href="/#care"
            onClick={(e) => handleLinkClick(e, '/', 'care')}
            className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0284C7]"
          >
            Patient Care
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleLinkClick(e, '/', 'contact')}
            className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0284C7]"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          {currentPath === '/appointment' ? (
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[#0B1F3A] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            >
              Back to Home
            </a>
          ) : (
            <a
              href="/appointment"
              onClick={(e) => handleLinkClick(e, '/appointment')}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#133159] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            >
              Book Appointment
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1F3A] hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          <a
            href="/#treatments"
            onClick={(e) => handleLinkClick(e, '/', 'treatments')}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0B1F3A] rounded-lg"
          >
            Treatments
          </a>
          <a
            href="/#gallery"
            onClick={(e) => handleLinkClick(e, '/', 'gallery')}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0B1F3A] rounded-lg"
          >
            Clinic Gallery
          </a>
          <a
            href="/#care"
            onClick={(e) => handleLinkClick(e, '/', 'care')}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0B1F3A] rounded-lg"
          >
            Patient Care
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleLinkClick(e, '/', 'contact')}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0B1F3A] rounded-lg"
          >
            Contact
          </a>
          <a
            href="/appointment"
            onClick={(e) => handleLinkClick(e, '/appointment')}
            className="block px-3 py-2.5 text-sm font-semibold text-[#0284C7] hover:bg-[#EFF6FF] rounded-lg"
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}
