import React, { useState } from 'react';
import { Upload, ArrowUpRight, Loader } from 'lucide-react';
import { motion } from 'framer-motion';
import api, { isDemoMode } from '../../api/client';
import { keywordCheck, loadDemoScans, saveDemoScan } from '../../api/demoScans';
import { toastBus } from '../Toast';

export const ResumeStudio = () => {
    const [file, setFile] = useState<File | null>(null);
    const [jd, setJd] = useState('');
    const [loading, setLoading] = useState(false);
    const [resumeText, setResumeText] = useState('');
    const [result, setResult] = useState<any>(null);
    const totalScans = isDemoMode() ? loadDemoScans().length : null;

    const handleAnalyze = async () => {
        if (!jd.trim() || (!file && !resumeText.trim())) {
            toastBus.error("Add a job description and your resume text (or a .txt resume).");
            return;
        }
        if (isDemoMode()) {
            // Demo workspace: transparent in-browser keyword check, saved locally.
            let text = resumeText.trim();
            if (!text && file) {
                if (/\.(txt|md)$/i.test(file.name)) text = await file.text();
                else { toastBus.error('Demo workspace cannot read PDF/DOCX yet — paste your resume text below.'); return; }
            }
            const check = keywordCheck(text, jd);
            if (!check.words.length) { toastBus.error('Paste a fuller job description first.'); return; }
            saveDemoScan({ job_role: 'Resume Studio keyword check', overall_score: check.score,
                breakdown: { semantic_match: check.score, skill_match: check.score, keyword_relevance: check.score },
                matched_skills: check.matched, missing_skills: check.missing, timestamp: new Date().toISOString() });
            setResult(check);
            toastBus.success(`Check complete: ${check.matched.length} of ${check.words.length} keywords matched (${check.score}%).`);
            return;
        }
        if (!file) { toastBus.error('Please provide a resume file.'); return; }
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
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C6A66B]/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#7796C9]/20 rounded-full blur-[100px] pointer-events-none" />

            {/* Main Glass Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card w-[800px] p-10 rounded-3xl relative z-10 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col items-center backdrop-blur-3xl bg-[#090A0D]/60"
            >
                {/* Header */}
                <h1 className="text-4xl font-extrabold text-white mb-4 glow-text tracking-tight text-center">
                    Resume Studio
                </h1>
                <p className="text-gray-300 text-center text-sm max-w-xl mx-auto mb-10 leading-relaxed font-medium">
                    BLACKLABEL Resume Studio — a transparent keyword check against the job description. Demo results are saved only in this browser.
                </p>

                {/* Split Content Area */}
                <div className="flex gap-6 w-full mb-8 relative">
                    {/* Floating total scans badge - relative to the right edge */}
                    <div className="absolute -right-32 top-1/2 -translate-y-1/2 glass-card rounded-2xl p-4 flex flex-col items-center justify-center w-28 h-28 border border-white/10 shadow-[0_0_30px_rgba(198,166,107,0.15)] bg-[#090A0D]/80">
                        <div className="flex items-center justify-end w-full absolute top-3 right-3 text-[#7796C9]">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                        <div className="text-3xl font-bold text-white mb-1">{totalScans ?? "—"}</div>
                        <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Total Scans</div>
                    </div>

                    {/* Upload Box (Left) */}
                    <div className="flex-1 rounded-2xl border-2 border-dashed border-[#C6A66B]/40 bg-[#15171D]/50 relative overflow-hidden group hover:border-[#C6A66B] transition-colors flex flex-col items-center justify-center p-8 marching-ants-glow cursor-pointer h-64 shadow-[inset_0_0_20px_rgba(198,166,107,0.1)]">
                        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20" accept=".pdf,.docx,.txt,.md" />
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:10px_10px]" />

                        <button className="relative z-10 px-6 py-2 rounded-lg border border-white/20 text-white font-medium bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2 mb-4 backdrop-blur-md">
                            {file ? 'Change File' : 'Choose File'} <Upload className="w-4 h-4" />
                        </button>
                        <div className="text-sm text-center font-medium relative z-10 max-w-[150px] truncate w-full">
                            {file ? <span className="text-[#7796C9] ">{file.name}</span> : <span className="text-gray-400">Drop resume file — or paste text below</span>}
                        </div>
                    </div>

                    {/* Job Description Box (Right) */}
                    <div className="flex-1 rounded-2xl border border-white/10 bg-[#15171D]/80 p-6 flex flex-col shadow-[inset_0_0_20px_rgba(198,166,107,0.05)] h-64 z-20 relative">
                        <textarea
                            value={jd}
                            onChange={(e) => setJd(e.target.value)}
                            className="w-full h-full bg-transparent resize-none outline-none text-sm text-gray-300 placeholder-gray-500 font-medium leading-relaxed relative z-20 custom-scrollbar"
                            placeholder="Paste the full target job description here..."
                        />
                    </div>
                </div>

                <textarea value={resumeText} onChange={(e) => setResumeText(e.target.value)} rows={4}
                    className="w-full mb-6 rounded-2xl border border-[#2E323E] bg-[#15171D] p-4 text-sm text-gray-200 placeholder-gray-500 outline-none focus:border-[#C6A66B]/70 resize-none"
                    placeholder="Paste your resume text here (required in demo workspace for PDF/DOCX)" />
                {result && (
                    <div className="w-full mb-6 rounded-2xl border border-[#2E323E] bg-[#111319] p-5 text-left">
                        <div className="flex items-baseline gap-3"><span className="text-4xl font-bold text-[#5AC8A5]">{result.score}%</span><span className="text-sm text-gray-400">{result.matched.length} of {result.words.length} JD keywords found in your resume</span></div>
                        <p className="text-xs tracking-[0.18em] text-[#5AC8A5] font-bold mt-4 mb-2">MATCHED</p>
                        <p className="text-sm text-gray-300 leading-relaxed">{result.matched.join(' · ') || 'None yet'}</p>
                        <p className="text-xs tracking-[0.18em] text-[#C6A66B] font-bold mt-4 mb-2">MISSING — ONLY ADD IF YOU CAN DEMONSTRATE IT</p>
                        <p className="text-sm text-gray-300 leading-relaxed">{result.missing.join(' · ') || 'None'}</p>
                        <button onClick={() => window.dispatchEvent(new CustomEvent('hs-navigate', { detail: 'dashboard' }))} className="mt-5 text-sm font-bold text-[#C6A66B]">View on dashboard →</button>
                    </div>
                )}
                {/* Big Action Button */}
                <button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="w-full h-14 rounded-xl bg-[#C6A66B] hover:bg-[#D8BC84] text-[#090A0D] font-semibold text-lg flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(198,166,107,0.5)] hover:shadow-[0_0_50px_rgba(198,166,107,0.8)] transition-shadow relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        {loading ? <><Loader className="w-5 h-5 animate-spin" /> Checking...</> : <>Run keyword check <ArrowUpRight className="w-5 h-5" /></>}
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
            </motion.div>
        </div>
    );
};
