import React from 'react';
import { ShoppingBag, User, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../services/authService';

export default function Header() {
  const { user, profile } = useAuth();

  return (
    <div className="sticky top-0 z-50">
      {/* Traditional Pattern Header Bar */}
      <div className="h-3 w-full indian-flag-bar"></div>

      <header className="bg-white border-b-4 border-gold px-4 sm:px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-burnt-orange rounded-lg flex items-center justify-center text-white font-bold text-2xl shadow-md rotate-3">
            HS
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl sm:text-2xl font-black text-henna tracking-tight">
              HALLI-SANTHE <span className="text-ochre font-normal">DIGITAL</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-wood/60 font-bold">
              Village Crafts Market
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 mr-4">
            <span className="text-xs font-black text-ochre uppercase tracking-tighter">Vocal for Local</span>
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-peach px-4 py-2 rounded-full border-2 border-gold shadow-sm">
                <div className="w-8 h-8 rounded-full bg-santhe-green flex items-center justify-center border-2 border-white shadow-md">
                  <span className="text-white text-xs">👤</span>
                </div>
                <span className="hidden sm:inline text-sm font-black text-wood">
                  Namaste, {profile?.name || 'Guest'}
                </span>
              </div>
              <button 
                onClick={() => logout()}
                className="p-2 text-ochre hover:text-henna transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <a 
              href="/login" 
              className="bg-santhe-green text-white px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest santhe-button-shadow active:translate-y-1 active:shadow-none transition-all"
            >
              Login
            </a>
          )}
          
          <button className="sm:hidden p-2 text-wood">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>
    </div>
  );
}
