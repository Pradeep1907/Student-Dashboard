import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, LogIn, ShieldCheck, Sparkles } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // For now, any login works
      localStorage.setItem('isAuthenticated', 'true');
      addToast('Welcome back, Alex! Redirecting to your dashboard...', 'success');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative z-10 border border-gray-100">
        {/* Left Side: Illustration & Branding */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-primary relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-12">
              <div className="bg-white p-2 rounded-xl">
                <div className="w-6 h-6 border-2 border-primary rounded-full flex items-center justify-center">
                  <span className="text-primary text-[10px] font-bold">U</span>
                </div>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">UniDash</span>
            </div>
            
            <div className="space-y-6 max-w-sm">
              <h1 className="text-4xl font-black text-white leading-tight">
                Manage your academic journey in one place.
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                Experience the next generation of student portals with real-time tracking, AI insights, and seamless collaboration.
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-8">
            <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="p-3 bg-white/10 rounded-xl">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Secure Access</p>
                <p className="text-xs text-white/50">Enterprise-grade security for your data.</p>
              </div>
            </div>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-primary" 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} 
                  alt="User" 
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-primary flex items-center justify-center text-[10px] font-bold text-white backdrop-blur-sm">
                +2k
              </div>
              <span className="ml-6 flex items-center text-xs font-bold text-white/60">
                Join 2,000+ active students
              </span>
            </div>
          </div>

          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center">
          <div className="mb-10 text-center lg:text-left">
            <div className="lg:hidden flex justify-center mb-6">
               <div className="bg-primary p-2 rounded-xl">
                <div className="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">U</span>
                </div>
              </div>
            </div>
            <h2 className="text-3xl font-black text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-500 font-medium">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Student Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary block p-4 pl-12 transition-all outline-none"
                  placeholder="alex.johnson@university.edu"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Password</label>
                <a href="#" className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Forgot?</a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary block p-4 pl-12 transition-all outline-none"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-3 ml-1">
              <input 
                type="checkbox" 
                id="remember"
                className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary focus:ring-2"
              />
              <label htmlFor="remember" className="text-xs font-bold text-gray-500 cursor-pointer">Remember for 30 days</label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transform hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-gray-50 text-center">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-tight">
              Don't have an account? 
              <a href="#" className="text-primary ml-2 hover:underline">Contact Admissions</a>
            </p>
          </div>
          
          <div className="mt-6 flex justify-center space-x-6">
            <div className="flex items-center text-[10px] font-black text-gray-300 uppercase tracking-widest">
              <Sparkles className="w-3 h-3 mr-1" /> Best in Class
            </div>
            <div className="flex items-center text-[10px] font-black text-gray-300 uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3 mr-1" /> GDPR Compliant
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
