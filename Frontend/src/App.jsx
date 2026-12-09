import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Button, Container, Section, SectionHeading } from './components/ui';
import { ROUTES } from './config/site';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const ForClientsPage = lazy(() => import('./pages/ForClientsPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function NotFoundView() {
  return (
    <Section surface="light" spacing="spacious">
      <Container size="narrow" className="text-center">
        <SectionHeading
          eyebrow="404"
          title="Page Not Found"
          description="The page you are looking for does not exist or may have moved."
          align="center"
          as="h1"
        />
        <div className="mt-8">
          <Button to={ROUTES.home} variant="primary" size="lg">
            Return to Home
          </Button>
        </div>
      </Container>
    </Section>
  );
}

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-orbit-cyan border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <MainLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.about} element={<AboutPage />} />
          <Route path={ROUTES.services} element={<ServicesPage />} />
          <Route path={ROUTES.industries} element={<IndustriesPage />} />
          <Route path={ROUTES.forClients} element={<ForClientsPage />} />
          <Route path={ROUTES.careers} element={<CareersPage />} />
          <Route path={ROUTES.insights} element={<InsightsPage />} />
          <Route path={`${ROUTES.insights}/:slug`} element={<ArticleDetailPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}
