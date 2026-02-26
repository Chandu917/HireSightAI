import React, { useEffect, useState } from 'react';
import { Upload, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import api from '../../api/client';
import { toastBus } from '../Toast';

const salaryData = [
    { km: '200', val: 100 },
    { km: '300', val: 200 },
    { km: '400', val: 150 },
    { km: '500', val: 500 }, // High
    { km: '600', val: 300 },
];

export const DashboardHome = () => {
    const [scans, setScans] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchScans = async () => {
            try {
                const res = await api.get('/scans');
                setScans(res.data);
            } catch (err) {
                console.error(err);
                toastBus.error("Failed to fetch dashboard data");
            } finally {
                setLoading(false);
            }
        };
        fetchScans();
    }, []);

    const latestScan = scans.length > 0 ? scans[0] : null;
    const overallScore = latestScan ? latestScan.overall_score : 0;

    // Create animated match data ending on actual score
    const matchData = Array.from({ length: 14 }).map((_, i) => ({
        val: i === 13 ? overallScore : Math.max(0, overallScore - 40 + Math.random() * 40)
    }));

    const skillData = [
        { name: 'Semantic', val1: latestScan?.breakdown?.semantic_match || 0, val2: 50, val3: 30 },
        { name: 'Skills', val1: latestScan?.breakdown?.skill_match || 0, val2: 70, val3: 20 },
        { name: 'Keywords', val1: latestScan?.breakdown?.keyword_relevance || 0, val2: 45, val3: 80 },
    ];

    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (overallScore / 100) * circumference;

    return (
        <div className="flex flex-col gap-6 h-full max-w-7xl mx-auto w-full">
            {/* Top Bar */}
            <div className="glass-card flex items-center h-16 px-6 font-semibold text-xl rounded-xl glow-text text-white">
                Dashboard Overview
            </div>

            {/* Quick Navigation Area */}
            <div className="glass-card p-6 rounded-xl flex-shrink-0 cursor-pointer hover:bg-white/5 transition-colors border border-[#0ea5e9]/30 shadow-[inset_0_0_20px_rgba(14,165,233,0.1)]" onClick={() => window.dispatchEvent(new CustomEvent('hs-navigate', { detail: 'overview' }))}>
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white mb-1">Ready for a new analysis?</h2>
                        <p className="text-sm text-gray-400">Head over to the Resume Studio to run a deep neural extraction against a new Job Description.</p>
                    </div>
                    <button className="px-6 py-2 rounded-lg bg-[#0ea5e9] text-white font-bold shadow-[0_0_15px_rgba(14,165,233,0.5)]">
                        Go to Resume Studio →
                    </button>
                </div>
            </div>

            {/* Three Data Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-shrink-0">
                {/* Match Score */}
                <div className="glass-card p-5 rounded-xl flex flex-col items-center relative overflow-hidden group">
                    <div className="w-full text-sm font-medium text-gray-300 mb-4">Latest Resume Match Score<br /><span className="text-xs text-gray-500">Based on recent scan</span></div>

                    <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="56" stroke="rgba(14,165,233,0.1)" strokeWidth="8" fill="none" />
                            <circle cx="64" cy="64" r="56" stroke="#0ea5e9" strokeWidth="8" fill="none" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" className="drop-shadow-[0_0_8px_rgba(14,165,233,0.8)] transition-all duration-1000" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white glow-text">{overallScore}%</div>
                    </div>

                    <div className="w-full h-12 absolute bottom-0 left-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={matchData}>
                                <defs>
                                    <linearGradient id="matchGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area type="monotone" dataKey="val" stroke="#0ea5e9" fill="url(#matchGrad)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Skill Gap */}
                <div className="glass-card p-5 rounded-xl flex flex-col">
                    <div className="text-sm font-medium text-gray-300 mb-4">Skill Match Breakdown</div>
                    <div className="flex-1 min-h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={skillData} barSize={8}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} domain={[0, 100]} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: '#040814', border: '1px solid rgba(14,165,233,0.2)' }} />
                                <Bar dataKey="val1" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="val2" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="val3" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Market Salary */}
                <div className="glass-card p-5 rounded-xl flex flex-col">
                    <div className="text-sm font-medium text-gray-300 mb-4">Market Salary Insights</div>
                    <div className="flex-1 min-h-[160px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salaryData} margin={{ top: 20 }}>
                                <defs>
                                    <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="km" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} tickFormatter={(v) => `$${v}M`} />
                                <Tooltip cursor={false} contentStyle={{ background: '#040814', border: '1px solid rgba(14,165,233,0.2)' }} />
                                <Area type="monotone" dataKey="val" stroke="#0ea5e9" strokeWidth={3} fill="url(#salaryGrad)" activeDot={{ r: 6, fill: '#fff', stroke: '#0ea5e9', strokeWidth: 3 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                        <div className="absolute top-[20%] right-[30%] bg-[#0a0f25]/80 border border-white/10 text-white text-xs px-2 py-1 rounded">
                            <div className="text-gray-400 text-[10px]">High</div>
                            <div className="font-bold">$14.00K</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activities */}
            <div className="glass-card rounded-xl flex-1 flex flex-col p-5 overflow-hidden">
                <div className="text-sm font-medium text-gray-300 mb-4">Recent Activities (Scans)</div>
                {loading ? (
                    <div className="flex items-center justify-center flex-1 text-gray-500">Loading intelligence logs...</div>
                ) : (
                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                        {scans.length === 0 && <div className="text-gray-500 text-sm">No analysis scans found.</div>}
                        {scans.map((scan: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#0ea5e9]/10 flex items-center justify-center border border-[#0ea5e9]/30">
                                        <Activity className="w-5 h-5 text-[#0ea5e9]" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-white mb-1">{scan.job_role || 'Candidate Evaluation'}</div>
                                        <div className="text-xs text-[#0ea5e9] font-bold">Match: {scan.overall_score}%</div>
                                    </div>
                                </div>
                                <div className="text-xs text-gray-500">
                                    {new Date(scan.timestamp).toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
