import React, { useState } from 'react';
import { Upload, ArrowUpRight, Loader } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../api/client';
import { toastBus } from '../Toast';

export const ResumeStudio = () => {
    const [file, setFile] = useState<File | null>(null);
    const [jd, setJd] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        if (!file || !jd) {
            toastBus.error("Please provide both a resume and a job description.");
            return;
        }
        setLoading(true);
        const formData = new FormData();
        formData.append('jd', jd);
        formData.append('file', file);
        try {
            await api.post('/evaluate', formData);
            toastBus.success("Intelligence extraction complete.");
            window.dispatchEvent(new CustomEvent('hs-navigate', { detail: 'dashboard' }));
        } catch (err: any) {
            const detail = err.response?.data?.detail;
            const msg = typeof detail === 'string' ? detail :
                (detail ? JSON.stringify(detail) : err.message || "Extradimensional interference detected. Try again.");
            toastBus.error(typeof detail === 'string' ? detail : "Validation Error in form data");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center h-full w-full relative">
            {/* Massive Glowing Neon Bulb behind the card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6366f1]/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#0ea5e9]/20 rounded-full blur-[100px] pointer-events-none" />

            {/* Main Glass Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card w-[800px] p-10 rounded-3xl relative z-10 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col items-center backdrop-blur-3xl bg-[#030614]/60"
            >
                {/* Header */}
                <h1 className="text-4xl font-extrabold text-white mb-4 glow-text tracking-tight text-center">
                    Resume Studio
                </h1>
                <p className="text-gray-300 text-center text-sm max-w-xl mx-auto mb-10 leading-relaxed font-medium">
                    Execute deep neural extraction to benchmark your professional credentials against the 2026 enterprise intelligence matrix.
                </p>

                {/* Split Content Area */}
                <div className="flex gap-6 w-full mb-8 relative">
                    {/* Floating total scans badge - relative to the right edge */}
                    <div className="absolute -right-32 top-1/2 -translate-y-1/2 glass-card rounded-2xl p-4 flex flex-col items-center justify-center w-28 h-28 border border-white/10 shadow-[0_0_30px_rgba(14,165,233,0.15)] bg-[#030614]/80">
                        <div className="flex items-center justify-end w-full absolute top-3 right-3 text-[#0ea5e9]">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                        <div className="text-3xl font-bold text-white glow-text mb-1">-</div>
                        <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Total Scans</div>
                    </div>

                    {/* Upload Box (Left) */}
                    <div className="flex-1 rounded-2xl border-2 border-dashed border-[#8b5cf6]/40 bg-[#0a0f25]/50 relative overflow-hidden group hover:border-[#8b5cf6] transition-colors flex flex-col items-center justify-center p-8 marching-ants-glow cursor-pointer h-64 shadow-[inset_0_0_20px_rgba(139,92,246,0.1)]">
                        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20" accept=".pdf,.docx" />
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:10px_10px]" />

                        <button className="relative z-10 px-6 py-2 rounded-lg border border-white/20 text-white font-medium bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2 mb-4 backdrop-blur-md">
                            {file ? 'Change File' : 'Choose File'} <Upload className="w-4 h-4" />
                        </button>
                        <div className="text-sm text-center font-medium relative z-10 max-w-[150px] truncate w-full">
                            {file ? <span className="text-[#0ea5e9] glow-text-blue">{file.name}</span> : <span className="text-gray-400">Drop Resume File / PDF or DOCX format</span>}
                        </div>
                    </div>

                    {/* Job Description Box (Right) */}
                    <div className="flex-1 rounded-2xl border border-white/10 bg-[#0a0f25]/80 p-6 flex flex-col shadow-[inset_0_0_20px_rgba(14,165,233,0.05)] h-64 z-20 relative">
                        <textarea
                            value={jd}
                            onChange={(e) => setJd(e.target.value)}
                            className="w-full h-full bg-transparent resize-none outline-none text-sm text-gray-300 placeholder-gray-500 font-medium leading-relaxed relative z-20 custom-scrollbar"
                            placeholder="Paste the target Job Description here. Our AI will extract key requirements, skills, and qualifications..."
                        />
                    </div>
                </div>

                {/* Big Action Button */}
                <button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="w-full h-14 rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#8b5cf6] text-white font-semibold text-lg flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:shadow-[0_0_50px_rgba(139,92,246,0.8)] transition-shadow relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        {loading ? <><Loader className="w-5 h-5 animate-spin" /> Processing Matrix...</> : <>Run AI Analysis <ArrowUpRight className="w-5 h-5" /></>}
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
            </motion.div>
        </div>
    );
};
