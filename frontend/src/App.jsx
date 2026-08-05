import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './Contexts/AuthContext';
import './styles/global.css';

const LandingPage = lazy(() => import('./pages/Landing/LandingPage'));
const AuthPage = lazy(() => import('./pages/Auth/AuthPage'));
const DashboardPage = lazy(() => import('./pages/Dashboard/DashboardPage'));
const HistoryPage = lazy(() => import('./pages/History/HistoryPage'));
const MeetingPage = lazy(() => import('./pages/Meeting/MeetingPage'));

function AppLoader() {
  return <main className="app-loader" aria-label="Loading application"><span /></main>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<AppLoader />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/home" element={<DashboardPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/:url" element={<MeetingPage />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}
