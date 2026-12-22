import React, { useEffect, useState } from 'react';
import { User, Brain, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import api, { isDemoMode } from '../../api/client';
import { loadDemoScans } from '../../api/demoScans';
import { toastBus } from '../Toast';

const SmallLineGraph = ({ color = '#7796C9', score = 50 }) => {
    // Generate some dynamic looking chart data ending at 'score'
    const chartData = Array.from({ length: 8 }).map((_, i) => ({
        val: Math.round((score * i) / 7)
    }));
    return (
        <div className="w-24 h-8 mt-1">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Area isAnimationActive={false} type="monotone" dataKey="val" stroke={color} strokeWidth={2} fill={`url(#grad-${color})`} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const ActivityLog = () => {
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

    return (
        <div className="flex flex-col items-center justify-start h-full max-w-4xl mx-auto w-full relative pt-10 pb-20 overflow-y-auto custom-scrollbar">

            {/* Background Grid & Glow */}
            <div className="fixed inset-0 pointer-events-none z-0" style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
            }} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#5AC8A5]/20 rounded-full blur-[150px] pointer-events-none z-0" />

            {/* Central Timeline Line */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10 z-0">
                {/* Glowing dot moving (CSS simulation) */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-1.5 h-12 bg-gradient-to-b from-transparent via-[#5AC8A5] to-transparent rounded-full animate-pulse blur-[1px] shadow-[0_0_15px_rgba(90,200,165,1)]" />
            </div>

            <div className="relative z-10 w-full flex flex-col gap-12 mt-10">
                {loading && <div className="text-center text-gray-500 w-full">Loading temporal intelligence logs...</div>}
                {!loading && scans.length === 0 && <div className="text-center text-gray-500 w-full">No activity found. Run a scan in Resume Studio.</div>}

                {scans.map((scan, idx) => {
                    const isLeft = idx % 2 === 0;
                    return (
                        <div key={idx} className={`w-full flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
                            <div className={`w-[calc(50%-40px)] flex ${isLeft ? 'justify-end' : 'justify-start'}`}>
                                <div className="glass-card rounded-2xl p-4 border border-white/5 w-64 shadow-[0_0_20px_rgba(90,200,165,0.1)] hover:shadow-[0_0_30px_rgba(90,200,165,0.3)] transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex-1 truncate pr-2">
                                            <h4 className="text-white font-bold text-sm truncate" title={scan.job_role}>{scan.job_role || 'Candidate Review'}</h4>
                                            <p className="text-[10px] text-gray-400">{new Date(scan.timestamp).toLocaleString()}</p>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                                            {isLeft ? <User className="w-4 h-4 text-gray-300" /> : <Brain className="w-4 h-4 text-gray-300" />}
                                        </div>
                                    </div>
                                    <div className="flex items-end justify-between">
                                        <div>
                                            <p className="text-[10px] text-gray-400 tracking-wide mb-1">Match Score</p>
                                            <h3 className="text-2xl font-black text-white glow-text tracking-tighter">{scan.overall_score}%</h3>
                                        </div>
                                        <SmallLineGraph color="#5AC8A5" score={scan.overall_score} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
