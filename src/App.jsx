import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
// Add page imports here
import { useState } from 'react';
import Home from '@/pages/Home';
import ChatResearch from '@/pages/ChatResearch';
import CodeGeneration from '@/pages/CodeGeneration';
import GameBuilder from '@/pages/GameBuilder';
import ImageGeneration from '@/pages/ImageGeneration';
import Documents from '@/pages/Documents';
import WebResearch from '@/pages/WebResearch';
import VideoGeneration from '@/pages/VideoGeneration';
import Prompts from '@/pages/Prompts';
import HistoryPage from '@/pages/History';
import BootScreen from '@/components/BootScreen';
import AnimatedBackground from '@/components/AnimatedBackground';
import Sidebar from '@/components/Sidebar';
import FloatingMic from '@/components/FloatingMic';
import { hasSeenBoot, setBooted } from '@/lib/storage';

const AnimatedPage = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
  >
    {children}
  </motion.div>
);

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();
  const [booting, setBooting] = useState(!hasSeenBoot());
  const location = useLocation();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  if (booting) {
    return <BootScreen onComplete={() => { setBooting(false); setBooted(); }} />;
  }

  return (
    <>
      <AnimatedBackground />
      <Sidebar />
      <FloatingMic />
      <main className="md:ml-64 pb-20 md:pb-0 min-h-screen relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<AnimatedPage><Home /></AnimatedPage>} />
            <Route path="/chat" element={<AnimatedPage><ChatResearch /></AnimatedPage>} />
            <Route path="/code" element={<AnimatedPage><CodeGeneration /></AnimatedPage>} />
            <Route path="/game" element={<AnimatedPage><GameBuilder /></AnimatedPage>} />
            <Route path="/image" element={<AnimatedPage><ImageGeneration /></AnimatedPage>} />
            <Route path="/documents" element={<AnimatedPage><Documents /></AnimatedPage>} />
            <Route path="/research" element={<AnimatedPage><WebResearch /></AnimatedPage>} />
            <Route path="/video" element={<AnimatedPage><VideoGeneration /></AnimatedPage>} />
            <Route path="/prompts" element={<AnimatedPage><Prompts /></AnimatedPage>} />
            <Route path="/history" element={<AnimatedPage><HistoryPage /></AnimatedPage>} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  );
};

function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App