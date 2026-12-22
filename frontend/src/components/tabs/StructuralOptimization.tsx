import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, PlusCircle, Mic, Settings, Loader } from 'lucide-react';
import { toastBus } from '../Toast';

export const StructuralOptimization = () => {
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [optimizationLevel, setOptimizationLevel] = useState(45); // Start at 45% (Before)
    const [isOptimized, setIsOptimized] = useState(false);

    const handleOptimize = () => {
        setIsOptimizing(true);
        toastBus.success("Initiating neural structural analysis...");

        // Animate slider up to 98%
        let current = 45;
        const interval = setInterval(() => {
            current += 2;
            if (current >= 98) {
                current = 98;
                clearInterval(interval);
                setIsOptimizing(false);
                setIsOptimized(true);
                toastBus.success("Optimization complete! Executive layout applied.");
            }
            setOptimizationLevel(current);
        }, 50);
    };

    return (
        <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full p-2 md:p-6 gap-6 relative">
            <div className="flex items-center justify-between z-10">
                <h1 className="text-3xl font-bold text-white tracking-wide glow-text">Structural Optimization</h1>
                {/* Close/Settings button placeholder */}
            </div>

            <div className={`flex flex-1 gap-6 relative z-10 min-h-0 transition-all duration-1000 ${isOptimizing ? 'opacity-80' : 'opacity-100'}`}>

                {/* Left Column: Before */}
                <div className="flex-1 flex flex-col gap-4 max-w-[400px]">
                    <div className="flex justify-between items-center px-2">
                        <span className="text-lg font-bold text-white">Before</span>
                        <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-medium tracking-wide">Original Layout</div>
                    </div>

                    <div className={`flex-1 glass-card rounded-2xl p-6 overflow-y-auto custom-scrollbar transition-all duration-1000 ${isOptimized ? 'opacity-30 contrast-75' : 'opacity-80'} bg-[#1e1e1e] border-none shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]`}>
                        <div className="text-[9px] text-gray-400 font-sans leading-relaxed">
                            <h2 className="text-2xl text-gray-200 mb-1">John Hartna</h2>
                            <p className="mb-4">Townplanner - 123-456-6271 - john@domain.com</p>

                            <h3 className="font-bold text-gray-300 mb-1 border-b border-gray-600 pb-1">Experience</h3>
                            <div className="mb-3">
                                <b className="text-gray-200">Work Experience</b><br />
                                <i className="text-gray-500">2018 - Jan 2020</i>
                                <ul className="list-disc pl-3 mt-1 space-y-1">
                                    <li>Spearheaded stronger results-oriented language key.</li>
                                    <li>Optimised to omited mentioing segments.</li>
                                    <li>Quantified achievements to estimation impact.</li>
                                </ul>
                            </div>

                            <h3 className="font-bold text-gray-300 mb-1 border-b border-gray-600 pb-1 mt-4">Skills</h3>
                            <div className="grid grid-cols-2 gap-2 mt-2">
                                <div>• English</div>
                                <div>• Consultation</div>
                                <div>• Engineering</div>
                                <div>• Economic</div>
                            </div>

                            <h3 className="font-bold text-gray-300 mb-1 border-b border-gray-600 pb-1 mt-4">Education</h3>
                            <p className="mt-1"><b className="text-gray-200">High School</b><br />University, 2023</p>

                            <h3 className="font-bold text-gray-300 mb-1 border-b border-gray-600 pb-1 mt-4">Summary</h3>
                            <p className="mt-1 text-justify">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                        </div>
                    </div>
                </div>

                {/* Center: Slider */}
                <div className="flex flex-col justify-center items-center px-4 relative z-20">
                    <div className="w-12 h-[300px] glass-card rounded-full flex flex-col items-center py-4 border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)] bg-[#090A0D] overflow-hidden">
                        <div className="w-1.5 flex-1 bg-white/10 rounded-full relative">
                            {/* Inner active track */}
                            <div className="absolute bottom-0 w-full bg-gradient-to-t from-[#C6A66B] to-[#7796C9] rounded-full shadow-[0_0_15px_rgba(14,165,233,0.8)] transition-all ease-linear" style={{ height: `${optimizationLevel}%` }} />
                            {/* Slider Thumb */}
                            <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white shadow-[0_0_15px_white] transition-all ease-linear" style={{ bottom: `calc(${optimizationLevel}% - 8px)` }} />
                        </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 -rotate-90 text-[10px] text-white font-bold tracking-widest pointer-events-none drop-shadow-md whitespace-nowrap">
                        Level: <span className="text-[#7796C9]">{optimizationLevel}%</span>
                    </div>
                </div>

                {/* Right Column: After */}
                <div className="flex-2 flex flex-col gap-4 flex-[1.5]">
                    <div className="flex justify-between items-center px-2">
                        <span className="text-lg font-bold text-white">After</span>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium tracking-wide transition-colors ${isOptimized ? 'bg-[#7796C9]/20 border border-[#7796C9]/50 text-[#7796C9] shadow-[0_0_15px_rgba(14,165,233,0.3)]' : 'bg-white/5 border border-white/10 text-gray-500'}`}>Optimized Layout</div>
                    </div>

                    {/* The optimized layout cards */}
                    <div className={`flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2 pb-20 transition-all duration-1000 ${isOptimized ? 'opacity-100 translate-x-0 blur-none' : 'opacity-20 translate-x-4 blur-sm grayscale'}`}>

                        <div>
                            <div className="text-sm font-bold text-white mb-2 tracking-wide px-2">Summary</div>
                            <div className="glass-card-neon p-4 rounded-xl">
                                <h3 className="text-[#7796C9] text-xs font-bold mb-2 uppercase">Executive Summary</h3>
                                <p className="text-xs text-gray-300 leading-relaxed">
                                    Streamlined professional narrative to optimize and alterative documentation and professional engagements.
                                </p>
                            </div>
                        </div>

                        <div>
                            <div className="text-sm font-bold text-white mb-2 tracking-wide px-2 mt-4">Experience</div>
                            <div className="glass-card-neon p-4 rounded-xl border-[#7796C9] shadow-[0_0_30px_rgba(14,165,233,0.2)]">
                                <h3 className="text-[#7796C9] text-xs font-bold mb-2 uppercase">Work Experience</h3>
                                <ul className="text-xs text-white leading-relaxed space-y-2 list-disc pl-4 marker:text-[#7796C9]">
                                    <li><strong className="text-white">Spearheaded</strong> to project positive ecosystem development.</li>
                                    <li><strong className="text-white">Optimized</strong> to ensure successful implementation strategies and metrics impact.</li>
                                    <li><strong className="text-white">Quantified achievements</strong> to estimation and achievements.</li>
                                </ul>
                            </div>
                        </div>

                        <div>
                            <div className="text-sm font-bold text-white mb-2 tracking-wide px-2 mt-4">Skills</div>
                            <div className="glass-card-neon p-4 rounded-xl">
                                <h3 className="text-[#7796C9] text-xs font-bold mb-2 uppercase">Core Competencies</h3>
                                <p className="text-xs text-gray-300 leading-relaxed">
                                    Streamlined professional narrative to comprehensive providing community, and optimization matrix.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Far Right Sidebar: Neural Suggestions */}
                <div className="w-[280px] glass-card rounded-2xl p-5 border border-white/5 flex flex-col gap-4 shadow-xl">
                    <h2 className="text-lg font-bold text-white glow-text mb-2">Neural<br />Suggestions</h2>

                    <div className={`glass-card rounded-xl p-4 border transition-all cursor-pointer group shadow-[inset_0_0_20px_rgba(14,165,233,0.05)] ${isOptimized ? 'border-[#7796C9]/50 bg-[#7796C9]/5' : 'border-[#7796C9]/20 hover:bg-white/5'}`}>
                        <Brain className={`w-5 h-5 mb-2 transition-all ${isOptimized ? 'text-[#7796C9] drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]' : 'text-gray-400 group-hover:text-[#7796C9]'}`} />
                        <h4 className="text-xs font-bold text-white mb-1">Action Verbs</h4>
                        <p className="text-[10px] text-gray-400">Use stronger, results-oriented language.</p>
                    </div>

                    <div className={`glass-card rounded-xl p-4 border transition-all cursor-pointer group shadow-[inset_0_0_20px_rgba(14,165,233,0.05)] ${isOptimized ? 'border-[#7796C9]/50 bg-[#7796C9]/5' : 'border-[#7796C9]/20 hover:bg-white/5'}`}>
                        <Settings className={`w-5 h-5 mb-2 transition-all ${isOptimized ? 'text-[#7796C9] drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]' : 'text-gray-400 group-hover:text-[#7796C9]'}`} />
                        <h4 className="text-xs font-bold text-white mb-1">Quantify Achievements</h4>
                        <p className="text-[10px] text-gray-400">Add numbers and metrics to impact.</p>
                    </div>

                    <div className={`glass-card rounded-xl p-4 border transition-all cursor-pointer group shadow-[inset_0_0_20px_rgba(14,165,233,0.05)] ${isOptimized ? 'border-[#7796C9]/50 bg-[#7796C9]/5' : 'border-[#7796C9]/20 hover:bg-white/5'}`}>
                        <PlusCircle className={`w-5 h-5 mb-2 transition-all ${isOptimized ? 'text-[#7796C9] drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]' : 'text-gray-400 group-hover:text-[#7796C9]'}`} />
                        <h4 className="text-xs font-bold text-white mb-1">Keyword Integration</h4>
                        <p className="text-[10px] text-gray-400">Align with job descriptions.</p>
                    </div>

                    <div className={`glass-card rounded-xl p-4 border transition-all cursor-pointer group shadow-[inset_0_0_20px_rgba(14,165,233,0.05)] ${isOptimized ? 'border-[#7796C9]/50 bg-[#7796C9]/5' : 'border-[#7796C9]/20 hover:bg-white/5'}`}>
                        <Mic className={`w-5 h-5 mb-2 transition-all ${isOptimized ? 'text-[#7796C9] drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]' : 'text-gray-400 group-hover:text-[#7796C9]'}`} />
                        <h4 className="text-xs font-bold text-white mb-1">Clarity & Conciseness</h4>
                        <p className="text-[10px] text-gray-400">Remove passive voice.</p>
                    </div>
                </div>

            </div>

            {/* Bottom Floating Action Button */}
            {!isOptimized && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
                    <button
                        onClick={handleOptimize}
                        disabled={isOptimizing}
                        className="px-8 py-3 rounded-full bg-gradient-to-r from-[#7796C9] to-[#3b82f6] text-white font-bold text-sm shadow-[0_0_30px_rgba(14,165,233,0.6)] hover:shadow-[0_0_50px_rgba(14,165,233,0.8)] transition-all transform hover:-translate-y-1 relative overflow-hidden group border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            {isOptimizing ? <Loader className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                            {isOptimizing ? "Re-structuring..." : "Apply Optimizations"}
                        </span>
                        <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full -translate-x-full transition-transform duration-500 skew-x-12" />
                    </button>
                </div>
            )}

        </div>
    );
};
