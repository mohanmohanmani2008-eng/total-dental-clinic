/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AppointmentPage } from './pages/AppointmentPage';
import { TREATMENT_OPTIONS, TreatmentName } from './data/clinicData';

const ALLOWED_SECTION_HASHES = new Set([
  'treatments',
  'gallery',
  'care',
  'contact',
]);

function normalizePath(pathname: string): string {
  if (pathname === '/appointment' || pathname === '/appointment/') {
    return '/appointment';
  }
  return '/';
}

function parseTreatmentFromSearch(search: string): TreatmentName | undefined {
  const params = new URLSearchParams(search);
  const raw = params.get('treatment');
  if (!raw) return undefined;
  return TREATMENT_OPTIONS.find((item) => item === raw);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedTreatment, setSelectedTreatment] = useState<
    TreatmentName | undefined
  >(() => parseTreatmentFromSearch(window.location.search));

  const scrollToSection = useCallback((hash?: string) => {
    if (!hash || !ALLOWED_SECTION_HASHES.has(hash)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const navigate = useCallback(
    (path: string, hash?: string, treatment?: TreatmentName) => {
      const normalized = normalizePath(path);
      const nextUrl =
        normalized === '/appointment' && treatment
          ? `/appointment?treatment=${encodeURIComponent(treatment)}`
          : hash
            ? `${normalized}#${hash}`
            : normalized;

      if (
        window.location.pathname + window.location.search + window.location.hash !==
        nextUrl
      ) {
        window.history.pushState({}, '', nextUrl);
      }

      setCurrentPath(normalized);
      setSelectedTreatment(treatment);

      if (normalized === '/appointment') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scrollToSection(hash);
      }
    },
    [scrollToSection]
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      setSelectedTreatment(parseTreatmentFromSearch(window.location.search));
      if (window.location.hash) {
        scrollToSection(window.location.hash.replace('#', ''));
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToSection]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Header currentPath={currentPath} onNavigate={navigate} />

      <div className="flex-1">
        {currentPath === '/appointment' ? (
          <AppointmentPage
            initialTreatment={selectedTreatment}
            onNavigate={navigate}
          />
        ) : (
          <HomePage onNavigate={navigate} />
        )}
      </div>

      <Footer onNavigate={navigate} />
    </div>
  );
}
