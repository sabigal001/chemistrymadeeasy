import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { SmoothScroll } from './components/animations/SmoothScroll';
import { WhyPanel } from './components/shared/WhyPanel';
import { DemoAuthModal } from './components/shared/DemoAuthModal';
import { ProGateModal } from './components/shared/ProGateModal';
import { ToastStack } from './components/shared/ToastStack';
import { LandingPage } from './pages/LandingPage';

// Lazy-load heavier app routes for fast initial landing paint
const PricingPage = lazy(() => import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const LessonsPage = lazy(() => import('./pages/LessonsPage').then((m) => ({ default: m.LessonsPage })));
const LessonDetailPage = lazy(() => import('./pages/LessonDetailPage').then((m) => ({ default: m.LessonDetailPage })));
const NamingEnginePage = lazy(() => import('./pages/NamingEnginePage').then((m) => ({ default: m.NamingEnginePage })));
const IsomersPage = lazy(() => import('./pages/IsomersPage').then((m) => ({ default: m.IsomersPage })));
const PracticePage = lazy(() => import('./pages/PracticePage').then((m) => ({ default: m.PracticePage })));
const ExamsPage = lazy(() => import('./pages/ExamsPage').then((m) => ({ default: m.ExamsPage })));
const ProgressPage = lazy(() => import('./pages/ProgressPage').then((m) => ({ default: m.ProgressPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })));

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-surface dark:bg-midnight flex items-center justify-center p-6">
    <div className="w-full max-w-md space-y-4 animate-pulse">
      <div className="h-6 w-40 rounded-lg bg-indigo/10 dark:bg-white/10" />
      <div className="h-32 rounded-2xl bg-indigo/10 dark:bg-white/10" />
      <div className="h-16 rounded-2xl bg-indigo/10 dark:bg-white/10" />
    </div>
  </div>
);

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <SmoothScroll>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/learn" element={<DashboardPage />} />
              <Route path="/learn/lessons" element={<LessonsPage />} />
              <Route path="/learn/lessons/:slug" element={<LessonDetailPage />} />
              <Route path="/learn/naming-engine" element={<NamingEnginePage />} />
              <Route path="/learn/isomers" element={<IsomersPage />} />
              <Route path="/learn/practice" element={<PracticePage />} />
              <Route path="/learn/exams" element={<ExamsPage />} />
              <Route path="/learn/progress" element={<ProgressPage />} />
              <Route path="/learn/profile" element={<ProfilePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <WhyPanel />
          <DemoAuthModal />
          <ProGateModal />
          <ToastStack />
        </SmoothScroll>
      </BrowserRouter>
    </AppProvider>
  );
}
