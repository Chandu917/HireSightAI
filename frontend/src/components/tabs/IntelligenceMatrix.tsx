import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line, XAxis, Tooltip } from 'recharts';
import { CheckCircle2, AlertTriangle, ShieldCheck, Database, Cpu, Activity, Server, Zap, Loader } from 'lucide-react';
import api, { isDemoMode } from '../../api/client';
import { loadDemoScans } from '../../api/demoScans';
import { toastBus } from '../Toast';


export const IntelligenceMatrix = () => {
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
    const strokeDashoffset = 728.8 - (score / 100) * 728.8;

    const radarData = [
        { subject: 'Semantic', A: scan?.breakdown?.semantic_match || 0 },
        { subject: 'Skills', A: scan?.breakdown?.skill_match || 0 },
        { subject: 'Keywords', A: scan?.breakdown?.keyword_relevance || 0 },
        { subject: 'Overall', A: score },
    ];

    return (
        <div className="flex flex-col gap-6 h-full max-w-7xl mx-auto w-full p-2 md:p-6 overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="flex items-center justify-center relative mb-4">
                <div className="absolute left-0 text-[#7796C9]">
                    <Zap className="w-8 h-8 opacity-50" />
                </div>
                <h1 className="text-3xl font-black text-white glow-text tracking-[0.2em] uppercase">Intelligence Matrix</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
                {/* Neural Skill Analysis */}
                <div className="glass-card rounded-2xl p-6 border border-[#7796C9]/20 shadow-[0_0_30px_rgba(198,166,107,0.1)] flex flex-col items-center">
                    <div className="w-full text-sm font-bold tracking-wider text-white mb-6">KEYWORD MATCH BREAKDOWN</div>

                    <div className="w-full h-64 mb-6 relative">
                        {/* Radar Chart Glow */}
                        <div className="absolute inset-0 bg-[#7796C9]/20 blur-[50px] rounded-full pointer-events-none" />
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                <PolarGrid stroke="rgba(198,166,107,0.3)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                <Radar name="Skills" dataKey="A" stroke="#7796C9" strokeWidth={2} fill="#7796C9" fillOpacity={0.4} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Stats Strip */}
                    <div className="w-full flex justify-between text-xs font-medium text-gray-300 border-t border-white/10 pt-4 px-2">
                        <span>Sem: <span className="text-[#7796C9]">{radarData[0].A}%</span></span>
                        <span>Tech: <span className="text-[#7796C9]">{radarData[1].A}%</span></span>
                        <span>Key: <span className="text-[#7796C9]">{radarData[2].A}%</span></span>
                        <span>Overall: <span className="text-[#5AC8A5]">{radarData[3].A}%</span></span>
                    </div>
                </div>

                {/* Match Probability */}
                <div className="glass-card rounded-2xl p-6 border border-[#7796C9]/20 shadow-[0_0_30px_rgba(198,166,107,0.15)] flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="w-full absolute top-6 left-6 text-sm font-bold tracking-wider text-white">OVERALL KEYWORD MATCH</div>

                    {/* Glowing ring chart area */}
                    <div className="relative w-64 h-64 flex items-center justify-center mt-8">
                        {/* Background rings */}
                        <div className="absolute inset-0 rounded-full border-[12px] border-[#7796C9]/10" />
                        <div className="absolute inset-2 rounded-full border-[2px] border-white/5" />

                        {/* Active ring indicator */}
                        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                            <circle cx="128" cy="128" r="116" stroke="#7796C9" strokeWidth="12" fill="none" strokeDasharray="728.8" strokeDashoffset={loading ? 728.8 : strokeDashoffset} strokeLinecap="round" className="drop-shadow-[0_0_15px_rgba(198,166,107,1)] transition-all duration-1000 ease-out" />
                        </svg>

                        {/* Particles/Stars effect (static CSS representation) */}
                        <div className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white] top-10 left-10 animate-pulse" />
                        <div className="absolute w-1 h-1 rounded-full bg-[#7796C9] top-20 right-10" />

                        <div className="flex flex-col items-center justify-center text-center">
                            {loading ? <Loader className="w-10 h-10 text-white animate-spin" /> : <span className="text-6xl font-black text-white tracking-tighter glow-text">{score}%</span>}
                            <span className="text-[#7796C9] font-bold text-sm tracking-widest mt-1">MATCHED</span>
                        </div>
                    </div>

                    <div className="mt-8 text-xs text-gray-400 font-medium z-10">
                        {scan ? `Latest: ${scan.job_role}` : 'No check yet — run Resume Studio. Charts stay at zero, nothing is invented.'}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
                <div className="glass-card rounded-2xl p-6 border border-white/5">
                    <div className="text-sm font-bold text-white tracking-wider mb-3">HOW TO READ THIS</div>
                    <p className="text-sm text-gray-400 leading-relaxed">Transparent keyword matching from your latest Resume Studio check — not a real ATS, not a hiring probability, and no invented system metrics.</p>
                </div>
                <div className="glass-card rounded-2xl p-6 border border-white/5">
                    <div className="text-sm font-bold text-white tracking-wider mb-3">MATCHED</div>
                    <p className="text-4xl font-bold text-[#5AC8A5]">{scan?.matched_skills?.length ?? 0}</p>
                    <p className="text-xs text-gray-500 mt-2">keywords found in your resume</p>
                </div>
                <div className="glass-card rounded-2xl p-6 border border-white/5">
                    <div className="text-sm font-bold text-white tracking-wider mb-3">MISSING</div>
                    <p className="text-4xl font-bold text-[#C6A66B]">{scan?.missing_skills?.length ?? 0}</p>
                    <p className="text-xs text-gray-500 mt-2">only add if you can demonstrate it</p>
                </div>
            </div>
            {/* Footer Footer Status */}
            <div className="mt-2 text-center text-[10px] font-medium text-gray-500 flex items-center justify-center gap-2">
                <Server className="w-3 h-3" />
                <span>BLACKLABEL · Demo workspace data stays in this browser</span>
            </div>
        </div>
    );
};
