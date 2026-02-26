import React, { useEffect, useState } from 'react';
import { FileText, Check, X, Search, Activity } from 'lucide-react';
import api from '../../api/client';
import { toastBus } from '../Toast';

export const AtsAnalysis = () => {
    const [scan, setScan] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchScan = async () => {
            try {
                const res = await api.get('/scans');
                if (res.data && res.data.length > 0) {
                    setScan(res.data[0]);
                }
            } catch (err) {
                console.error(err);
                toastBus.error("Failed to fetch ATS analysis data");
            } finally {
                setLoading(false);
            }
        };
        fetchScan();
    }, []);

    const score = scan?.overall_score || 0;
    const strokeDashoffset = 251.2 - (score / 100) * 251.2;

    const keywords = [
        ...(scan?.matched_skills || []).map((s: string) => ({ label: s, missing: false })),
        ...(scan?.missing_skills || []).map((s: string) => ({ label: s, missing: true }))
    ];

    const matchMessage = score >= 80 ? 'Excellent Match - High Probability of Passing Screening' :
        score >= 60 ? 'Good Match - Minor Optimizations Suggested' :
            'Weak Match - Significant Refactoring Required';

    return (
        <div className="flex flex-col h-full w-full max-w-7xl mx-auto gap-6 p-2 md:p-6 relative">
            {/* Header Area */}
            <div className="flex items-center gap-4 text-white glass-card px-6 h-16 rounded-xl flex-shrink-0">
                <div className="flex items-center gap-2 text-[#0ea5e9]">
                    <Search className="w-5 h-5" />
                    <span className="font-bold text-lg tracking-wider glow-text">ATS ANALYZE</span>
                </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex-1 flex gap-8 items-stretch relative min-h-0">
                {/* Center glowing line separator */}
                <div className="absolute left-1/2 top-10 bottom-10 w-[2px] bg-gradient-to-b from-transparent via-[#8b5cf6]/50 to-transparent flex items-center justify-center -translate-x-1/2 pointer-events-none">
                    <div className="w-1 h-12 bg-white rounded-full shadow-[0_0_15px_rgba(139,92,246,1)]" />
                </div>

                {/* Left Panel: Heatmap */}
                <div className="flex-1 glass-card rounded-2xl flex flex-col p-6 shadow-[0_0_30px_rgba(14,165,233,0.05)] border border-white/10 relative overflow-hidden z-10 w-1/2">
                    <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-2 text-white font-semibold">
                            <FileText className="w-5 h-5 text-[#c084fc]" />
                            RESUME ANALYSIS
                        </div>
                        <div className="text-[#0ea5e9] opacity-70">
                            {/* Scanning icon */}
                            {loading ? <Activity className="w-5 h-5 animate-spin" /> : <svg className="w-5 h-5 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                            </svg>}
                        </div>
                    </div>

                    <div className="flex-1 bg-white/5 rounded-xl border border-white/5 p-6 relative overflow-hidden flex flex-col items-center">
                        {/* Fake Resume Document Wrapper (Simulated Heatmap for UI purposes) */}
                        <div className="w-[85%] bg-white/10 text-gray-300 rounded text-[8px] p-6 text-left relative overflow-hidden shadow-xl" style={{ fontFamily: 'sans-serif' }}>
                            <h2 className="text-xl font-bold mb-1 text-white">Target Job Extracted Knowledge Graph</h2>
                            <p className="mb-4 pb-2 border-b border-white/20">Semantic vector match intensity map</p>

                            <h3 className="font-bold text-[#0ea5e9] mb-1">Semantic Clusters Detected</h3>
                            <div className="mb-3 relative group">
                                <strong>Technical Imperatives</strong> - Expected Alignment
                                <ul className="list-disc pl-4 mt-1 opacity-80">
                                    <li>Supported machine learning pipelines for analysis and model evaluation.</li>
                                    <li className="relative">
                                        Engineered robust APIs in Python for real-time inference.
                                        <span className="absolute top-1/2 left-10 -translate-y-1/2 w-16 h-4 bg-orange-500/50 blur opacity-60 rounded-full" />
                                    </li>
                                </ul>
                            </div>

                            <div className="mb-4 relative group">
                                <strong>Execution & Experience Vectors</strong>
                                <ul className="list-disc pl-4 mt-1 opacity-80">
                                    <li>Designed Project Management frameworks.</li>
                                    <li className="relative">
                                        Executed complex SQL and Tableau queries to inform decisions.
                                        <span className="absolute top-1/2 left-32 -translate-y-1/2 w-20 h-4 bg-purple-500/50 blur opacity-60 rounded-full" />
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="absolute bottom-4 left-6 right-6 flex justify-between text-xs font-semibold text-gray-400 bg-[#040814]/80 px-4 py-2 rounded-lg border border-white/10">
                            <span>Heatmap Intensity:</span>
                            <span className="text-orange-400">High (Orange)</span>
                            <span className="text-purple-400">Medium (Purple)</span>
                            <span className="text-blue-400">Low (Blue)</span>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Data & Keywords */}
                <div className="flex-1 flex flex-col gap-6 w-1/2 z-10">
                    {/* Score Panel */}
                    <div className="glass-card rounded-2xl flex-1 flex flex-col items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(14,165,233,0.1)] relative overflow-hidden">
                        {/* Huge glow behind score */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#0ea5e9]/20 blur-[60px] pointer-events-none rounded-full" />

                        {/* Circular Score display using SVG */}
                        <div className="relative w-64 h-32 overflow-hidden mb-6 flex justify-center">
                            <svg viewBox="0 0 200 100" className="w-[300px] h-[150px] absolute bottom-0">
                                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="15" strokeLinecap="round" />
                                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="url(#gradientScore)" strokeWidth="15" strokeLinecap="round" strokeDasharray="251.2" strokeDashoffset={loading ? 251.2 : strokeDashoffset} className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)] transition-all duration-1000 ease-out" />
                                <defs>
                                    <linearGradient id="gradientScore" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#8b5cf6" />
                                        <stop offset="100%" stopColor="#0ea5e9" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute bottom-4 text-7xl font-black text-white glow-text tracking-tighter w-full text-center">
                                {loading ? '-' : `${score}%`}
                            </div>
                        </div>

                        <div className="text-2xl font-bold text-white mb-2 relative z-10">ATS Compatibility Score</div>
                        <div className="text-sm text-gray-400 font-medium relative z-10">
                            {loading ? 'Initializing Neural Matrix...' : matchMessage}
                        </div>
                    </div>

                    {/* Missing Keywords */}
                    <div className="glass-card rounded-2xl flex-1 flex flex-col border border-white/10 p-6 relative">
                        {/* Line connecting panels */}
                        <div className="absolute -top-6 left-1/2 w-[2px] h-6 bg-gradient-to-b from-[#0ea5e9] to-[#8b5cf6]" />

                        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                            <div className="font-bold text-white uppercase tracking-wider">KEYWORD ANALYSIS</div>
                            <div className="bg-white/5 border border-white/10 px-3 py-1 rounded text-xs text-gray-300 font-medium text-right flex items-center gap-2">
                                <Search className="w-3 h-3 text-[#0ea5e9]" /> Keywords Found: {scan?.matched_skills?.length || 0}/{keywords.length || 0}
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                            {!loading && keywords.length === 0 && <div className="text-gray-500 text-sm">No keyword data available. Please run an analysis in Resume Studio.</div>}
                            {keywords.map((kw: any, i: number) => (
                                <div key={i} className={`flex items-center justify-between px-4 py-3 rounded-lg border border-transparent ${kw.missing ? 'bg-red-500/5 hover:border-red-500/30 hover:bg-red-500/10' : 'bg-green-500/5 hover:border-green-500/30 hover:bg-green-500/10'} transition-all`}>
                                    <div className="flex items-center gap-3 font-medium">
                                        <div className={`w-2 h-2 rounded-full ${kw.missing ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]'}`} />
                                        <span className={kw.missing ? 'text-red-300' : 'text-green-300'}>{kw.label}</span>
                                        <span className={`text-xs ${kw.missing ? 'text-red-500' : 'text-green-500'} font-bold`}>
                                            {kw.missing ? '(Missing)' : '(Found)'}
                                        </span>
                                    </div>
                                    {kw.missing ? <X className="w-4 h-4 text-red-500" /> : <Check className="w-4 h-4 text-green-500" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
