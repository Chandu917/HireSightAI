import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, MoreHorizontal, Loader } from 'lucide-react';
import { toastBus } from '../Toast'; // Assuming you have this defined as in other tabs

export const CareerChat = () => {
    const [messages, setMessages] = useState([
        { role: 'ai', text: 'Analyzing candidate profiles and market data... How can I assist you with your career progression or hiring needs today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom of chat
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');
        setIsTyping(true);

        // Mock AI Response
        setTimeout(() => {
            const aiResponses = [
                "Based on the latest neural extraction, I recommend emphasizing your cloud architecture skills more prominently.",
                "I've analyzed the job market. Fintech roles currently prioritize Python and system design. Let's optimize your summary.",
                "That's a great question. ATS systems scan for exact keyword matches. I suggest incorporating 'Agile Methodology'.",
                "Processing... Your structural format looks good, but your executive summary could be stronger.",
                "I can certainly help with that. Let's initiate a full semantic review of your recent experiences."
            ];
            const randomReply = aiResponses[Math.floor(Math.random() * aiResponses.length)];

            setMessages(prev => [...prev, { role: 'ai', text: randomReply }]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="flex h-full w-full max-w-5xl mx-auto items-center justify-center gap-6 relative p-4">

            {/* Background Atmosphere */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0ea5e9]/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Left Panel: Chat Interface */}
            <div className="flex-[1.5] max-w-[500px] h-[500px] glass-card rounded-2xl flex flex-col border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-[#0a0f25]/80 relative z-10">

                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0ea5e9] to-[#8b5cf6] flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.4)]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                                <polyline points="2 17 12 22 22 17"></polyline>
                                <polyline points="2 12 12 17 22 12"></polyline>
                            </svg>
                        </div>
                        <span className="text-white font-bold tracking-wide">HireSight AI</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                            <MessageSquare className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Chat Area */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-4">

                    <div className="flex flex-col gap-4">
                        {messages.map((msg, i) => (
                            <div key={i} className={`glass-card rounded-xl p-4 border relative ${msg.role === 'ai' ? 'border-[#0ea5e9]/40 bg-[#0ea5e9]/5 shadow-[inset_0_0_20px_rgba(14,165,233,0.1)]' : 'border-[#8b5cf6]/40 bg-[#8b5cf6]/5 shadow-[inset_0_0_20px_rgba(139,92,246,0.1)] self-end max-w-[85%]'}`}>
                                {msg.role === 'ai' && <div className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-[2px] h-10 bg-[#0ea5e9] rounded-r-full shadow-[0_0_10px_#0ea5e9]" />}
                                {msg.role === 'user' && <div className="absolute -right-[1px] top-1/2 -translate-y-1/2 w-[2px] h-10 bg-[#8b5cf6] rounded-l-full shadow-[0_0_10px_#8b5cf6]" />}

                                <p className="text-sm font-medium mb-1 leading-relaxed tracking-wide text-white">
                                    <span className={`${msg.role === 'ai' ? 'text-[#0ea5e9]' : 'text-[#8b5cf6]'} font-bold mr-2 uppercase block mb-1 text-xs`}>
                                        {msg.role === 'ai' ? 'HIRESIGHT AI:' : 'USER:'}
                                    </span>
                                    {msg.text}
                                </p>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="glass-card rounded-xl p-4 border border-[#0ea5e9]/40 bg-[#0ea5e9]/5 shadow-[inset_0_0_20px_rgba(14,165,233,0.1)] relative max-w-[85%] self-start flex items-center gap-2">
                                <div className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-[2px] h-10 bg-[#0ea5e9] rounded-r-full shadow-[0_0_10px_#0ea5e9]" />
                                <span className="text-[#0ea5e9] font-bold text-xs uppercase">HIRESIGHT AI:</span>
                                <Loader className="w-4 h-4 text-[#0ea5e9] animate-spin" />
                            </div>
                        )}
                    </div>

                </div>

                {/* Input Area */}
                <div className="p-4 pt-2">
                    <div className="relative">
                        <div className="absolute top-0 bottom-0 left-4 flex items-center pointer-events-none text-[#0ea5e9] animate-pulse">|</div>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="w-full bg-white/5 border border-white/10 rounded-xl h-12 pl-8 pr-12 text-sm text-white placeholder-gray-500 outline-none focus:border-[#0ea5e9]/50 focus:bg-[#0ea5e9]/10 transition-all font-medium"
                            placeholder="Ask me anything..."
                        />
                        <button onClick={handleSend} disabled={!input.trim()} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-gray-300 hover:bg-white/20 hover:text-white transition-colors disabled:opacity-50">
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel: Context Panel */}
            <div className="flex-1 max-w-[350px] h-[500px] glass-card rounded-2xl flex flex-col items-center justify-center border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-[#0a0f25]/60 relative overflow-hidden z-10">
                <div className="absolute top-6 left-6 text-sm font-bold text-white tracking-wide">Context Panel</div>

                {/* CSS 3D Sphere/Network representation */}
                <div className="relative w-48 h-48 mt-8">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-[#0ea5e9]/20 blur-[40px] rounded-full pointer-events-none" />

                    {/* Sphere Lines */}
                    <div className="absolute inset-4 rounded-full border border-[#0ea5e9]/30 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] rotate-45" />
                    <div className="absolute inset-4 rounded-full border border-[#0ea5e9]/30 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] -rotate-45" />
                    <div className={`absolute inset-2 md:inset-6 rounded-full border border-[#0ea5e9]/40 ${isTyping ? 'animate-[spin_2s_linear_infinite]' : 'animate-[spin_10s_linear_infinite]'}`} />
                    <div className="absolute inset-0 rounded-full border-2 border-[#0ea5e9]/20" />

                    {/* Nodes */}
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white]" />
                    <div className="absolute top-3/4 right-1/4 w-3 h-3 rounded-full bg-[#0ea5e9] shadow-[0_0_15px_#0ea5e9]" />
                    <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_white]" />
                    <div className="absolute top-3/4 left-1/2 w-2 h-2 rounded-full bg-[#c084fc] shadow-[0_0_15px_#c084fc]" />

                    {/* Connecting Lines */}
                    <div className="absolute top-[30%] left-[30%] w-[50%] h-[1px] bg-gradient-to-r from-white to-[#0ea5e9] rotate-45 transform-origin-left opacity-30" />
                    <div className="absolute top-[75%] right-[25%] w-[40%] h-[1px] bg-gradient-to-r from-[#0ea5e9] to-[#c084fc] -rotate-12 transform-origin-right opacity-40" />
                </div>
            </div>

        </div>
    );
};
