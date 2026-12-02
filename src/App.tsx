import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  CLINIC,
  TREATMENT_GROUPS,
  TreatmentGroup,
  TREATMENTS,
} from './data/clinicData';
import { AboutPage } from './pages/AboutPage';
import { BookPage } from './pages/BookPage';
import { ContactPage } from './pages/ContactPage';
import { DentistsPage } from './pages/DentistsPage';
import { FeesPage } from './pages/FeesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PatientInfoPage } from './pages/PatientInfoPage';
import { PrivacyTermsPage } from './pages/PrivacyTermsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { TreatmentsPage } from './pages/TreatmentsPage';

interface ParsedRoute {
  path: string;
  filter: 'All' | TreatmentGroup;
}

function parseHashRoute(): ParsedRoute {
  const rawHash = window.location.hash || '#/';
  const withoutHash = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  const [rawPath, rawQuery = ''] = withoutHash.split('?');
  const normalizedPath =
    rawPath === '' ? '/' : rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;

  const params = new URLSearchParams(rawQuery);
  const filterParam = params.get('filter');
  const validFilter = TREATMENT_GROUPS.find(
    (g) => g.toLowerCase() === (filterParam || '').toLowerCase()
  );

  return {
    path: normalizedPath,
    filter: validFilter ?? 'All',
  };
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHashRoute());
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const matchedTreatment = route.path.startsWith('/treatments/')
    ? TREATMENTS.find(
        (t) => t.slug === route.path.replace('/treatments/', '')
      ) ?? null
    : null;

  // Update unique document.title per view
  useEffect(() => {
    let title = `${CLINIC.name} — ${CLINIC.tagline}`;
    if (route.path === '/about') {
      title = `About — ${CLINIC.name}`;
    } else if (route.path === '/treatments') {
      title =
        route.filter === 'All'
          ? `Treatments — ${CLINIC.name}`
          : `${route.filter} Treatments — ${CLINIC.name}`;
    } else if (matchedTreatment) {
      title = `${matchedTreatment.name} — ${CLINIC.name}`;
    } else if (route.path === '/dentists') {
      title = `Dentists & Areas of Care — ${CLINIC.name}`;
    } else if (route.path === '/fees') {
      title = `Indicative Fees — ${CLINIC.name}`;
    } else if (route.path === '/gallery') {
      title = `Gallery — ${CLINIC.name}`;
    } else if (route.path === '/patient-info') {
      title = `Patient Information — ${CLINIC.name}`;
    } else if (route.path === '/book') {
      title = `Book Appointment — ${CLINIC.name}`;
    } else if (route.path === '/contact') {
      title = `Contact — ${CLINIC.name}`;
    } else if (route.path === '/privacy' || route.path === '/terms') {
      title = `Privacy and Terms — ${CLINIC.name}`;
    } else if (route.path !== '/') {
      title = `Page Not Found — ${CLINIC.name}`;
    }
    document.title = title;
  }, [route.path, route.filter, matchedTreatment]);

  const handleFilterChange = useCallback((filter: 'All' | TreatmentGroup) => {
    window.location.hash =
      filter === 'All' ? '#/treatments' : `#/treatments?filter=${filter}`;
  }, []);

  const handleToggleTreatment = useCallback((name: string) => {
    setSelectedTreatments((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }, []);

  const handleBookSingle = useCallback((name: string) => {
    setSelectedTreatments([name]);
    window.location.hash = '#/book';
  }, []);

  const renderPage = () => {
    if (route.path === '/') {
      return <HomePage />;
    }
    if (route.path === '/about') {
      return <AboutPage />;
    }
    if (route.path === '/treatments') {
      return (
        <TreatmentsPage
          activeFilter={route.filter}
          onFilterChange={handleFilterChange}
          selectedTreatments={selectedTreatments}
          onToggleTreatment={handleToggleTreatment}
          onBookSingle={handleBookSingle}
        />
      );
    }
    if (route.path.startsWith('/treatments/')) {
      return matchedTreatment ? (
        <TreatmentDetailPage
          treatment={matchedTreatment}
          onBookSingle={handleBookSingle}
        />
      ) : (
        <NotFoundPage />
      );
    }
    if (route.path === '/dentists') {
      return <DentistsPage />;
    }
    if (route.path === '/fees') {
      return <FeesPage onBookSingle={handleBookSingle} />;
    }
    if (route.path === '/gallery') {
      return <GalleryPage />;
    }
    if (route.path === '/patient-info') {
      return <PatientInfoPage />;
    }
    if (route.path === '/book') {
      return (
        <BookPage
          selectedTreatments={selectedTreatments}
          onChangeTreatments={setSelectedTreatments}
        />
      );
    }
    if (route.path === '/contact') {
      return <ContactPage />;
    }
    if (route.path === '/privacy' || route.path === '/terms') {
      return <PrivacyTermsPage />;
    }
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F2] text-[#1C2526]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#0F2A2E] focus:text-[#F8F6F2]"
      >
        Skip to content
      </a>

      <Header currentPath={route.path} selectedCount={selectedTreatments.length} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}
