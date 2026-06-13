import React, { useState } from 'react';
import { 
  ShieldAlert, ShieldCheck, Activity, AlertTriangle, MapPin, Smartphone, 
  Map, FileText, Cpu, LayoutDashboard, TrendingUp, RefreshCw, Globe, BrainCircuit, Target,
  Download, Filter, Sliders, CheckCircle, XCircle, ChevronRight, Lock
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function TransactionsTab({ recentTx, searchQuery, setSelectedTx }) {
    const filtered = recentTx.filter(tx => 
        (tx.id || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
        (tx.location || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
        (tx.device || '').toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-[1600px] mx-auto animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-[#11131c] p-6 rounded-2xl border border-slate-800/60 shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-slate-200">All Transactions</h2>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 bg-[#151822] border border-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-[#1a1d27] transition-colors">
                            <Filter size={16} /> Filter
                        </button>
                        <button className="flex items-center gap-2 bg-[#151822] border border-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-[#1a1d27] transition-colors">
                            <Download size={16} /> Export
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-800/60 text-slate-400 text-xs uppercase tracking-wider">
                                <th className="p-4 font-medium">Transaction ID</th>
                                <th className="p-4 font-medium">Date & Time</th>
                                <th className="p-4 font-medium">Amount</th>
                                <th className="p-4 font-medium">Location</th>
                                <th className="p-4 font-medium">Device</th>
                                <th className="p-4 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {filtered.length === 0 ? (
                                <tr><td colSpan="6" className="p-8 text-center text-slate-500">No transactions found</td></tr>
                            ) : filtered.map(tx => (
                                <tr key={tx.id} className="border-b border-slate-800/40 hover:bg-[#1a1d27] transition-colors cursor-pointer" onClick={() => setSelectedTx && setSelectedTx(tx)}>
                                    <td className="p-4 font-medium text-slate-300">{tx.id}</td>
                                    <td className="p-4 text-slate-400">{tx.timestamp || 'Just now'}</td>
                                    <td className="p-4 font-mono text-slate-200">₹{tx.amount}</td>
                                    <td className="p-4 text-slate-400 flex items-center gap-2"><MapPin size={14}/> {tx.location}</td>
                                    <td className="p-4 text-slate-400"><span className="flex items-center gap-2"><Smartphone size={14}/> {tx.device}</span></td>
                                    <td className="p-4">
                                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${tx.is_fraud ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                                            {tx.is_fraud ? 'FRAUD' : 'SAFE'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function AlertsTab({ recentTx, stats, searchQuery, setSelectedTx }) {
    let alertsFiltered = recentTx.filter(tx => tx.is_fraud && (
        (tx.id || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
        (tx.location || '').toLowerCase().includes(searchQuery.toLowerCase())
    ));

    return (
        <div className="max-w-[1600px] mx-auto animate-in fade-in zoom-in-95 duration-300">
            <h2 className="text-lg font-bold text-slate-200 mb-6">Security Alerts</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {stats.insights.filter(i => i.title.includes('Risk') || i.title.includes('Spike')).map((insight, idx) => (
                    <div key={idx} className="bg-red-500/10 border border-red-500/20 p-5 rounded-2xl flex gap-4 items-start">
                        <div className="bg-red-500/20 p-2.5 rounded-xl shrink-0"><AlertTriangle className="text-red-400" size={24} /></div>
                        <div>
                            <h3 className="text-red-400 font-bold text-sm mb-1">{insight.title}</h3>
                            <p className="text-slate-300 text-xs">{insight.desc}</p>
                            <button className="mt-3 text-xs bg-red-500/20 hover:bg-red-500/30 text-red-300 px-3 py-1.5 rounded-lg transition-colors">Review Policy</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-[#11131c] p-6 rounded-2xl border border-slate-800/60 shadow-lg">
                <h3 className="text-sm font-bold text-slate-200 mb-4">Recent Blocked / High-Risk Transactions</h3>
                <div className="space-y-3">
                    {alertsFiltered.length === 0 ? <p className="text-slate-500 text-sm">No fraud alerts matching criteria.</p> : alertsFiltered.map(tx => (
                        <div key={tx.id} className="bg-[#151822] p-4 rounded-xl border border-slate-800 hover:border-red-500/30 transition-all group flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer" onClick={() => setSelectedTx && setSelectedTx(tx)}>
                            <div className="flex gap-4 items-center">
                                <div className="bg-red-500/10 p-2 rounded-lg border border-red-500/20">
                                    <ShieldAlert className="text-red-500" size={20} />
                                </div>
                                <div>
                                    <p className="text-slate-200 text-sm font-bold">{tx.id} <span className="text-slate-500 text-xs font-normal ml-2">{tx.timestamp}</span></p>
                                    <p className="text-slate-400 text-xs mt-1">Suspicious login from {tx.location} on {tx.device}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <p className="text-red-400 font-bold font-mono">₹{tx.amount}</p>
                                <button className="text-xs bg-[#0a0c10] border border-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg">View Details</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function AIAnalysisTab({ stats, handlePredict, amount, setAmount, location, setLocation, device, setDevice, failedLogins, setFailedLogins, alertMsg, confidenceScore }) {
    const featureImportance = [
        { name: 'Amount', value: 85 },
        { name: 'Location Risk', value: 65 },
        { name: 'Failed Logins', value: 45 },
        { name: 'Device Type', value: 30 }
    ];

    return (
        <div className="max-w-[1600px] mx-auto animate-in fade-in zoom-in-95 duration-300">
            <h2 className="text-lg font-bold text-slate-200 mb-6">AI Model Analysis</h2>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
                <div className="bg-[#11131c] p-6 rounded-2xl border border-slate-800/60 shadow-lg xl:col-span-2">
                    <h3 className="text-sm font-bold text-slate-200 mb-6">Feature Importance</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={featureImportance} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                                <XAxis type="number" stroke="#64748b" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                                <YAxis dataKey="name" type="category" stroke="#94a3b8" tick={{fontSize: 11}} tickLine={false} axisLine={false} width={100} />
                                <RechartsTooltip contentStyle={{ backgroundColor: '#11131c', border: '1px solid #1e293b', borderRadius: '8px' }} />
                                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                                    {featureImportance.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 ? '#8b5cf6' : '#3b82f6'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-[#11131c] p-6 rounded-2xl border border-slate-800/60 shadow-lg flex flex-col justify-center">
                    <div className="text-center mb-8">
                        <BrainCircuit className="w-16 h-16 mx-auto text-purple-500 mb-4 opacity-80" />
                        <h3 className="text-2xl font-bold text-white mb-2">Model v2.4.1</h3>
                        <p className="text-emerald-400 text-sm font-medium px-3 py-1 bg-emerald-500/10 inline-block rounded-full border border-emerald-500/20">96.7% Accuracy</p>
                    </div>
                    
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between border-b border-slate-800/60 pb-2">
                            <span className="text-slate-400">Precision (Fraud)</span>
                            <span className="text-slate-200 font-bold">92.4%</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-800/60 pb-2">
                            <span className="text-slate-400">Recall (Fraud)</span>
                            <span className="text-slate-200 font-bold">89.1%</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-800/60 pb-2">
                            <span className="text-slate-400">F1 Score</span>
                            <span className="text-slate-200 font-bold">0.90</span>
                        </div>
                        <div className="flex justify-between pb-2">
                            <span className="text-slate-400">Inference Time</span>
                            <span className="text-slate-200 font-bold">45ms</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Manual Prediction Form copied from App.jsx */}
            <div className="bg-[#09090b] p-6 rounded-2xl border border-indigo-500/40 shadow-[0_0_30px_rgba(79,70,229,0.1)] relative overflow-hidden group">
              <div className="absolute -inset-x-20 -inset-y-20 bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-transparent rounded-full blur-3xl pointer-events-none opacity-60 animate-pulse-glow transition-opacity"></div>
              <h2 className="text-sm font-bold mb-6 text-slate-200 relative z-10">Test AI Model Live</h2>
              
              <div className="flex flex-col sm:flex-row gap-8">
                <form onSubmit={handlePredict} className="flex-1 flex flex-col relative z-10">
                    <div className="space-y-4 flex-1">
                       <div>
                         <label className="block text-xs font-medium text-slate-400 mb-1.5">Amount (₹)</label>
                         <div className="relative">
                             <span className="absolute left-3 top-2.5 text-slate-500 text-sm">₹</span>
                             <input 
                             type="number" required value={amount} onChange={e => setAmount(e.target.value)}
                             className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2.5 pl-8 pr-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors placeholder:text-slate-700"
                             placeholder="Enter amount"
                             />
                         </div>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                         <div>
                             <label className="block text-xs font-medium text-slate-400 mb-1.5">Location</label>
                             <div className="relative">
                               <select 
                               value={location} onChange={e => setLocation(e.target.value)}
                               className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2.5 pl-3 pr-8 text-sm text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors appearance-none cursor-pointer"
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
                             <label className="block text-xs font-medium text-slate-400 mb-1.5">Device</label>
                             <div className="relative">
                               <select 
                               value={device} onChange={e => setDevice(e.target.value)}
                               className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2.5 pl-3 pr-8 text-sm text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors appearance-none cursor-pointer"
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
                         <label className="block text-xs font-medium text-slate-400 mb-1.5">Failed Logins</label>
                         <input 
                             type="number" required min="0" value={failedLogins} onChange={e => setFailedLogins(e.target.value)}
                             className="w-full bg-[#0a0c10] border border-slate-800 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 hover:border-slate-700 transition-colors"
                         />
                       </div>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg text-sm transition-all shadow-[0_0_15px_rgba(37,99,235,0.2)] hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2 mt-6 active:scale-[0.98]">
                      <BrainCircuit size={16} /> Run Inference Engine
                    </button>
                </form>
                
                <div className="sm:w-[45%] sm:border-l border-t sm:border-t-0 border-slate-800/60 pt-6 sm:pt-0 sm:pl-8 flex flex-col justify-center relative z-10">
                    <p className="text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">Prediction Result</p>
                    <div className="flex items-center gap-4 mb-6">
                        <span className={`text-4xl font-bold tracking-tight ${alertMsg?.is_fraud ? 'text-red-500' : 'text-emerald-500'}`}>
                            {alertMsg ? (alertMsg.is_fraud ? 'FRAUD' : 'SAFE') : 'SAFE'}
                        </span>
                        {(!alertMsg || !alertMsg.is_fraud) ? (
                            <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20">
                                <ShieldCheck className="text-emerald-500" size={28} />
                            </div>
                        ) : (
                            <div className="bg-red-500/10 p-2 rounded-xl border border-red-500/20">
                                <ShieldAlert className="text-red-500" size={28} />
                            </div>
                        )}
                    </div>
                    
                    <p className="text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">Confidence Score</p>
                    <p className="text-2xl font-bold text-white mb-3">{confidenceScore}%</p>
                    <div className="w-full bg-[#0a0c10] h-2 rounded-full mb-8 overflow-hidden border border-slate-800">
                        <div className={`h-full rounded-full transition-all duration-1000 ${alertMsg?.is_fraud ? 'bg-gradient-to-r from-red-600 to-red-400' : 'bg-gradient-to-r from-emerald-600 to-emerald-400'}`} style={{ width: `${confidenceScore}%` }}></div>
                    </div>

                    <div className="flex gap-6 text-xs pt-6 border-t border-slate-800/60">
                        <div>
                            <p className="text-slate-500 mb-1">Model Version</p>
                            <p className="text-slate-300 font-medium">v2.4.1</p>
                        </div>
                        <div>
                            <p className="text-slate-500 mb-1">Last Trained</p>
                            <p className="text-slate-300 font-medium">2 hours ago</p>
                        </div>
                    </div>
                </div>
              </div>
            </div>
        </div>
    );
}

export function LocationsTab({ stats, searchQuery }) {
    const locs = (stats.location_risks || []).filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return (
        <div className="max-w-[1600px] mx-auto animate-in fade-in zoom-in-95 duration-300">
            <h2 className="text-lg font-bold text-slate-200 mb-6">Global Risk Distribution</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#11131c] p-6 rounded-2xl border border-slate-800/60 shadow-lg">
                    <h3 className="text-sm font-bold text-slate-200 mb-6">Risk by Region</h3>
                    <div className="space-y-5">
                        {locs.map((loc, idx) => {
                            const maxVal = Math.max(...(locs.map(l => l.value) || [100]));
                            const width = `${(loc.value / (maxVal || 1)) * 100}%`;
                            const color = loc.level === 'High' ? 'bg-red-500' : loc.level === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500';
                            return (
                                <div key={idx} className="group">
                                    <div className="flex justify-between text-xs mb-2">
                                        <span className="text-slate-300 font-medium flex items-center gap-2"><MapPin size={12}/> {loc.name}</span>
                                        <span className="text-slate-400"><span className={`font-bold ${color.replace('bg-', 'text-')}`}>{loc.value} cases</span> ({loc.level})</span>
                                    </div>
                                    <div className="w-full bg-[#151822] h-2.5 rounded-full overflow-hidden border border-slate-800/50">
                                        <div className={`h-full ${color} relative rounded-full`} style={{ width }}></div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="bg-[#0a0c10] rounded-2xl border border-slate-800/60 relative overflow-hidden flex flex-col justify-center min-h-[400px] p-6">
                    <InteractiveMap locations={stats.location_risks || []} />
                </div>
            </div>
        </div>
    );
}

export function InteractiveMap({ locations }) {
    const mapCoordinates = {
        "Russia": { top: 25, left: 68 },
        "Nigeria": { top: 55, left: 51 },
        "Delhi": { top: 43, left: 70 },
        "Mumbai": { top: 48, left: 69 },
        "Bangalore": { top: 53, left: 70 },
        "Kolkata": { top: 45, left: 73 },
        "Chennai": { top: 54, left: 71 },
        "Pune": { top: 49, left: 69 },
        "Hyderabad": { top: 50, left: 70 },
        "Unknown": null // Don't plot unknown on map
    };

    return (
        <div className="w-full relative aspect-[2/1] bg-transparent rounded-xl overflow-visible">
            {/* World Map Background */}
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg" 
                alt="World Map" 
                className="w-full h-full object-fill opacity-20 grayscale invert" 
            />
            
            {/* Dynamic Plot Points */}
            {locations.map((loc, idx) => {
                const coords = mapCoordinates[loc.name];
                if (!coords) return null;
                
                const isHigh = loc.level === 'High';
                const isMedium = loc.level === 'Medium';
                
                const colorClass = isHigh ? 'bg-red-500' : isMedium ? 'bg-amber-500' : 'bg-emerald-500';
                const shadowClass = isHigh ? 'shadow-[0_0_15px_rgba(239,68,68,0.8)]' : isMedium ? 'shadow-[0_0_10px_rgba(245,158,11,0.8)]' : 'shadow-[0_0_10px_rgba(16,185,129,0.8)]';
                const textClass = isHigh ? 'text-red-400' : isMedium ? 'text-amber-400' : 'text-emerald-400';
                
                // Calculate dynamic size based on case volume
                const baseSize = Math.max(8, Math.min(24, loc.value / 2));
                
                return (
                    <div 
                        key={idx}
                        className="absolute group cursor-crosshair z-20"
                        style={{ top: `${coords.top}%`, left: `${coords.left}%`, transform: 'translate(-50%, -50%)' }}
                    >
                        <div className="relative flex items-center justify-center">
                            {/* Ping Animation */}
                            <div 
                                className={`absolute rounded-full ${colorClass} opacity-60 blur-sm animate-ping`} 
                                style={{ width: `${baseSize * 4}px`, height: `${baseSize * 4}px` }}
                            ></div>
                            {/* Core Dot (Heatmap style) */}
                            <div 
                                className={`rounded-full ${colorClass} ${shadowClass} blur-[2px] relative z-10 transition-transform duration-300 group-hover:scale-150`} 
                                style={{ width: `${baseSize * 1.5}px`, height: `${baseSize * 1.5}px` }}
                            ></div>
                        </div>
                        
                        {/* Premium Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max bg-[#0a0c10]/95 backdrop-blur-md border border-slate-700/80 text-white text-xs py-2 px-3.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 shadow-2xl translate-y-2 group-hover:translate-y-0">
                            <div className="flex items-center gap-2 mb-1">
                                <MapPin size={12} className={textClass} />
                                <span className="font-bold text-sm">{loc.name}</span>
                            </div>
                            <div className="flex justify-between gap-4 text-slate-300">
                                <span>Risk Level: <span className={`font-semibold ${textClass}`}>{loc.level}</span></span>
                                <span className="font-mono bg-[#151822] px-1.5 py-0.5 rounded">{loc.value} cases</span>
                            </div>
                            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0a0c10]/95 border-b border-r border-slate-700/80 rotate-45"></div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export function ReportsTab({ stats }) {
    const [isGenerating, setIsGenerating] = useState(null);

    const generatePDF = (title) => {
        setIsGenerating(title);
        
        setTimeout(() => {
            try {
                const doc = new jsPDF();
                
                // PDF Header
                doc.setFontSize(22);
                doc.setTextColor(37, 99, 235);
                doc.text(title, 14, 20);
                
                doc.setFontSize(10);
                doc.setTextColor(100, 116, 139);
                doc.text(`Report Generated: ${new Date().toLocaleString()}`, 14, 28);
                
                // Stats Summary Table
                if (stats && stats.summary) {
                    doc.setFontSize(14);
                    doc.setTextColor(15, 23, 42);
                    doc.text("Executive Summary", 14, 40);
                    
                    const summaryData = [
                        ["Total Transactions", stats.summary.total_transactions?.value?.toString() || "0"],
                        ["Fraud Detected", stats.summary.fraud_detected?.value?.toString() || "0"],
                        ["Safe Payments", stats.summary.safe_payments?.value?.toString() || "0"],
                        ["Risk Alerts", stats.summary.risk_alerts?.value?.toString() || "0"],
                        ["Fraud Rate", stats.summary.fraud_rate?.value || "0%"]
                    ];
                    
                    doc.autoTable({
                        startY: 45,
                        head: [['Metric', 'Value']],
                        body: summaryData,
                        theme: 'striped',
                        headStyles: { fillColor: [37, 99, 235] }
                    });
                }
                
                // High Risk Locations Table
                if (stats && stats.location_risks && stats.location_risks.length > 0) {
                    const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY : 40;
                    
                    doc.setFontSize(14);
                    doc.setTextColor(15, 23, 42);
                    doc.text("Global Risk Hotspots", 14, finalY + 15);
                    
                    const locData = stats.location_risks.map(loc => [loc.name, loc.value.toString(), loc.level]);
                    
                    doc.autoTable({
                        startY: finalY + 20,
                        head: [['Location', 'Cases Blocked', 'Risk Level']],
                        body: locData,
                        theme: 'grid',
                        headStyles: { fillColor: [239, 68, 68] },
                        styles: { halign: 'left' }
                    });
                }

                // Footer
                const pageCount = doc.internal.getNumberOfPages();
                for (let i = 1; i <= pageCount; i++) {
                    doc.setPage(i);
                    doc.setFontSize(8);
                    doc.setTextColor(148, 163, 184);
                    doc.text("AI Fraud Detection System - Confidential", 14, doc.internal.pageSize.height - 10);
                }
                
                // Save document
                const filename = `${title.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().split('T')[0]}.pdf`;
                doc.save(filename);
            } catch (err) {
                console.error("Failed to generate PDF", err);
                alert("Failed to generate PDF. Check console for errors.");
            } finally {
                setIsGenerating(null);
            }
        }, 800);
    };

    return (
        <div className="max-w-[1600px] mx-auto animate-in fade-in zoom-in-95 duration-300">
            <h2 className="text-lg font-bold text-slate-200 mb-6">Generated Reports</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {['Daily Threat Summary', 'Weekly Executive Report', 'Monthly Compliance Export'].map((title, idx) => (
                    <div key={idx} className="bg-[#09090b] p-6 rounded-2xl border border-slate-800/60 shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:border-blue-500/30 transition-all duration-300 group hover:-translate-y-1">
                        <FileText className="text-blue-500 mb-4 opacity-80 group-hover:scale-110 transition-transform" size={32} />
                        <h3 className="text-sm font-bold text-slate-200 mb-2">{title}</h3>
                        <p className="text-xs text-slate-400 mb-6">Automatically generated document detailing fraud statistics, geographic hotspots, and overall threat metrics.</p>
                        
                        <div className="flex flex-col gap-2">
                            <button 
                                onClick={() => generatePDF(title)}
                                disabled={isGenerating !== null}
                                className={`w-full ${isGenerating === title ? 'bg-blue-600 border-blue-500 text-white' : 'bg-[#151822] border-slate-800 text-slate-300 hover:bg-blue-600 hover:border-blue-500 hover:text-white'} border py-2.5 rounded-lg text-xs font-medium transition-colors flex justify-center items-center gap-2`}
                            >
                                {isGenerating === title ? (
                                    <><RefreshCw size={14} className="animate-spin" /> Generating PDF...</>
                                ) : (
                                    <><Download size={14} /> Download PDF</>
                                )}
                            </button>
                            <div className="flex gap-2">
                                <button className="flex-1 bg-[#11131c] border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white py-2 rounded-lg text-[11px] font-medium transition-colors flex justify-center items-center gap-1.5">
                                    <FileText size={12} /> Excel
                                </button>
                                <button className="flex-1 bg-[#11131c] border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white py-2 rounded-lg text-[11px] font-medium transition-colors flex justify-center items-center gap-1.5">
                                    <FileText size={12} /> CSV
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ModelsTab() {
    const [models, setModels] = useState([
        { id: 1, version: 'v2.4.1', type: 'Random Forest', accuracy: '96.7%', status: 'Production', date: 'June 10, 2026' },
        { id: 2, version: 'v2.4.0', type: 'Random Forest', accuracy: '95.2%', status: 'Archived', date: 'May 15, 2026' },
        { id: 3, version: 'v3.0.0-beta', type: 'XGBoost', accuracy: '98.1%', status: 'Testing', date: 'Pending' }
    ]);
    const [isDeploying, setIsDeploying] = useState(false);

    const handlePromote = (id) => {
        setModels(prev => prev.map(m => {
            if (m.id === id) return { ...m, status: 'Production', date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) };
            if (m.status === 'Production') return { ...m, status: 'Archived' };
            return m;
        }));
    };

    const handleRollback = (id) => {
        setModels(prev => prev.map(m => {
            if (m.id === id) return { ...m, status: 'Production' };
            if (m.status === 'Production') return { ...m, status: 'Archived' };
            return m;
        }));
    };

    const handleDeploy = () => {
        setIsDeploying(true);
        setTimeout(() => {
            setModels(prev => [
                { 
                    id: Date.now(), 
                    version: `v${Math.floor(Math.random() * 2) + 3}.${Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 9)}-rc`, 
                    type: Math.random() > 0.5 ? 'Neural Network' : 'XGBoost', 
                    accuracy: `${(97 + Math.random() * 2).toFixed(1)}%`, 
                    status: 'Testing', 
                    date: 'Pending' 
                },
                ...prev
            ]);
            setIsDeploying(false);
        }, 1500);
    };

    return (
        <div className="max-w-[1600px] mx-auto animate-in fade-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-200">Model Registry</h2>
                <button 
                    onClick={handleDeploy}
                    disabled={isDeploying}
                    className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
                >
                    {isDeploying ? <RefreshCw size={14} className="animate-spin" /> : <Cpu size={14} />}
                    {isDeploying ? 'Deploying...' : 'Deploy New Version'}
                </button>
            </div>
            
            <div className="bg-[#11131c] rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-[#151822] border-b border-slate-800">
                        <tr className="text-slate-400 text-xs uppercase tracking-wider">
                            <th className="p-4 font-medium">Version</th>
                            <th className="p-4 font-medium">Type</th>
                            <th className="p-4 font-medium">Accuracy</th>
                            <th className="p-4 font-medium">Status</th>
                            <th className="p-4 font-medium">Deployed On</th>
                            <th className="p-4 font-medium"></th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {models.map(model => (
                            <tr key={model.id} className="border-b border-slate-800/40 hover:bg-[#1a1d27] transition-colors last:border-0">
                                <td className={`p-4 font-bold ${model.status === 'Production' ? 'text-slate-200' : 'text-slate-300'}`}>
                                    {model.version} {model.status === 'Production' && <span className="text-emerald-500 font-normal text-xs ml-1">(Active)</span>}
                                </td>
                                <td className="p-4 text-slate-400">{model.type}</td>
                                <td className="p-4 font-mono text-emerald-400">{model.accuracy}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs border ${
                                        model.status === 'Production' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                        model.status === 'Testing' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                        'bg-slate-800 text-slate-400 border-slate-700'
                                    }`}>
                                        {model.status}
                                    </span>
                                </td>
                                <td className="p-4 text-slate-400">{model.date}</td>
                                <td className="p-4 text-right">
                                    {model.status === 'Testing' && (
                                        <button onClick={() => handlePromote(model.id)} className="text-amber-400 hover:text-amber-300 text-xs font-medium px-3 py-1.5 rounded bg-amber-500/10 hover:bg-amber-500/20 transition-colors">Promote</button>
                                    )}
                                    {model.status === 'Archived' && (
                                        <button onClick={() => handleRollback(model.id)} className="text-slate-400 hover:text-white text-xs font-medium px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 transition-colors">Rollback</button>
                                    )}
                                    {model.status === 'Production' && (
                                        <button className="text-blue-400 hover:text-blue-300 text-xs font-medium px-3 py-1.5 rounded bg-blue-500/10 hover:bg-blue-500/20 transition-colors">View Metrics</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export function SettingsTab({ language = 'English (US)', setLanguage }) {
    const [toggles, setToggles] = useState([true, false, true]);
    const [apiKey, setApiKey] = useState('pk_live_9a3f2b4c1e7d8g5h6j9k0l2m4n6p8a8f');
    const [isRevealed, setIsRevealed] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isLightMode, setIsLightMode] = useState(document.documentElement.classList.contains('light-mode'));

    const toggleLightMode = () => {
        const newVal = !isLightMode;
        setIsLightMode(newVal);
        if (newVal) {
            document.documentElement.classList.add('light-mode');
        } else {
            document.documentElement.classList.remove('light-mode');
        }
    };

    const toggleSetting = (index) => {
        const newToggles = [...toggles];
        newToggles[index] = !newToggles[index];
        setToggles(newToggles);
    };

    const generateNewKey = () => {
        setIsGenerating(true);
        setTimeout(() => {
            const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
            let newKey = 'pk_live_';
            for (let i = 0; i < 24; i++) {
                newKey += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            setApiKey(newKey);
            setIsRevealed(true);
            setIsGenerating(false);
        }, 1000);
    };

    const displayKey = isRevealed ? apiKey : `pk_live_${'*'.repeat(21)}${apiKey.slice(-3)}`;

    return (
        <div className="max-w-[1000px] mx-auto animate-in fade-in zoom-in-95 duration-300">
            <h2 className="text-lg font-bold text-slate-200 mb-6">System & Security Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Account Security */}
                <div className="bg-[#11131c] rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden">
                    <div className="p-5 border-b border-slate-800/60">
                        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2"><Lock size={16} className="text-blue-500" /> Account Security</h3>
                    </div>
                    <div className="p-5 space-y-4">
                        <div className="flex justify-between items-center group cursor-pointer hover:bg-[#151822] p-2 -mx-2 rounded transition-colors">
                            <div>
                                <span className="block text-sm text-slate-300">Two-Factor Authentication (2FA)</span>
                                <span className="text-xs text-emerald-400">Enabled via Authenticator App</span>
                            </div>
                            <button className="text-xs bg-slate-800 px-3 py-1.5 rounded text-white hover:bg-slate-700">Manage</button>
                        </div>
                        <div className="flex justify-between items-center group cursor-pointer hover:bg-[#151822] p-2 -mx-2 rounded transition-colors">
                            <div>
                                <span className="block text-sm text-slate-300">Change Password</span>
                                <span className="text-xs text-slate-500">Last changed 45 days ago</span>
                            </div>
                            <button className="text-xs bg-slate-800 px-3 py-1.5 rounded text-white hover:bg-slate-700">Update</button>
                        </div>
                    </div>
                </div>

                {/* Theme & Display */}
                <div className="bg-[#11131c] rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden">
                    <div className="p-5 border-b border-slate-800/60">
                        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2"><LayoutDashboard size={16} className="text-purple-500" /> Theme & Display</h3>
                    </div>
                    <div className="p-5 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-300">Light Mode</span>
                            <div 
                                onClick={toggleLightMode}
                                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${isLightMode ? 'bg-blue-600' : 'bg-slate-700'}`}
                            >
                                <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all shadow-sm ${isLightMode ? 'left-[22px]' : 'left-0.5'}`}></div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-300">Language</span>
                            <select 
                                value={language} 
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (setLanguage) setLanguage(val);
                                    
                                    // Trigger Google Translate
                                    const langCode = val === 'Hindi' ? 'hi' : val === 'Spanish' ? 'es' : 'en';
                                    const selectEl = document.querySelector('.goog-te-combo');
                                    if (selectEl) {
                                        selectEl.value = langCode;
                                        selectEl.dispatchEvent(new Event('change'));
                                    }
                                }}
                                className="bg-[#151822] border border-slate-800 text-xs text-slate-300 py-1.5 px-3 rounded focus:outline-none"
                            >
                                <option>English (US)</option>
                                <option>Hindi</option>
                                <option>Spanish</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#11131c] rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden mb-6">
                <div className="p-5 border-b border-slate-800/60">
                    <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2"><Globe size={16} className="text-emerald-500" /> Notification Preferences</h3>
                </div>
                <div className="p-5 space-y-4">
                    {['Email alerts for High Risk transactions', 'SMS alerts for system downtime', 'Weekly summary reports'].map((label, i) => (
                        <div key={i} className="flex justify-between items-center group">
                            <span className="text-sm text-slate-300 group-hover:text-slate-200 transition-colors">{label}</span>
                            <div 
                                onClick={() => toggleSetting(i)}
                                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${toggles[i] ? 'bg-blue-600' : 'bg-slate-700'}`}
                            >
                                <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all shadow-sm ${toggles[i] ? 'left-[22px]' : 'left-0.5'}`}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Premium Features Mockup */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-[#11131c] rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden">
                    <div className="p-5 border-b border-slate-800/60 flex justify-between items-center">
                        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2"><Target size={16} className="text-amber-500" /> Advanced Security</h3>
                        <span className="bg-amber-500/10 text-amber-500 text-[10px] px-2 py-0.5 rounded border border-amber-500/20 font-bold uppercase tracking-wider">Premium</span>
                    </div>
                    <div className="p-5 space-y-4 opacity-80">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-slate-300 text-sm">
                                <Activity size={16} className="text-slate-500"/> Suspicious IP Detection
                            </div>
                            <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded shadow-lg shadow-blue-600/20 hover:bg-blue-500">Enable</button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-slate-300 text-sm">
                                <Smartphone size={16} className="text-slate-500"/> Device Fingerprinting
                            </div>
                            <span className="text-xs text-emerald-400">Active</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-slate-300 text-sm">
                                <ShieldCheck size={16} className="text-slate-500"/> Blockchain Transaction Logs
                            </div>
                            <button className="text-xs bg-slate-800 text-white px-3 py-1 rounded hover:bg-slate-700">Configure</button>
                        </div>
                    </div>
                </div>

                <div className="bg-[#11131c] rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden">
                    <div className="p-5 border-b border-slate-800/60">
                        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2"><Cpu size={16} className="text-fuchsia-500" /> Audit Logs & Sessions</h3>
                    </div>
                    <div className="p-5 max-h-[160px] overflow-y-auto custom-scrollbar space-y-3">
                        <div className="flex justify-between items-start border-b border-slate-800/60 pb-2">
                            <div>
                                <p className="text-xs text-slate-300 font-medium">Admin logged in</p>
                                <p className="text-[10px] text-slate-500 font-mono">IP: 192.168.1.45</p>
                            </div>
                            <span className="text-[10px] text-slate-500">2 mins ago</span>
                        </div>
                        <div className="flex justify-between items-start border-b border-slate-800/60 pb-2">
                            <div>
                                <p className="text-xs text-slate-300 font-medium">System Settings updated</p>
                                <p className="text-[10px] text-slate-500 font-mono">Notification Preferences</p>
                            </div>
                            <span className="text-[10px] text-slate-500">1 hour ago</span>
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-xs text-slate-300 font-medium">API key generated</p>
                                <p className="text-[10px] text-slate-500 font-mono">pk_live_***</p>
                            </div>
                            <span className="text-[10px] text-slate-500">Yesterday</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#11131c] rounded-2xl border border-slate-800/60 shadow-lg overflow-hidden">
                <div className="p-5 border-b border-slate-800/60">
                    <h3 className="text-sm font-bold text-slate-200 mb-1">API Keys</h3>
                    <p className="text-xs text-slate-400">Manage access keys for programmatic API access.</p>
                </div>
                <div className="p-5">
                    <div className="flex gap-4 mb-4">
                        <div className="flex-1 bg-[#151822] border border-slate-800 rounded-lg p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Lock size={16} className={isRevealed ? "text-blue-500" : "text-slate-500"} />
                                <span className={`font-mono text-xs transition-colors ${isRevealed ? "text-emerald-400" : "text-slate-300"}`}>
                                    {displayKey}
                                </span>
                            </div>
                            <button 
                                onClick={() => setIsRevealed(!isRevealed)}
                                className="text-blue-400 text-xs hover:text-blue-300 font-medium px-2 py-1 rounded hover:bg-blue-500/10 transition-colors"
                            >
                                {isRevealed ? 'Hide' : 'Reveal'}
                            </button>
                        </div>
                    </div>
                    <button 
                        onClick={generateNewKey}
                        disabled={isGenerating}
                        className="bg-[#151822] border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white disabled:opacity-50 px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
                    >
                        {isGenerating ? <RefreshCw size={14} className="animate-spin" /> : <RefreshCw size={14} />}
                        {isGenerating ? 'Generating...' : 'Generate New Key'}
                    </button>
                </div>
            </div>
        </div>
    );
}

