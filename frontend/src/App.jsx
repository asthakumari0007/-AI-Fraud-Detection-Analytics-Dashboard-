import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ShieldAlert, ShieldCheck, Activity,
  AlertTriangle, MapPin, Smartphone,
  Search, Bell, Settings,
  Map, FileText, Cpu, LayoutDashboard, TrendingUp,
  RefreshCw, Globe, BrainCircuit, Target, Lock, User,
  Mail, ArrowRight, CheckCircle2, AlertCircle
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { TransactionsTab, AlertsTab, AIAnalysisTab, LocationsTab, ReportsTab, ModelsTab, SettingsTab, InteractiveMap } from './DashboardTabs';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const Toast = ({ message, type }) => (
  <div className={`fixed top-4 right-4 flex items-center gap-2 px-4 py-3 rounded-lg shadow-2xl z-50 animate-in slide-in-from-top-5 ${type === 'error' ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'}`}>
      {type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
      <span className="text-sm font-medium">{message}</span>
  </div>
);

function AuthPortal({ onLogin }) {
  const [view, setView] = useState('login'); // login, signup, forgot
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Admin');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) return showToast('Please fill in all fields', 'error');
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'admin@fraud-ai.com' && password === 'admin123') {
        showToast('Login successful!', 'success');
        if (rememberMe) {
          localStorage.setItem('jwt_auth_token', 'mock_token_abcdef123456');
        }
        setTimeout(() => onLogin(), 1000);
      } else {
        showToast('Invalid email or password', 'error');
      }
    }, 1200);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!email || !password || !name) return showToast('Please fill in all fields', 'error');
    if (password.length < 6) return showToast('Password must be at least 6 characters', 'error');
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast('Account created! Please login.', 'success');
      setView('login');
      setPassword('');
    }, 1500);
  };

  const handleForgot = (e) => {
    e.preventDefault();
    if (!email) return showToast('Please enter your email', 'error');
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast('Password reset link sent to your email!', 'success');
      setView('login');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {toast && <Toast message={toast.msg} type={toast.type} />}
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="w-full max-w-md bg-[#0a0c10]/80 backdrop-blur-xl border border-slate-800/60 p-8 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] z-10 animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
             <ShieldAlert className="text-blue-500 w-12 h-12" strokeWidth={1.5} />
             <div className="absolute inset-0 bg-blue-500 blur-md opacity-40"></div>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
             {view === 'login' ? 'AI Fraud Detection' : view === 'signup' ? 'Create Account' : 'Reset Password'}
          </h1>
          <p className="text-slate-400 text-sm mt-1">
             {view === 'login' ? 'Secure Admin Portal' : view === 'signup' ? 'Join the analytics platform' : 'Enter email to receive reset link'}
          </p>
        </div>

        <form onSubmit={view === 'login' ? handleLogin : view === 'signup' ? handleSignup : handleForgot} className="space-y-5">
          {view === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Full Name</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#151822] border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:bg-[#1a1d27] transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#151822] border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:bg-[#1a1d27] transition-all"
                placeholder="admin@fraud-ai.com"
              />
            </div>
          </div>
          
          {view !== 'forgot' && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5 flex justify-between">
                <span>Password</span>
                {view === 'login' && (
                  <button type="button" onClick={() => setView('forgot')} className="text-blue-400 hover:text-blue-300 transition-colors">Forgot?</button>
                )}
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#151822] border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:bg-[#1a1d27] transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
          )}

          {view === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Role</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-[#151822] border border-slate-800 rounded-lg py-2.5 px-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:bg-[#1a1d27] transition-all appearance-none"
              >
                <option>Admin</option>
                <option>Analyst</option>
                <option>Viewer</option>
              </select>
            </div>
          )}

          {view === 'login' && (
            <div className="flex items-center gap-2 pt-1">
              <input 
                 type="checkbox" 
                 id="remember" 
                 checked={rememberMe}
                 onChange={(e) => setRememberMe(e.target.checked)}
                 className="rounded border-slate-700 bg-[#151822] text-blue-600 focus:ring-blue-500/50 w-3.5 h-3.5 cursor-pointer" 
              />
              <label htmlFor="remember" className="text-xs text-slate-400 cursor-pointer select-none">Remember me</label>
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg text-sm transition-all duration-300 flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] mt-4"
          >
            {isLoading ? (
              <><RefreshCw size={16} className="animate-spin" /> Processing...</>
            ) : view === 'login' ? (
              <><ShieldCheck size={16} /> Secure Login</>
            ) : view === 'signup' ? (
              <>Create Account <ArrowRight size={16} /></>
            ) : (
              <><Mail size={16} /> Send Reset Link</>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-500">
          {view === 'login' ? (
             <p>Don't have an account? <button onClick={() => setView('signup')} className="text-blue-400 hover:text-blue-300 font-medium ml-1">Sign up</button></p>
          ) : (
             <p>Back to <button onClick={() => setView('login')} className="text-blue-400 hover:text-blue-300 font-medium ml-1">Login</button></p>
          )}
        </div>
      </div>
      
      {/* Demo Credentials Helper */}
      <div className="mt-8 bg-[#11131c]/80 backdrop-blur-md border border-slate-800 p-4 rounded-xl text-xs text-slate-400 max-w-sm text-center">
        <p className="font-bold text-slate-300 mb-1">Demo Credentials</p>
        <p>Email: <span className="text-emerald-400 font-mono">admin@fraud-ai.com</span></p>
        <p>Password: <span className="text-emerald-400 font-mono">admin123</span></p>
      </div>
    </div>
  );
}

function App() {
  const [stats, setStats] = useState(null);
  const [recentTx, setRecentTx] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Transaction State
  const [amount, setAmount] = useState('4000');
  const [location, setLocation] = useState('Delhi');
  const [device, setDevice] = useState('mobile');
  const [failedLogins, setFailedLogins] = useState('0');
  const [alertMsg, setAlertMsg] = useState(null);

  // Profile State
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('jwt_auth_token') ? true : false;
  });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Startup Features State
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [liveStats, setLiveStats] = useState({ safe: 4572, fraud: 428, alerts: 513 });

  // Time state
  const [currentTime, setCurrentTime] = useState(new Date());

  // Navigation state
  const [activeTab, setActiveTab] = useState('Overview');

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [chartFilter, setChartFilter] = useState('Last 30 Days');
  const [showAllTx, setShowAllTx] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [language, setLanguage] = useState('English (US)');

  const translations = {
    'English (US)': { dashboard: 'Dashboard', overview: 'Overview', tx: 'Transactions', alerts: 'Alerts', ai: 'AI Analysis', loc: 'Locations', rep: 'Reports', mod: 'Models', set: 'Settings', sys: 'System Health', modelSt: 'AI Model Status' },
    'Hindi': { dashboard: 'डैशबोर्ड', overview: 'अवलोकन', tx: 'लेन-देन', alerts: 'अलर्ट', ai: 'AI विश्लेषण', loc: 'स्थान', rep: 'रिपोर्ट', mod: 'मॉडल', set: 'सेटिंग्स', sys: 'सिस्टम स्वास्थ्य', modelSt: 'AI मॉडल स्थिति' },
    'Spanish': { dashboard: 'Tablero', overview: 'Resumen', tx: 'Transacciones', alerts: 'Alertas', ai: 'Análisis IA', loc: 'Ubicaciones', rep: 'Reportes', mod: 'Modelos', set: 'Ajustes', sys: 'Salud del Sistema', modelSt: 'Estado del Modelo IA' }
  };
  const t = translations[language] || translations['English (US)'];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchData();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    const timeInterval = setInterval(() => setCurrentTime(new Date()), 1000);
    
    // Simulate real-time fraud detection counter
    const statsTimer = setInterval(() => {
      setLiveStats(prev => {
        const newFraud = Math.random() > 0.8 ? 1 : 0;
        return {
          safe: prev.safe + Math.floor(Math.random() * 3),
          fraud: prev.fraud + newFraud,
          alerts: prev.alerts + newFraud + (Math.random() > 0.9 ? 1 : 0)
        };
      });
    }, 4000);

    return () => {
        clearInterval(interval);
        clearInterval(timeInterval);
        clearInterval(statsTimer);
    };
  }, []);

  async function fetchData() {
    try {
      const [statsRes, txRes] = await Promise.all([
        axios.get(`${API_URL}/dashboard-stats`).catch(() => ({ data: mockStats })),
        axios.get(`${API_URL}/recent-transactions`).catch(() => ({ data: mockTx }))
      ]);
      setStats((statsRes.data && statsRes.data.summary) ? statsRes.data : mockStats);
      setRecentTx((txRes.data && Array.isArray(txRes.data)) ? txRes.data : mockTx);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
      // Fallback to mock data for UI demo
      setStats(mockStats);
      setRecentTx(mockTx);
      setLoading(false);
    }
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/predict`, {
        amount: parseFloat(amount),
        location,
        device,
        failed_logins: parseInt(failedLogins)
      }).catch(() => ({ data: { is_fraud: false, risk_score: 3.3, risk_level: 'Low' } }));
      
      setAlertMsg(res.data);
      setTimeout(() => setAlertMsg(null), 5000);
      fetchData(); // Refresh data
    } catch (err) {
      console.error("Error predicting:", err);
    }
  };

  if (loading || !stats) {
    return <div className="min-h-screen flex items-center justify-center bg-[#0a0c10] text-white">Loading Dashboard...</div>;
  }

  if (!isLoggedIn) {
    return <AuthPortal onLogin={() => setIsLoggedIn(true)} />;
  }

  const confidenceScore = alertMsg ? (alertMsg.is_fraud ? alertMsg.risk_score : (100 - alertMsg.risk_score)).toFixed(1) : 96.7;

  const PIE_COLORS = ['#10b981', '#ef4444'];
  const pieData = [
    { name: 'Safe', value: liveStats.safe },
    { name: 'Fraud', value: liveStats.fraud }
  ];

  const sourceTrends = stats?.trends || mockStats.trends;
  const chartData = chartFilter === 'Last 7 Days' 
    ? sourceTrends.slice(-7) 
    : chartFilter === 'This Year' 
      ? sourceTrends 
      : sourceTrends;

  const filteredTx = recentTx.filter(tx => 
    (tx.id || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
    (tx.location || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
    (tx.device || '').toLowerCase().includes(searchQuery.toLowerCase())
  );
  const displayedTx = showAllTx ? filteredTx : filteredTx.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-300 font-sans flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#11131c] border-r border-slate-800/60 flex flex-col hidden md:flex shrink-0 z-10 shadow-xl">
        <div className="p-6 flex items-center gap-3">
          <div className="relative">
             <ShieldAlert className="text-blue-500 w-8 h-8" strokeWidth={1.5} />
             <div className="absolute inset-0 bg-blue-500 blur-sm opacity-20"></div>
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">
              AI Fraud Detection
            </h1>
            <h2 className="text-sm font-semibold text-white">{t.dashboard}</h2>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 mt-2 overflow-y-auto custom-scrollbar">
          {[
            { label: 'Overview', tLabel: t.overview, icon: <LayoutDashboard size={18} /> },
            { label: 'Transactions', tLabel: t.tx, icon: <Activity size={18} /> },
            { label: 'Alerts', tLabel: t.alerts, icon: <Bell size={18} /> },
            { label: 'AI Analysis', tLabel: t.ai, icon: <BrainCircuit size={18} /> },
            { label: 'Locations', tLabel: t.loc, icon: <Map size={18} /> },
            { label: 'Reports', tLabel: t.rep, icon: <FileText size={18} /> },
            { label: 'Models', tLabel: t.mod, icon: <Cpu size={18} /> },
            { label: 'Settings', tLabel: t.set, icon: <Settings size={18} /> }
          ].map((item, idx) => (
            <NavItem 
              key={idx} 
              icon={item.icon} 
              label={item.tLabel} 
              active={activeTab === item.label} 
              onClick={() => setActiveTab(item.label)} 
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800/60 space-y-3">
          <div onClick={() => setActiveTab('Settings')} className="bg-[#151822] p-3 rounded-xl border border-slate-800 relative overflow-hidden group cursor-pointer hover:border-slate-700 transition-colors">
             <div className="absolute right-[-10px] bottom-[-10px] opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Activity size={64} className="text-emerald-500"/>
             </div>
             <p className="text-xs text-slate-400 font-medium">{t.sys}</p>
             <p className="text-[11px] text-emerald-400 font-semibold mt-1 flex items-center gap-1.5">
                All Systems Operational
             </p>
          </div>
          <div onClick={() => setActiveTab('Models')} className="bg-[#151822] p-3 rounded-xl border border-slate-800 flex justify-between items-center cursor-pointer hover:border-slate-700 transition-colors">
             <div>
               <p className="text-xs text-slate-400 font-medium">{t.modelSt}</p>
               <p className="text-[11px] text-emerald-400 font-semibold mt-1">Active & Learning</p>
             </div>
             <div className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded">99.8%</div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-500 px-1 pt-1">
            <span>Last Updated</span>
            <div onClick={handleRefresh} className="flex items-center gap-1 hover:text-slate-300 transition-colors cursor-pointer group">
              <span>{isRefreshing ? 'Updating...' : 'Just now'}</span>
              <RefreshCw size={10} className={`${isRefreshing ? 'animate-spin text-blue-400' : 'group-hover:rotate-180'} transition-all duration-500`} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-[#11131c] border-b border-slate-800/60 flex items-center justify-between px-6 shrink-0 shadow-sm z-10">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search transactions, users, or locations..." 
                className="w-full bg-[#151822] border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:bg-[#1a1d27] transition-all placeholder:text-slate-600"
              />
            </div>
          </div>
          <div className="flex items-center gap-5 sm:gap-6 ml-4">
            <div className="hidden sm:flex items-center space-x-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-medium text-emerald-400">System Active</span>
            </div>
            <div className="relative cursor-pointer hover:scale-105 transition-transform">
              <div 
                className="bg-[#151822] p-2 rounded-full border border-slate-800 text-slate-400 hover:text-white transition-colors"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                 <Bell className="w-4 h-4" />
              </div>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#11131c]">
                {recentTx.filter(tx => tx.is_fraud).length || 0}
              </span>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-full mt-3 w-72 bg-[#11131c]/95 backdrop-blur-xl border border-slate-700/80 rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 overflow-hidden">
                  <div className="p-3 border-b border-slate-800/60 bg-[#151822]/50 flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-200">Notifications</span>
                    <span className="text-xs text-blue-400 cursor-pointer hover:text-blue-300">Mark all read</span>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                    {recentTx.filter(tx => tx.is_fraud).slice(0, 3).map((tx, idx) => (
                      <div key={idx} className="p-3 border-b border-slate-800/40 hover:bg-[#1a1d27] transition-colors cursor-pointer" onClick={() => { setSelectedTx(tx); setShowNotifications(false); }}>
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5"><ShieldAlert size={16} className="text-red-400" /></div>
                          <div>
                            <p className="text-xs font-semibold text-slate-200">High Risk Transaction</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">₹{tx.amount.toLocaleString()} - {tx.location}</p>
                            <p className="text-[10px] text-slate-500 mt-1">{tx.time || '2 min ago'}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="p-3 hover:bg-[#1a1d27] transition-colors cursor-pointer border-b border-slate-800/40">
                       <div className="flex items-start gap-3">
                          <div className="mt-0.5"><Activity size={16} className="text-emerald-400" /></div>
                          <div>
                            <p className="text-xs font-semibold text-slate-200">System Update</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Model accuracy improved to 96.7%</p>
                            <p className="text-[10px] text-slate-500 mt-1">1 hour ago</p>
                          </div>
                        </div>
                    </div>
                  </div>
                  <div className="p-2 border-t border-slate-800/60 text-center">
                    <button onClick={() => { setActiveTab('Alerts'); setShowNotifications(false); }} className="text-xs font-medium text-blue-400 hover:text-blue-300">View All Alerts</button>
                  </div>
                </div>
              )}
            </div>
            <div className="text-right hidden md:block">
              <p className="text-[11px] text-slate-300 font-medium">
                {currentTime.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5">{currentTime.toLocaleTimeString('en-US')}</p>
            </div>
            <div className="relative">
              <div 
                className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm cursor-pointer shadow-[0_0_10px_rgba(37,99,235,0.3)] hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-shadow overflow-hidden border border-blue-500/50" 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  "A"
                )}
              </div>
              
              {showProfileMenu && (
                  <div className="absolute right-0 top-full mt-3 w-56 bg-[#11131c]/95 backdrop-blur-xl border border-slate-700/80 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                      {!isLoggedIn ? (
                          <button 
                              onClick={() => { setIsLoggedIn(true); setShowProfileMenu(false); }}
                              className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-[#151822] hover:text-white transition-colors flex items-center gap-2"
                          >
                              <ShieldCheck size={16} className="text-blue-500" /> Secure Login
                          </button>
                      ) : (
                          <>
                              <div className="px-4 py-3 border-b border-slate-800/60 mb-1 bg-[#151822]/50">
                                  <p className="text-xs text-slate-500 mb-0.5">Signed in as</p>
                                  <p className="text-sm font-bold text-slate-200 truncate">admin@fraud-ai.com</p>
                              </div>
                              <label className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-[#151822] hover:text-white transition-colors cursor-pointer flex items-center gap-2 block">
                                  <div className="flex items-center gap-2 w-full">
                                      <Smartphone size={16} className="text-emerald-500" /> 
                                      <span>Upload Photo</span>
                                  </div>
                                  <input 
                                      type="file" 
                                      accept="image/*" 
                                      className="hidden" 
                                      onChange={(e) => {
                                          const file = e.target.files[0];
                                          if (file) {
                                              const reader = new FileReader();
                                              reader.onload = (e) => {
                                                  setProfilePhoto(e.target.result);
                                                  setShowProfileMenu(false);
                                              };
                                              reader.readAsDataURL(file);
                                          }
                                      }} 
                                  />
                              </label>
                              <button 
                                  onClick={() => { setActiveTab('Settings'); setShowProfileMenu(false); }}
                                  className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-[#151822] hover:text-white transition-colors flex items-center gap-2"
                              >
                                  <Settings size={16} className="text-slate-400" /> Account Settings
                              </button>
                              <div className="h-px bg-slate-800/60 my-1"></div>
                              <button 
                                  onClick={() => { 
                                    setIsLoggedIn(false); 
                                    setProfilePhoto(null); 
                                    setShowProfileMenu(false); 
                                    localStorage.removeItem('jwt_auth_token');
                                  }}
                                  className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2"
                              >
                                  <AlertTriangle size={16} /> Sign Out
                              </button>
                          </>
                      )}
                  </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Dashboard */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar bg-[#0a0c10]">
          
          {activeTab === 'Overview' && (
          <div className="max-w-[1600px] mx-auto">
             {/* Stats Row */}
             <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
               <StatCard 
                 title="Total Transactions" 
                 value={(liveStats.safe + liveStats.fraud).toLocaleString() || "5,000"} 
                 trend={stats?.summary?.total_transactions?.change?.split(' ')[0] || "+12.5%"} 
                 trendUp={(stats?.summary?.total_transactions?.change || "+").includes('+')}
                 icon={<Activity className="text-blue-400" size={18} />} 
                 sparklineColor="#3b82f6"
                 sparklineData={stats?.summary?.total_transactions?.sparkline}
               />
               <StatCard 
                 title="Fraud Detected" 
                 value={liveStats.fraud.toLocaleString() || "428"} 
                 trend={stats?.summary?.fraud_detected?.change?.split(' ')[0] || "+8.2%"} 
                 trendUp={(stats?.summary?.fraud_detected?.change || "+").includes('+')} 
                 icon={<ShieldAlert className="text-red-400" size={18} />} 
                 sparklineColor="#ef4444"
                 valueColor="text-red-400"
                 trendColor="text-red-400"
                 sparklineData={stats?.summary?.fraud_detected?.sparkline}
               />
               <StatCard 
                 title="Safe Payments" 
                 value={liveStats.safe.toLocaleString() || "4,572"} 
                 trend={stats?.summary?.safe_payments?.change?.split(' ')[0] || "+14.3%"} 
                 trendUp={(stats?.summary?.safe_payments?.change || "+").includes('+')}
                 icon={<ShieldCheck className="text-emerald-400" size={18} />} 
                 sparklineColor="#10b981"
                 valueColor="text-emerald-400"
                 sparklineData={stats?.summary?.safe_payments?.sparkline}
               />
               <StatCard 
                 title="Risk Alerts" 
                 value={liveStats.alerts.toLocaleString()} 
                 trend={stats?.summary?.risk_alerts?.change?.split(' ')[0] || "+5.7%"} 
                 trendUp={(stats?.summary?.risk_alerts?.change || "+").includes('+')}
                 icon={<AlertTriangle className="text-amber-400" size={18} />} 
                 sparklineColor="#f59e0b"
                 valueColor="text-amber-400"
                 trendColor="text-amber-400"
                 sparklineData={stats?.summary?.risk_alerts?.sparkline}
               />
               <StatCard 
                 title="Fraud Rate" 
                 value={`${((liveStats.fraud / (liveStats.safe + liveStats.fraud)) * 100).toFixed(2)}%`} 
                 trend={stats?.summary?.fraud_rate?.change?.split(' ')[0] || "-2.1%"} 
                 trendUp={(stats?.summary?.fraud_rate?.change || "-").includes('+')}
                 icon={<span className="text-fuchsia-400 font-bold text-lg leading-none">%</span>} 
                 sparklineColor="#d946ef"
                 valueColor="text-fuchsia-400"
                 sparklineData={stats.summary.fraud_rate?.sparkline}
               />
             </div>

             {/* Charts Row */}
             <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
               {/* Main Chart */}
               <div className="bg-[#11131c] p-5 rounded-2xl border border-slate-800/60 xl:col-span-2 shadow-lg">
                 <div className="flex justify-between items-center mb-6">
                   <h2 className="text-[13px] font-bold text-slate-200">Fraud vs Safe Trend ({chartFilter})</h2>
                   <select 
                      value={chartFilter}
                      onChange={(e) => setChartFilter(e.target.value)}
                      className="bg-[#151822] border border-slate-800 rounded-md text-[11px] py-1.5 px-3 text-slate-300 focus:outline-none focus:border-slate-700 hover:bg-[#1a1d27] transition-colors cursor-pointer appearance-none"
                    >
                      <option value="Last 30 Days">Last 30 Days</option>
                      <option value="Last 7 Days">Last 7 Days</option>
                      <option value="This Year">This Year</option>
                    </select>
                 </div>
                 <div className="h-64 sm:h-72">
                   <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                       <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                       <XAxis dataKey="date" stroke="#64748b" tick={{fontSize: 10}} tickLine={false} axisLine={false} dy={10} />
                       <YAxis stroke="#64748b" tick={{fontSize: 10}} tickLine={false} axisLine={false} dx={-10} />
                       <RechartsTooltip 
                         contentStyle={{ backgroundColor: '#11131c', border: '1px solid #1e293b', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}
                         itemStyle={{ color: '#f8fafc', fontSize: '12px' }}
                         labelStyle={{ color: '#94a3b8', fontSize: '12px', marginBottom: '4px' }}
                       />
                       <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                       <Line type="monotone" name="Safe Payments" dataKey="safe" stroke="#10b981" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
                       <Line type="monotone" name="Fraud Detected" dataKey="fraud" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
                     </LineChart>
                   </ResponsiveContainer>
                 </div>
               </div>

               {/* Pie Chart */}
               <div className="bg-[#11131c] p-5 rounded-2xl border border-slate-800/60 shadow-lg flex flex-col">
                 <h2 className="text-[13px] font-bold mb-2 text-slate-200">Transaction Distribution</h2>
                 <div className="flex-1 flex items-center justify-center relative h-56 min-h-[220px]">
                    <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
                       <span className="text-2xl font-bold text-white">{(liveStats.safe + liveStats.fraud).toLocaleString()}</span>
                       <span className="text-[11px] text-slate-400 mt-0.5">Total</span>
                    </div>
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={pieData}
                         cx="50%"
                         cy="50%"
                         innerRadius="70%"
                         outerRadius="90%"
                         paddingAngle={3}
                         dataKey="value"
                         stroke="none"
                         cornerRadius={4}
                       >
                         {pieData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                         ))}
                       </Pie>
                       <RechartsTooltip 
                          contentStyle={{ backgroundColor: '#11131c', border: '1px solid #1e293b', borderRadius: '8px' }}
                          itemStyle={{ fontSize: '12px' }}
                       />
                     </PieChart>
                   </ResponsiveContainer>
                 </div>
                  <div className="mt-2 space-y-3 px-2">
                    <div className="flex justify-between items-center text-[11px]">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                        <span className="text-slate-300 font-medium">Safe Payments</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400">{liveStats.safe.toLocaleString()} ({((liveStats.safe / (liveStats.safe + liveStats.fraud)) * 100).toFixed(1)}%)</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-[11px]">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                        <span className="text-slate-300 font-medium">Fraud Detected</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400">{liveStats.fraud.toLocaleString()} ({((liveStats.fraud / (liveStats.safe + liveStats.fraud)) * 100).toFixed(1)}%)</span>
                      </div>
                    </div>
                 </div>
               </div>
             </div>

             {/* Middle Row */}
             <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
               
               {/* Risk by Location */}
               <div className="bg-[#11131c] p-5 rounded-2xl border border-slate-800/60 shadow-lg flex flex-col">
                 <h2 className="text-[13px] font-bold mb-4 text-slate-200">High Risk Locations</h2>
                 <div className="flex-1 flex flex-col sm:flex-row gap-5">
                    {/* Interactive Map */}
                    <div className="w-full sm:w-[45%] bg-[#0a0c10] rounded-xl border border-slate-800/50 flex items-center justify-center p-3 relative overflow-hidden">
                       <InteractiveMap locations={stats.location_risks || []} />
                    </div>
                    {/* Location List */}
                    <div className="w-full sm:w-[55%] flex flex-col justify-center space-y-4">
                       {stats.location_risks?.map((loc, idx) => {
                          const maxVal = Math.max(...(stats.location_risks?.map(l => l.value) || [100]));
                          const color = loc.level === 'High' ? 'bg-red-500' : loc.level === 'Medium' ? 'bg-amber-500' : 'bg-slate-600';
                          return <LocationBar key={idx} name={loc.name} value={loc.value} total={maxVal > 100 ? maxVal : 100} level={loc.level} color={color} />;
                       })}
                    </div>
                 </div>
                 <button className="mt-5 w-full text-[11px] text-blue-400 font-medium hover:text-blue-300 py-2 border border-slate-800 rounded-lg transition-colors bg-[#151822] hover:bg-[#1a1d27]">
                   View All Locations
                 </button>
               </div>

               {/* Manual Prediction Form */}
               <div className="bg-[#09090b] p-5 rounded-2xl border border-indigo-500/40 shadow-[0_0_30px_rgba(79,70,229,0.1)] relative overflow-hidden group">
                 <div className="absolute -inset-x-20 -inset-y-20 bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-transparent rounded-full blur-3xl pointer-events-none opacity-60 animate-pulse-glow transition-opacity"></div>
                 <h2 className="text-[13px] font-bold mb-4 text-slate-200 relative z-10">Test AI Model</h2>
                 
                 <div className="flex flex-col sm:flex-row gap-5 h-[calc(100%-36px)]">
                   <form onSubmit={handlePredict} className="flex-1 flex flex-col relative z-10">
                       <div className="space-y-3.5 flex-1">
                          <div>
                            <label className="block text-[10px] font-medium text-slate-400 mb-1.5">Amount (₹)</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2 text-slate-500 text-xs">₹</span>
                                <input 
                                type="number" required value={amount} onChange={e => setAmount(e.target.value)}
                                className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2 pl-7 pr-3 text-[11px] text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors placeholder:text-slate-700"
                                placeholder="Enter amount"
                                />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[10px] font-medium text-slate-400 mb-1.5">Location</label>
                                <div className="relative">
                                  <select 
                                  value={location} onChange={e => setLocation(e.target.value)}
                                  className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2 pl-3 pr-8 text-[11px] text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors appearance-none cursor-pointer"
                                  >
                                    <option>Delhi</option>
                                    <option>Mumbai</option>
                                    <option>Russia</option>
                                    <option>Nigeria</option>
                                    <option>Unknown</option>
                                  </select>
                                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M1 1L5 5L9 1" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                  </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-medium text-slate-400 mb-1.5">Device</label>
                                <div className="relative">
                                  <select 
                                  value={device} onChange={e => setDevice(e.target.value)}
                                  className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2 pl-3 pr-8 text-[11px] text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors appearance-none cursor-pointer"
                                  >
                                    <option>Android</option>
                                    <option>iOS</option>
                                    <option>Windows</option>
                                    <option>Mac</option>
                                    <option>Unknown</option>
                                  </select>
                                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M1 1L5 5L9 1" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                  </div>
                                </div>
                            </div>
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-slate-400 mb-1.5">Failed Logins</label>
                            <input 
                                type="number" required min="0" value={failedLogins} onChange={e => setFailedLogins(e.target.value)}
                                className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2 px-3 text-[11px] text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors"
                            />
                          </div>
                       </div>
                       <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-lg text-[11px] transition-all shadow-[0_0_15px_rgba(37,99,235,0.2)] hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2 mt-4 active:scale-[0.98]">
                         <BrainCircuit size={14} /> Run AI Analysis
                       </button>
                   </form>
                   
                   {/* Prediction Result Area */}
                   <div className="sm:w-[45%] sm:border-l border-t sm:border-t-0 border-slate-800/60 pt-4 sm:pt-0 sm:pl-5 flex flex-col justify-center relative z-10 mt-2 sm:mt-0">
                       <p className="text-[10px] text-slate-400 mb-1 font-medium">Prediction Result</p>
                       <div className="flex items-center gap-3 mb-5">
                           <span className={`text-2xl font-bold tracking-tight ${alertMsg?.is_fraud ? 'text-red-500' : 'text-emerald-500'}`}>
                               {alertMsg ? (alertMsg.is_fraud ? 'FRAUD' : 'SAFE') : 'SAFE'}
                           </span>
                           {(!alertMsg || !alertMsg.is_fraud) ? (
                               <div className="bg-emerald-500/10 p-1.5 rounded-lg border border-emerald-500/20">
                                   <ShieldCheck className="text-emerald-500" size={18} />
                               </div>
                           ) : (
                               <div className="bg-red-500/10 p-1.5 rounded-lg border border-red-500/20">
                                   <ShieldAlert className="text-red-500" size={18} />
                               </div>
                           )}
                       </div>
                       
                       {alertMsg && (
                           <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300 mb-5">
                               <div className="flex justify-between items-center bg-[#151822] p-2 rounded border border-slate-800">
                                   <span className="text-[10px] text-slate-400">Risk Score</span>
                                   <span className={`text-[11px] font-bold ${alertMsg.is_fraud ? 'text-red-400' : 'text-emerald-400'}`}>
                                       {alertMsg.risk_score ? alertMsg.risk_score.toFixed(1) : '3.3'}/100
                                   </span>
                               </div>
                               <div className="flex justify-between items-center bg-[#151822] p-2 rounded border border-slate-800">
                                   <span className="text-[10px] text-slate-400">Risk Level</span>
                                   <span className={`text-[10px] font-medium px-2 py-0.5 rounded border ${alertMsg.is_fraud ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`}>
                                       {alertMsg.risk_level || 'Low'}
                                   </span>
                               </div>
                           </div>
                       )}
                       
                       <p className="text-[10px] text-slate-400 mb-1.5 font-medium">Confidence Score</p>
                       <p className="text-lg font-bold text-white mb-2">{confidenceScore}%</p>
                       <div className="w-full bg-[#0a0c10] h-1.5 rounded-full mb-6 overflow-hidden border border-slate-800">
                           <div className={`h-full rounded-full transition-all duration-1000 ${alertMsg?.is_fraud ? 'bg-gradient-to-r from-red-600 to-red-400' : 'bg-gradient-to-r from-emerald-600 to-emerald-400'}`} style={{ width: `${confidenceScore}%` }}></div>
                       </div>

                       <div className="flex gap-4 text-[9px] pt-4 border-t border-slate-800/60">
                           <div>
                               <p className="text-slate-500 mb-0.5">Model Version</p>
                               <p className="text-slate-300 font-medium">v2.4.1</p>
                           </div>
                           <div>
                               <p className="text-slate-500 mb-0.5">Last Trained</p>
                               <p className="text-slate-300 font-medium">2 hours ago</p>
                           </div>
                       </div>
                   </div>
                 </div>
               </div>

               {/* Recent Transactions */}
               <div className="bg-[#11131c] p-5 rounded-2xl border border-slate-800/60 shadow-lg flex flex-col">
                 <div className="flex justify-between items-center mb-4">
                   <h2 className="text-[13px] font-bold text-slate-200">Live Transactions {searchQuery && `(${filteredTx.length})`}</h2>
                   <button 
                     onClick={() => setShowAllTx(!showAllTx)}
                     className="text-[10px] text-slate-400 hover:text-white bg-[#151822] hover:bg-[#1a1d27] px-2.5 py-1 rounded-md border border-slate-800 transition-colors font-medium"
                   >
                     {showAllTx ? "Show Less" : "View All"}
                   </button>
                 </div>
                 <div className="overflow-y-auto flex-1 pr-1 space-y-1.5 custom-scrollbar">
                   {displayedTx.length === 0 ? (
                     <div className="text-center text-slate-500 py-8 text-xs">No transactions match your search.</div>
                   ) : displayedTx.map((tx, idx) => (
                     <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-800/40 last:border-0 hover:bg-[#151822] px-2 rounded-lg transition-colors group">
                       <div className="flex items-center gap-3 w-1/2">
                         <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${tx.is_fraud ? 'bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]' : 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]'}`}></div>
                         <p className="text-[11px] font-medium text-slate-300 shrink-0">{tx.id || `TXN${81196+idx}`}</p>
                         <div className="hidden sm:flex items-center gap-3 overflow-hidden ml-1 opacity-70 group-hover:opacity-100 transition-opacity">
                            <div className="flex items-center text-[10px] text-slate-400 truncate">
                               <MapPin className="w-3 h-3 mr-1 shrink-0 text-slate-500"/> <span className="truncate">{tx.location}</span>
                            </div>
                            <div className="flex items-center text-[10px] text-slate-400 truncate">
                               <Smartphone className="w-3 h-3 mr-1 shrink-0 text-slate-500"/> <span className="truncate">{tx.device}</span>
                            </div>
                         </div>
                       </div>
                       <div className="flex items-center gap-4 justify-end w-[35%]">
                         <p className="text-[11px] font-semibold text-slate-200 font-mono">₹{tx.amount}</p>
                         <span className={`text-[9px] font-bold px-2 py-0.5 rounded w-12 text-center shrink-0 ${tx.is_fraud ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                           {tx.is_fraud ? 'FRAUD' : 'SAFE'}
                         </span>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>

             {/* AI Insights Bottom Row */}
             <div>
               <h2 className="text-[13px] font-bold mb-3 text-slate-200">AI Insights</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
                  {stats.insights?.map((insight, idx) => {
                     const iconMap = {
                        'trending-up': <TrendingUp className="text-red-400" size={16} />,
                        'globe': <Globe className="text-amber-400" size={16} />,
                        'smartphone': <Smartphone className="text-blue-400" size={16} />,
                        'cpu': <BrainCircuit className="text-emerald-400" size={16} />,
                        'target': <Target className="text-purple-400" size={16} />
                     };
                     const bgMap = {
                        'trending-up': "bg-red-500/10",
                        'globe': "bg-amber-500/10",
                        'smartphone': "bg-blue-500/10",
                        'cpu': "bg-emerald-500/10",
                        'target': "bg-purple-500/10"
                     };
                     const tabMap = {
                        'trending-up': 'Alerts',
                        'globe': 'Locations',
                        'smartphone': 'Transactions',
                        'cpu': 'Models',
                        'target': 'Reports'
                     };
                     return (
                        <InsightCard 
                          key={idx}
                          icon={iconMap[insight.icon] || <BrainCircuit size={16} />} 
                          title={insight.title} 
                          desc={insight.desc} 
                          iconBg={bgMap[insight.icon] || "bg-slate-500/10"} 
                          onClick={() => setActiveTab(tabMap[insight.icon] || 'Overview')}
                        />
                     );
                  })}
               </div>
             </div>

          </div>
          )}
           {activeTab === 'Transactions' && <TransactionsTab recentTx={recentTx} searchQuery={searchQuery} setSelectedTx={setSelectedTx} />}
           {activeTab === 'Alerts' && <AlertsTab recentTx={recentTx} stats={stats} searchQuery={searchQuery} setSelectedTx={setSelectedTx} />}
           {activeTab === 'AI Analysis' && <AIAnalysisTab stats={stats} handlePredict={handlePredict} amount={amount} setAmount={setAmount} location={location} setLocation={setLocation} device={device} setDevice={setDevice} failedLogins={failedLogins} setFailedLogins={setFailedLogins} alertMsg={alertMsg} confidenceScore={confidenceScore} />}
           {activeTab === 'Locations' && <LocationsTab stats={stats} searchQuery={searchQuery} />}
           {activeTab === 'Reports' && <ReportsTab stats={stats} />}
           {activeTab === 'Models' && <ModelsTab />}
           {activeTab === 'Settings' && <SettingsTab language={language} setLanguage={setLanguage} />}
         </div>
      </main>

      {/* Transaction Details Modal */}
      {selectedTx && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#11131c] border border-slate-700/80 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-[#151822]/50">
              <h3 className="font-bold text-slate-200 flex items-center gap-2">
                <FileText size={18} className="text-blue-500" /> Transaction Details
              </h3>
              <button onClick={() => setSelectedTx(null)} className="text-slate-400 hover:text-white transition-colors">
                 <ShieldAlert size={18} className="rotate-45" /> {/* Close icon visual hack */}
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Amount</p>
                  <p className="text-3xl font-bold text-white">₹{selectedTx.amount.toLocaleString()}</p>
                </div>
                <div className={`px-3 py-1.5 rounded border ${selectedTx.is_fraud ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'} font-medium text-sm flex items-center gap-2`}>
                   {selectedTx.is_fraud ? <ShieldAlert size={16} /> : <ShieldCheck size={16} />}
                   {selectedTx.is_fraud ? 'High Risk' : 'Safe'}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#151822] p-3 rounded-lg border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">User Risk Score</p>
                  <p className="text-lg font-bold text-slate-200">{selectedTx.is_fraud ? '92' : '14'}<span className="text-xs font-normal text-slate-500">/100</span></p>
                </div>
                <div className="bg-[#151822] p-3 rounded-lg border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">AI Prediction</p>
                  <p className="text-sm font-semibold text-slate-300">{selectedTx.is_fraud ? 'Blocked - Fraud' : 'Approved'}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-slate-800/60">
                  <span className="text-xs text-slate-400 flex items-center gap-2"><Globe size={14} /> Location</span>
                  <span className="text-sm font-medium text-slate-200">{selectedTx.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/60">
                  <span className="text-xs text-slate-400 flex items-center gap-2"><Smartphone size={14} /> Device</span>
                  <span className="text-sm font-medium text-slate-200">{selectedTx.device}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/60">
                  <span className="text-xs text-slate-400 flex items-center gap-2"><Activity size={14} /> IP Address</span>
                  <span className="text-sm font-medium text-slate-200 font-mono text-xs">192.168.{Math.floor(Math.random() * 255)}.{Math.floor(Math.random() * 255)}</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-slate-800 bg-[#151822]/30 flex justify-end gap-3">
              <button onClick={() => setSelectedTx(null)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">Close</button>
              {selectedTx.is_fraud && <button className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white transition-colors shadow-lg shadow-red-600/20">Freeze Account</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <div onClick={onClick} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-300 ${active ? 'bg-blue-600 text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)]' : 'text-slate-400 hover:text-slate-200 hover:bg-[#151822]'}`}>
      <div className={active ? 'text-white' : 'text-slate-500'}>
         {icon}
      </div>
      <span className="text-[13px] font-medium">{label}</span>
    </div>
  );
}

function StatCard({ title, value, trend, trendUp, icon, sparklineColor, valueColor = "text-white", trendColor = "text-emerald-400", sparklineData = [] }) {
  let points = trendUp ? "0,16 10,12 20,15 30,8 40,10 50,2" : "0,4 10,6 20,4 30,12 40,10 50,16";
  if (sparklineData && sparklineData.length > 0) {
      const max = Math.max(...sparklineData);
      const min = Math.min(...sparklineData);
      const range = (max - min) || 1;
      const stepX = 50 / (sparklineData.length - 1);
      points = sparklineData.map((val, i) => {
          const x = i * stepX;
          const y = 16 - ((val - min) / range) * 14;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
  }
  
  return (
    <div className="bg-[#11131c] p-4.5 rounded-2xl border border-slate-800/60 shadow-lg relative overflow-hidden group hover:border-slate-700/80 transition-colors">
      <div className="flex justify-between items-start mb-3">
        <p className="text-[11px] text-slate-400 font-medium">{title}</p>
        <div className="bg-[#151822] p-1.5 rounded-lg border border-slate-800/80 text-slate-400 group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      <h3 className={`text-2xl font-bold ${valueColor} mb-2 tracking-tight`}>{value}</h3>
      <div className="flex items-center justify-between">
        <p className={`text-[10px] ${trendUp ? trendColor : 'text-emerald-400'}`}>
          <span className="font-bold">{trend}</span> <span className="text-slate-500 ml-0.5">vs last 30 days</span>
        </p>
        <svg width="50" height="18" className="opacity-70 group-hover:opacity-100 transition-opacity">
          <polyline points={points} fill="none" stroke={sparklineColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function LocationBar({ name, value, total, level, color }) {
   const width = `${(value / total) * 100}%`;
   return (
      <div className="group">
         <div className="flex justify-between text-[10px] mb-1.5">
            <span className="text-slate-300 font-medium">{name}</span>
            <span className="text-slate-500"><span className={`font-bold ${color.replace('bg-', 'text-')}`}>{value}</span> ({level})</span>
         </div>
         <div className="w-full bg-[#151822] h-1.5 rounded-full overflow-hidden border border-slate-800/50">
            <div className={`h-full ${color} relative`} style={{ width }}>
               <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite] -translate-x-full"></div>
            </div>
         </div>
      </div>
   )
}

function InsightCard({ icon, title, desc, iconBg, onClick }) {
  return (
    <div onClick={onClick} className="bg-[#11131c] p-3.5 rounded-xl border border-slate-800/60 flex items-center gap-3.5 hover:bg-[#13151f] transition-colors cursor-pointer group">
       <div className={`${iconBg} p-2 rounded-lg group-hover:scale-110 transition-transform`}>
          {icon}
       </div>
       <div>
          <h4 className="text-[11px] font-bold text-slate-200 mb-0.5">{title}</h4>
          <p className="text-[10px] text-slate-400 leading-snug">{desc}</p>
       </div>
    </div>
  )
}

// Mock data to match the UI screenshot
const mockStats = {
  summary: {
    total_transactions: { value: 5000, change: "+12.5% vs last 30 days" },
    fraud_detected: { value: 428, change: "+8.2% vs last 30 days" },
    safe_payments: { value: 4572, change: "+14.3% vs last 30 days" },
    risk_alerts: { value: 513, change: "+5.7% vs last 30 days" },
    fraud_rate: { value: "8.56%", change: "-2.1% vs last 30 days" }
  },
  location_risks: [
    {"name": "Russia", "value": 78, "level": "High"},
    {"name": "Nigeria", "value": 65, "level": "High"},
    {"name": "Unknown", "value": 53, "level": "Medium"},
    {"name": "Delhi", "value": 22, "level": "Medium"},
    {"name": "Mumbai", "value": 12, "level": "Low"}
  ],
  insights: [
    {"title": "Fraud Spike", "desc": "Fraud cases increased 8.2% in last 7 days", "icon": "trending-up"},
    {"title": "Top Risk Location", "desc": "Russia has highest fraud incidents", "icon": "globe"},
    {"title": "Most At Risk Device", "desc": "Android devices show higher fraud rate", "icon": "smartphone"},
    {"title": "Best Performing Model", "desc": "AI Model v2.4.1 accuracy is 96.7%", "icon": "cpu"},
    {"title": "Recommended Action", "desc": "Monitor high risk locations and unknown devices", "icon": "target"}
  ],
  trends: [
    { date: 'May 07', safe: 210, fraud: 15 },
    { date: 'May 10', safe: 320, fraud: 8 },
    { date: 'May 13', safe: 180, fraud: 12 },
    { date: 'May 16', safe: 350, fraud: 25 },
    { date: 'May 19', safe: 220, fraud: 10 },
    { date: 'May 22', safe: 280, fraud: 18 },
    { date: 'May 25', safe: 150, fraud: 5 },
    { date: 'May 28', safe: 300, fraud: 20 },
    { date: 'May 31', safe: 170, fraud: 8 },
    { date: 'Jun 05', safe: 360, fraud: 15 }
  ]
};

const mockTx = [
  { id: 'TXN10387', location: 'Mumbai', device: 'Mac', amount: '4,547.97', is_fraud: false },
  { id: 'TXN81196', location: 'Bangalore', device: 'Windows', amount: '8,457.18', is_fraud: false },
  { id: 'TXN84903', location: 'Russia', device: 'Android', amount: '1,986.32', is_fraud: true },
  { id: 'TXN54050', location: 'Unknown', device: 'Windows', amount: '635.65', is_fraud: false },
  { id: 'TXN37670', location: 'Unknown', device: 'Android', amount: '11,384.46', is_fraud: false },
  { id: 'TXN64430', location: 'Delhi', device: 'iOS', amount: '354.48', is_fraud: false }
];

export default App;
