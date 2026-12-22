import React, { useEffect, useState } from 'react';
import { FileText, Check, X, Search, Activity } from 'lucide-react';
import api, { isDemoMode } from '../../api/client';
import { loadDemoScans } from '../../api/demoScans';
import { toastBus } from '../Toast';

export const AtsAnalysis = () => {
    const [scan, setScan] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchScan = async () => {
            if (isDemoMode()) { const demo = loadDemoScans(); if (demo.length) setScan(demo[0]); setLoading(false); return; }
            try {
                const res = await api.get('/scans');
                if (res.data && res.data.length > 0) {
                    setScan(res.data[0]);
                }
            } catch (err) {
                console.error(err);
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

    const matchMessage = !scan ? 'No check yet — run Resume Studio first' : score >= 80 ? 'Strong keyword match' : score >= 60 ? 'Good match — minor gaps' : 'Weak match — significant gaps';

    return (
        <div className="flex flex-col h-full w-full max-w-7xl mx-auto gap-6 p-2 md:p-6 relative">
            {/* Header Area */}
            <div className="flex items-center gap-4 text-white glass-card px-6 h-16 rounded-xl flex-shrink-0">
                <div className="flex items-center gap-2 text-[#7796C9]">
                    <Search className="w-5 h-5" />
                    <span className="font-bold text-lg tracking-wider glow-text">ATS ANALYZE</span>
                </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex-1 flex gap-8 items-stretch relative min-h-0">
                {/* Center glowing line separator */}
                <div className="absolute left-1/2 top-10 bottom-10 w-[2px] bg-gradient-to-b from-transparent via-[#C6A66B]/50 to-transparent flex items-center justify-center -translate-x-1/2 pointer-events-none">
                    <div className="w-1 h-12 bg-white rounded-full shadow-[0_0_15px_rgba(198,166,107,1)]" />
                </div>

                {/* Left Panel: Heatmap */}
                <div className="flex-1 glass-card rounded-2xl flex flex-col p-6 shadow-[0_0_30px_rgba(198,166,107,0.05)] border border-white/10 relative overflow-hidden z-10 w-1/2">
                    <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-2 text-white font-semibold">
                            <FileText className="w-5 h-5 text-[#5AC8A5]" />
                            RESUME ANALYSIS
                        </div>
                        <div className="text-[#7796C9] opacity-70">
                            {/* Scanning icon */}
                            {loading ? <Activity className="w-5 h-5 animate-spin" /> : <svg className="w-5 h-5 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                            </svg>}
                        </div>
                    </div>

                    <div className="flex-1 bg-white/5 rounded-xl border border-white/5 p-6 relative overflow-hidden flex flex-col items-center">
                        <div className="w-full text-left">
                            <p className="text-[10px] tracking-[0.24em] text-[#C6A66B] font-bold mb-3">{scan ? 'YOUR LATEST CHECK' : 'EMPTY STATE'}</p>
                            {scan ? <>
                              <p className="text-sm text-gray-300 leading-relaxed mb-4">{scan.matched_skills?.length || 0} keywords matched, {scan.missing_skills?.length || 0} missing. This is transparent keyword matching, not a real ATS or a hiring guarantee.</p>
                              <p className="text-xs font-bold text-[#5AC8A5] mb-2">MATCHED</p><p className="text-sm text-gray-300 leading-relaxed mb-5">{(scan.matched_skills||[]).join(' · ') || 'None'}</p>
                              <p className="text-xs font-bold text-[#C6A66B] mb-2">MISSING</p><p className="text-sm text-gray-300 leading-relaxed">{(scan.missing_skills||[]).join(' · ') || 'None'}</p>
                            </> : <p className="text-sm text-gray-400 leading-relaxed">No sample resume is shown here. Run a check in Resume Studio and your real matched / missing keywords will appear.</p>}
                        </div>
                        {/* Legend */}
                        <div className="absolute bottom-4 left-6 right-6 flex justify-between text-xs font-semibold text-gray-400 bg-[#090A0D]/80 px-4 py-2 rounded-lg border border-white/10">
                            <span>BLACKLABEL</span><span className="text-[#5AC8A5]">Matched · Emerald</span><span className="text-[#C6A66B]">Missing · Champagne</span><span className="text-[#7796C9]">Data · Steel</span>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Data & Keywords */}
                <div className="flex-1 flex flex-col gap-6 w-1/2 z-10">
                    {/* Score Panel */}
                    <div className="glass-card rounded-2xl flex-1 flex flex-col items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(198,166,107,0.1)] relative overflow-hidden">
                        {/* Huge glow behind score */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#7796C9]/20 blur-[60px] pointer-events-none rounded-full" />

                        {/* Circular Score display using SVG */}
                        <div className="relative w-64 h-32 overflow-hidden mb-6 flex justify-center">
                            <svg viewBox="0 0 200 100" className="w-[300px] h-[150px] absolute bottom-0">
                                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="15" strokeLinecap="round" />
                                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="url(#gradientScore)" strokeWidth="15" strokeLinecap="round" strokeDasharray="251.2" strokeDashoffset={loading ? 251.2 : strokeDashoffset} className="drop-shadow-[0_0_10px_rgba(198,166,107,0.5)] transition-all duration-1000 ease-out" />
                                <defs>
                                    <linearGradient id="gradientScore" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#C6A66B" />
                                        <stop offset="100%" stopColor="#7796C9" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute bottom-4 text-7xl font-black text-white glow-text tracking-tighter w-full text-center">
                                {loading ? '-' : `${score}%`}
                            </div>
                        </div>

                        <div className="text-2xl font-bold text-white mb-2 relative z-10">Keyword Match Estimate</div>
                        <div className="text-sm text-gray-400 font-medium relative z-10">
                            {loading ? 'Loading your workspace...' : matchMessage}
                        </div>
                    </div>

                    {/* Missing Keywords */}
                    <div className="glass-card rounded-2xl flex-1 flex flex-col border border-white/10 p-6 relative">
                        {/* Line connecting panels */}
                        <div className="absolute -top-6 left-1/2 w-[2px] h-6 bg-gradient-to-b from-[#7796C9] to-[#C6A66B]" />

                        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                            <div className="font-bold text-white uppercase tracking-wider">KEYWORD ANALYSIS</div>
                            <div className="bg-white/5 border border-white/10 px-3 py-1 rounded text-xs text-gray-300 font-medium text-right flex items-center gap-2">
                                <Search className="w-3 h-3 text-[#7796C9]" /> Keywords Found: {scan?.matched_skills?.length || 0}/{keywords.length || 0}
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                            {!loading && keywords.length === 0 && <div className="text-gray-500 text-sm">No keyword data available. Please run an analysis in Resume Studio.</div>}
                            {keywords.map((kw: any, i: number) => (
                                <div key={i} className={`flex items-center justify-between px-4 py-3 rounded-lg border border-transparent ${kw.missing ? 'bg-[#C6A66B]/5 hover:border-[#C6A66B]/40' : 'bg-[#5AC8A5]/5 hover:border-[#5AC8A5]/40'} transition-all`}>
                                    <div className="flex items-center gap-3 font-medium">
                                        <div className={`w-2 h-2 rounded-full ${kw.missing ? 'bg-[#C6A66B]' : 'bg-[#5AC8A5]'}`} />
                                        <span className={kw.missing ? 'text-[#E7CE9A]' : 'text-[#8FE3C6]'}>{kw.label}</span>
                                        <span className={`text-xs ${kw.missing ? 'text-[#C6A66B]' : 'text-[#5AC8A5]'} font-bold`}>
                                            {kw.missing ? '(Missing)' : '(Found)'}
                                        </span>
                                    </div>
                                    {kw.missing ? <X className="w-4 h-4 text-[#C6A66B]" /> : <Check className="w-4 h-4 text-[#5AC8A5]" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
