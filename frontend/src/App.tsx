import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { SectionStyles } from './sections/shared';
import Home from './pages/Home';

/**
 * Route-level code splitting. Only Home is in the initial bundle; every other
 * page is fetched on navigation. One Route per entry in brief.site.pages, plus
 * the title template, which is one route serving every entry in the catalogue.
 */
const Browse = lazy(() => import('./pages/Browse'));
const TitlePage = lazy(() => import('./pages/Title'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Account = lazy(() => import('./pages/Account'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <>
      <SectionStyles />
      <SiteHeader />
      <main id="main">
        <Suspense fallback={<div className="shell section" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/titles/:slug" element={<TitlePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/account" element={<Account />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
