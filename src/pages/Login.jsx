import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Eye, EyeOff, User, Lock, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';

const Login = () => {
  const { login, authError, setAuthError } = useAuth();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      return saved === 'true' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  const navigate = useNavigate();
  const loginIdRef = useRef(null);

  useEffect(() => {
    if (loginIdRef.current) {
      loginIdRef.current.focus();
    }
    setAuthError('');
  }, [setAuthError]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!loginId.trim() || !password.trim()) {
      return;
    }
    setLoading(true);
    const success = await login(loginId.trim(), password.trim(), rememberMe);
    setLoading(false);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="relative min-h-screen w-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-slate-900 text-slate-800 dark:text-slate-100 overflow-hidden transition-colors duration-300 p-4">
      {/* Background Mesh Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] rounded-full bg-[#DBEAFE] opacity-[0.20] blur-[160px] dark:opacity-0 transition-all duration-300" />
        <div className="absolute top-[25%] left-[25%] w-[50%] h-[50%] rounded-full bg-[#EFF6FF] opacity-[0.12] blur-[160px] dark:opacity-0 transition-all duration-300" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full bg-[#E0F2FE] opacity-[0.18] blur-[160px] dark:opacity-0 transition-all duration-300" />
      </div>

      {/* Floating Theme Toggle (Login Page) */}
      <div className="absolute top-6 right-6 z-10">
        <button
          onClick={() => setDarkMode(prev => !prev)}
          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shadow-xs"
          aria-label="Toggle Theme"
        >
          {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Glassmorphic Login Card */}
      <div className="relative z-10 w-full max-w-md premium-card p-8 md:p-10 text-center animate-fade-in">
        
        {/* Soft radial glow behind login card title */}
        <div className="absolute top-[10%] left-[20%] w-60 h-28 rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none dark:hidden" />

        <div className="flex flex-col items-center gap-2.5 mb-8">
          <div className="flex items-center justify-center h-10 w-10 rounded-2xl bg-blue-600 text-white shadow-sm dark:bg-blue-500">
            <Sparkles className="h-5.5 w-5.5" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            EduSphere
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sign in to access your instructor dashboard.
          </p>
        </div>

        {authError && (
          <div className="mb-6 p-3 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/40 rounded-xl text-left">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div>
            <label htmlFor="login-id" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Login ID
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                id="login-id"
                required
                ref={loginIdRef}
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="e.g. INS-847291"
                disabled={loading}
                className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all duration-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:bg-slate-900"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-pw" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                id="login-pw"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="block w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all duration-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:bg-slate-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                disabled={loading}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-semibold select-none">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={loading}
                className="h-4 w-4 border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 rounded-md cursor-pointer"
              />
              <span>Remember Me</span>
            </label>
            
            <a
              href="#forgot-password"
              onClick={(e) => { e.preventDefault(); alert("Mock password reset link clicked."); }}
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Forgot Password?
            </a>
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="w-full py-3 px-5 flex items-center justify-center gap-2 rounded-xl shadow-md cursor-pointer text-sm font-semibold mt-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </Button>
        </form>

      </div>
    </div>
  );
};

export default Login;
