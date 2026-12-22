import React, { useEffect, useState } from 'react';
import { Upload, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import api, { isDemoMode } from '../../api/client';
import { loadDemoScans } from '../../api/demoScans';
import { toastBus } from '../Toast';


export const DashboardHome = () => {
    const [scans, setScans] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchScans = async () => {
            if (isDemoMode()) { setScans(loadDemoScans()); setLoading(false); return; }
            try {
                const res = await api.get('/scans');
                setScans(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchScans();
    }, []);

    const latestScan = scans.length > 0 ? scans[0] : null;
    const overallScore = latestScan ? latestScan.overall_score : 0;

    // Only real checks run in this workspace — no invented trend/benchmarks.
    const matchData = [...scans].reverse().map((s: any) => ({ val: s.overall_score || 0 }));
    const skillData = [
        { name: 'Semantic', val1: latestScan?.breakdown?.semantic_match || 0 },
        { name: 'Skills', val1: latestScan?.breakdown?.skill_match || 0 },
        { name: 'Keywords', val1: latestScan?.breakdown?.keyword_relevance || 0 },
    ];
    const matchedCount = latestScan?.matched_skills?.length ?? null;
    const missingCount = latestScan?.missing_skills?.length ?? null;

    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (overallScore / 100) * circumference;

    return (
        <div className="flex flex-col gap-6 h-full max-w-7xl mx-auto w-full">
            {/* Top Bar */}
            <div className="glass-card flex items-center h-16 px-6 font-semibold text-xl rounded-xl glow-text text-white">
                Dashboard Overview<span className="ml-3 text-[10px] tracking-[0.24em] text-[#C6A66B] font-bold">BLACKLABEL · DEMO WORKSPACE</span>
            </div>

            {/* Quick Navigation Area */}
            <div className="glass-card p-6 rounded-xl flex-shrink-0 cursor-pointer hover:bg-white/5 transition-colors border border-[#7796C9]/30 shadow-[inset_0_0_20px_rgba(198,166,107,0.1)]" onClick={() => window.dispatchEvent(new CustomEvent('hs-navigate', { detail: 'overview' }))}>
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white mb-1">Ready for a new analysis?</h2>
                        <p className="text-sm text-gray-400">Run a transparent keyword check in Resume Studio. Your result is saved in this browser and shown here — nothing is invented.</p>
                    </div>
                    <button className="px-6 py-2 rounded-lg bg-[#C6A66B] text-[#090A0D] font-bold hover:bg-[#D8BC84]">
                        Go to Resume Studio →
                    </button>
                </div>
            </div>

            {/* Three Data Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-shrink-0">
                {/* Match Score */}
                <div className="glass-card p-5 rounded-xl flex flex-col items-center relative overflow-hidden group">
                    <div className="w-full text-sm font-medium text-gray-300 mb-4">{latestScan ? <>Latest Resume Match Score<br /><span className="text-xs text-gray-500">Your most recent check in this workspace</span></> : <>No check yet<br /><span className="text-xs text-gray-500">Run Resume Studio to see your real score here</span></>}</div>

                    <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="56" stroke="rgba(198,166,107,0.1)" strokeWidth="8" fill="none" />
                            <circle cx="64" cy="64" r="56" stroke="#5AC8A5" strokeWidth="8" fill="none" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" className="drop-shadow-[0_0_8px_rgba(198,166,107,0.8)] transition-all duration-1000" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white glow-text">{overallScore}%</div>
                    </div>

                    <div className="w-full h-12 absolute bottom-0 left-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={matchData}>
                                <defs>
                                    <linearGradient id="matchGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#5AC8A5" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#5AC8A5" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area isAnimationActive={false} type="monotone" dataKey="val" stroke="#5AC8A5" fill="url(#matchGrad)" strokeWidth={2} />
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
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: '#090A0D', border: '1px solid rgba(198,166,107,0.2)' }} />
                                <Bar isAnimationActive={false} dataKey="val1" fill="#7796C9" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Keyword coverage — real counts only */}
                <div className="glass-card p-5 rounded-xl flex flex-col">
                    <div className="text-sm font-medium text-gray-300 mb-4">Keyword Coverage</div>
                    {latestScan && matchedCount !== null ? (
                        <div className="flex-1 flex flex-col justify-center gap-4">
                            <div className="flex items-end gap-2"><span className="text-5xl font-bold text-[#5AC8A5]">{matchedCount}</span><span className="text-gray-400 mb-1">matched</span><span className="text-5xl font-bold text-[#C6A66B] ml-4">{missingCount}</span><span className="text-gray-400 mb-1">missing</span></div>
                            <div className="h-2 rounded-full bg-[#252832] overflow-hidden flex"><i className="block h-full bg-[#5AC8A5]" style={{ width: `${overallScore}%` }} /><i className="block h-full bg-[#C6A66B]" style={{ width: `${100 - overallScore}%` }} /></div>
                            <p className="text-xs text-gray-500 leading-relaxed">From your latest check. Only add a missing keyword if you can demonstrate it in an interview.</p>
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center text-sm text-gray-500 leading-relaxed">Empty for now — no sample salary or invented market data. Your matched / missing keyword counts will appear after your first check.</div>
                    )}
                </div>
            </div>

            {/* Recent Activities */}
            <div className="glass-card rounded-xl flex-1 flex flex-col p-5 overflow-hidden">
                <div className="text-sm font-medium text-gray-300 mb-4">Recent Activities (Scans)</div>
                {loading ? (
                    <div className="flex items-center justify-center flex-1 text-gray-500">Loading your workspace...</div>
                ) : (
                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                        {scans.length === 0 && <div className="text-gray-500 text-sm leading-relaxed">No checks yet in this demo workspace. Go to Resume Studio, paste a job description and your resume text, and your real result will be saved here.</div>}
                        {scans.map((scan: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#7796C9]/10 flex items-center justify-center border border-[#7796C9]/30">
                                        <Activity className="w-5 h-5 text-[#7796C9]" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-white mb-1">{scan.job_role || 'Candidate Evaluation'}</div>
                                        <div className="text-xs text-[#7796C9] font-bold">Match: {scan.overall_score}%</div>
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
