/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage, SafetyPage } from './pages/AboutAndSafetyPages';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ProjectsPage, ProjectDetailPage } from './pages/ProjectsPage';
import { FaqPage, InsightsPage, LegalPage } from './pages/FaqAndInsightsPages';
import { QuotePage, ContactPage } from './pages/ContactAndQuotePages';

const RouteView: React.FC = () => {
  const { path } = useRouter();

  if (path === '/' || path === '') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/services') return <ServicesOverviewPage mode="services" />;
  if (path === '/crane-rental-solutions') return <ServicesOverviewPage mode="rental-solutions" />;
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    return <ServiceDetailPage slug={slug} />;
  }
  if (path === '/equipment') return <EquipmentPage />;
  if (path === '/industries') return <IndustriesPage />;
  if (path === '/projects') return <ProjectsPage />;
  if (path.startsWith('/projects/')) {
    const slug = path.replace('/projects/', '');
    return <ProjectDetailPage slug={slug} />;
  }
  if (path === '/safety') return <SafetyPage />;
  if (path === '/faqs') return <FaqPage />;
  if (path === '/insights') return <InsightsPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/request-quote') return <QuotePage />;
  if (path === '/privacy-policy') return <LegalPage type="privacy" />;
  if (path === '/terms-and-conditions') return <LegalPage type="terms" />;

  return <HomePage />;
};

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#EFF1ED] text-[#021202]">
        <Navbar />
        <main className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
