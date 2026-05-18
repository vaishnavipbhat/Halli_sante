/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import ArtisanDashboard from './pages/ArtisanDashboard';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-4">
        <div className="w-16 h-16 border-4 border-terracotta border-t-transparent rounded-full animate-spin shadow-xl"></div>
        <div className="text-center font-display">
          <h1 className="text-2xl font-black text-deep mb-1">Halli-Santhe</h1>
          <p className="text-sm font-bold text-terracotta/60 uppercase tracking-widest animate-pulse">Entering the Digital Market...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route 
          path="/dashboard" 
          element={
            user && profile?.role === 'artisan' 
              ? <ArtisanDashboard /> 
              : <Navigate to="/login" />
          } 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      
      {/* Quick Access for Artisans if Logged In */}
      {user && profile?.role === 'artisan' && (
        <a 
          href="/dashboard" 
          className="fixed bottom-8 right-8 bg-deep text-white px-8 py-4 rounded-full font-black shadow-2xl shadow-deep/40 hover:scale-110 active:scale-95 transition-all z-50 flex items-center gap-2 border-2 border-white/20 backdrop-blur-md"
        >
          <div className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
          Artisan Dashboard
        </a>
      )}
    </Router>
  );
}

