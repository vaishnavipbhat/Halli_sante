import React, { useState } from 'react';
import { ShoppingBag, TabletSmartphone, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { login, signup } from '../services/authService';
import { motion, AnimatePresence } from 'motion/react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'artisan' | 'buyer'>('buyer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(mobile, password);
      } else {
        await signup(mobile, password, name, role);
      }
      window.location.href = '/';
    } catch (err: any) {
      console.error("Auth submit error:", err);
      if (err.code === 'auth/network-request-failed') {
        setError('Network Error: Please check your internet connection, disable ad-blockers, or try opening the app in a NEW TAB if you are in the preview.');
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError('Invalid mobile number or digital key.');
      } else {
        setError(err.message || 'Authentication failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-cream indian-flag-bar/10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden border-8 border-gold relative"
      >
        <div className="bg-ochre py-10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="text-6xl mb-4">🐘</div>
          <h2 className="text-4xl font-display font-black text-white uppercase tracking-tight">
            {isLogin ? 'Welcome' : 'Join Us'}
          </h2>
          <p className="text-orange-100 font-bold uppercase tracking-widest text-[10px]">
            {isLogin ? 'Login to Halli-Santhe' : 'Preserve our Heritage'}
          </p>
        </div>

        <div className="p-10 flex flex-col gap-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-henna uppercase tracking-[0.2em] px-1">Artisan Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter Full Name"
                      className="w-full p-4 bg-peach border-2 border-border-light rounded-2xl focus:border-ochre outline-none text-lg font-bold text-wood transition-all"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required={!isLogin}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 pb-2">
                    <button
                      type="button"
                      onClick={() => setRole('buyer')}
                      className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 transition-all flex items-center justify-center gap-2 ${
                        role === 'buyer' 
                          ? 'border-ochre bg-ochre/10 text-ochre' 
                          : 'border-peach text-wood/30'
                      }`}
                    >
                      {role === 'buyer' && <CheckCircle2 className="w-3 h-3" />}
                      I am a Buyer
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('artisan')}
                      className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 transition-all flex items-center justify-center gap-2 ${
                        role === 'artisan' 
                          ? 'border-saffron bg-saffron/10 text-saffron' 
                          : 'border-peach text-wood/30'
                      }`}
                    >
                      {role === 'artisan' && <CheckCircle2 className="w-3 h-3" />}
                      I am an Artisan
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-henna uppercase tracking-[0.2em] px-1">Mobile Number</label>
              <div className="relative">
                <input 
                  type="tel" 
                  placeholder="+91 98XXX XXXXX"
                  className="w-full p-4 bg-peach border-2 border-border-light rounded-2xl focus:border-ochre outline-none text-lg font-bold text-wood transition-all"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                />
                <TabletSmartphone className="absolute right-4 top-1/2 -translate-y-1/2 text-wood/20 w-5 h-5 md:hidden" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-henna uppercase tracking-[0.2em] px-1">Digital Key (Password)</label>
              <div className="relative">
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full p-4 bg-peach border-2 border-border-light rounded-2xl focus:border-ochre outline-none text-lg text-wood transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-wood/20 w-5 h-5 md:hidden" />
              </div>
            </div>

            {error && (
              <p className="text-santhe-red text-xs font-black text-center bg-santhe-red/5 py-3 rounded-xl border border-santhe-red/20">{error}</p>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-santhe-green text-white rounded-2xl font-black text-xl santhe-button-shadow active:translate-y-1 active:shadow-none transition-all uppercase tracking-wider flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Enter the Santhe' : 'Start Journey'}
                  <ArrowRight className="w-6 h-6 stroke-[3]" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm font-bold text-henna">
            {isLogin ? "New Artisan?" : "Already have an account?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-ochre font-black underline decoration-2 underline-offset-4 hover:text-henna transition-colors"
            >
              {isLogin ? 'Register Now' : 'Login Now'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
