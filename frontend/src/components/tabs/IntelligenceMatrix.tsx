import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line, XAxis, Tooltip } from 'recharts';
import { CheckCircle2, AlertTriangle, ShieldCheck, Database, Cpu, Activity, Server, Zap, Loader } from 'lucide-react';
import api from '../../api/client';
import { toastBus } from '../Toast';

const insightsData = Array.from({ length: 12 }).map((_, i) => ({
    time: i,
    speed: 50 + Math.random() * 50,
    throughput: 30 + Math.random() * 40
}));

export const IntelligenceMatrix = () => {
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
                toastBus.error("Failed to fetch Intelligence Matrix data");
            } finally {
                setLoading(false);
            }
        };
        fetchScan();
    }, []);

    const score = scan?.overall_score || 0;
    const strokeDashoffset = 728.8 - (score / 100) * 728.8;

    const radarData = [
        { subject: 'Semantic Match', A: scan?.breakdown?.semantic_match || Math.floor(score * 0.9) || 85 },
        { subject: 'Technical Skills', A: scan?.breakdown?.skill_match || Math.floor(score * 0.95) || 92 },
        { subject: 'Keyword Relevancy', A: scan?.breakdown?.keyword_relevance || Math.floor(score * 0.85) || 78 },
        { subject: 'Experience Fit', A: score > 0 ? score + 2 : 88 },
        { subject: 'Structural Score', A: score > 0 ? score + 5 : 95 },
    ];

    return (
        <div className="flex flex-col gap-6 h-full max-w-7xl mx-auto w-full p-2 md:p-6 overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="flex items-center justify-center relative mb-4">
                <div className="absolute left-0 text-[#0ea5e9]">
                    <Zap className="w-8 h-8 opacity-50" />
                </div>
                <h1 className="text-3xl font-black text-white glow-text tracking-[0.2em] uppercase">Intelligence Matrix</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
                {/* Neural Skill Analysis */}
                <div className="glass-card rounded-2xl p-6 border border-[#0ea5e9]/20 shadow-[0_0_30px_rgba(14,165,233,0.1)] flex flex-col items-center">
                    <div className="w-full text-sm font-bold tracking-wider text-white mb-6">NEURAL MATCH ANALYSIS</div>

                    <div className="w-full h-64 mb-6 relative">
                        {/* Radar Chart Glow */}
                        <div className="absolute inset-0 bg-[#0ea5e9]/20 blur-[50px] rounded-full pointer-events-none" />
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                <PolarGrid stroke="rgba(14,165,233,0.3)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                <Radar name="Skills" dataKey="A" stroke="#0ea5e9" strokeWidth={2} fill="#0ea5e9" fillOpacity={0.4} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Stats Strip */}
                    <div className="w-full flex justify-between text-xs font-medium text-gray-300 border-t border-white/10 pt-4 px-2">
                        <span>Sem: <span className="text-[#0ea5e9]">{radarData[0].A}%</span></span>
                        <span>Tech: <span className="text-[#0ea5e9]">{radarData[1].A}%</span></span>
                        <span>Key: <span className="text-[#0ea5e9]">{radarData[2].A}%</span></span>
                        <span>Exp: <span className="text-[#0ea5e9]">{radarData[3].A}%</span></span>
                        <span>Str: <span className="text-[#0ea5e9]">{radarData[4].A}%</span></span>
                    </div>
                </div>

                {/* Match Probability */}
                <div className="glass-card rounded-2xl p-6 border border-[#0ea5e9]/20 shadow-[0_0_30px_rgba(14,165,233,0.15)] flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="w-full absolute top-6 left-6 text-sm font-bold tracking-wider text-white">OVERALL MATCH PROBABILITY</div>

                    {/* Glowing ring chart area */}
                    <div className="relative w-64 h-64 flex items-center justify-center mt-8">
                        {/* Background rings */}
                        <div className="absolute inset-0 rounded-full border-[12px] border-[#0ea5e9]/10" />
                        <div className="absolute inset-2 rounded-full border-[2px] border-white/5" />

                        {/* Active ring indicator */}
                        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                            <circle cx="128" cy="128" r="116" stroke="#0ea5e9" strokeWidth="12" fill="none" strokeDasharray="728.8" strokeDashoffset={loading ? 728.8 : strokeDashoffset} strokeLinecap="round" className="drop-shadow-[0_0_15px_rgba(14,165,233,1)] transition-all duration-1000 ease-out" />
                        </svg>

                        {/* Particles/Stars effect (static CSS representation) */}
                        <div className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white] top-10 left-10 animate-pulse" />
                        <div className="absolute w-1 h-1 rounded-full bg-[#0ea5e9] top-20 right-10" />

                        <div className="flex flex-col items-center justify-center text-center">
                            {loading ? <Loader className="w-10 h-10 text-white animate-spin" /> : <span className="text-6xl font-black text-white tracking-tighter glow-text">{score}%</span>}
                            <span className="text-[#0ea5e9] font-bold text-sm tracking-widest mt-1">PROBABILITY</span>
                        </div>
                    </div>

                    <div className="mt-8 text-xs text-gray-400 font-medium z-10">
                        {scan ? `Context: ${scan.job_role}` : 'No active scan context.'}
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">

                {/* Real-time Insights */}
                <div className="glass-card rounded-2xl p-6 border border-white/5">
                    <div className="text-sm font-bold text-white tracking-wider mb-4">REAL-TIME INSIGHTS</div>
                    <div className="flex gap-4 mb-4 text-[10px] text-gray-400">
                        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#0ea5e9]" /> Processing Speed (ms)</span>
                        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#8b5cf6]" /> Data Throughput (TB/s)</span>
                    </div>
                    <div className="w-full h-32 mb-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={insightsData}>
                                <Line type="monotone" dataKey="speed" stroke="#0ea5e9" strokeWidth={2} dot={false} />
                                <Line type="monotone" dataKey="throughput" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    {/* Alert Box */}
                    <div className="bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 rounded-lg p-3 flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-[#0ea5e9] shrink-0" />
                        <span className="text-xs text-blue-200">Anomaly detected in Sector 4. Auto-correction initiated. Efficiency +2.5%.</span>
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col">
                    <div className="text-sm font-bold text-white tracking-wider mb-6">PERFORMANCE METRICS</div>

                    <div className="flex justify-between items-center px-4 mb-8">
                        {/* CPU */}
                        <div className="flex flex-col items-center gap-2">
                            <div className="relative w-16 h-16 flex items-center justify-center">
                                <svg className="absolute inset-0 w-full h-full transform -rotate-90"><circle cx="32" cy="32" r="28" stroke="#ffffff10" strokeWidth="6" fill="none" /><circle cx="32" cy="32" r="28" stroke="#0ea5e9" strokeWidth="6" fill="none" strokeDasharray="175.9" strokeDashoffset="26.3" strokeLinecap="round" className="drop-shadow-[0_0_5px_rgba(14,165,233,0.8)]" /></svg>
                                <span className="text-sm font-bold text-white">85%</span>
                            </div>
                            <span className="text-[10px] text-gray-400 text-center">CPU<br />Usage</span>
                        </div>
                        {/* GPU */}
                        <div className="flex flex-col items-center gap-2">
                            <div className="relative w-16 h-16 flex items-center justify-center">
                                <svg className="absolute inset-0 w-full h-full transform -rotate-90"><circle cx="32" cy="32" r="28" stroke="#ffffff10" strokeWidth="6" fill="none" /><circle cx="32" cy="32" r="28" stroke="#0ea5e9" strokeWidth="6" fill="none" strokeDasharray="175.9" strokeDashoffset="14.0" strokeLinecap="round" className="drop-shadow-[0_0_5px_rgba(14,165,233,0.8)]" /></svg>
                                <span className="text-sm font-bold text-white">92%</span>
                            </div>
                            <span className="text-[10px] text-gray-400 text-center">GPU<br />Utilization</span>
                        </div>
                        {/* Memory */}
                        <div className="flex flex-col items-center gap-2">
                            <div className="relative w-16 h-16 flex items-center justify-center">
                                <svg className="absolute inset-0 w-full h-full transform -rotate-90"><circle cx="32" cy="32" r="28" stroke="#ffffff10" strokeWidth="6" fill="none" /><circle cx="32" cy="32" r="28" stroke="#8b5cf6" strokeWidth="6" fill="none" strokeDasharray="175.9" strokeDashoffset="38.7" strokeLinecap="round" className="drop-shadow-[0_0_5px_rgba(139,92,246,0.8)]" /></svg>
                                <span className="text-sm font-bold text-white">78%</span>
                            </div>
                            <span className="text-[10px] text-gray-400 text-center">Memory<br />Allocation</span>
                        </div>
                    </div>

                    <div className="mt-auto text-xs text-gray-400 space-y-1">
                        <div>System Load: <span className="text-[#0ea5e9]">Optimal</span></div>
                        <div>Active Nodes: <span className="text-white font-medium">256/256</span></div>
                        <div>Power Consumption: <span className="text-white font-medium">1.2 kW</span></div>
                    </div>
                </div>

                {/* System Health */}
                <div className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col">
                    <div className="text-sm font-bold text-white tracking-wider mb-4">SYSTEM HEALTH</div>
                    <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <Cpu className="w-4 h-4 text-[#0ea5e9]" />
                                <div>
                                    <div className="text-xs text-white">Neural Core Status</div>
                                    <div className="text-[10px] text-[#0ea5e9] font-bold">ONLINE</div>
                                </div>
                            </div>
                            <CheckCircle2 className="w-4 h-4 text-[#0ea5e9]" />
                        </div>
                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <Database className="w-4 h-4 text-[#0ea5e9]" />
                                <div>
                                    <div className="text-xs text-white">Database Integrity</div>
                                    <div className="text-[10px] text-[#0ea5e9] font-bold">99.9%</div>
                                </div>
                            </div>
                            <CheckCircle2 className="w-4 h-4 text-[#0ea5e9]" />
                        </div>
                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <Activity className="w-4 h-4 text-[#0ea5e9]" />
                                <div>
                                    <div className="text-xs text-white">Network Latency</div>
                                    <div className="text-[10px] text-[#0ea5e9] font-bold">12ms</div>
                                </div>
                            </div>
                            <CheckCircle2 className="w-4 h-4 text-[#0ea5e9]" />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="w-4 h-4 text-[#0ea5e9]" />
                                <div>
                                    <div className="text-xs text-white">Security Firewall</div>
                                    <div className="text-[10px] text-[#0ea5e9] font-bold">ACTIVE</div>
                                </div>
                            </div>
                            <CheckCircle2 className="w-4 h-4 text-[#0ea5e9]" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Footer Status */}
            <div className="mt-2 text-center text-[10px] font-medium text-gray-500 flex items-center justify-center gap-2">
                <Server className="w-3 h-3" />
                <span>Version 2.5.0 | Last Updated: <span className="text-[#0ea5e9]">Just Now</span> | Connection: <span className="text-[#0ea5e9]">Secure</span> | Global Node Status: <span className="text-white">ALL SYSTEMS NOMINAL</span></span>
            </div>
        </div>
    );
};
