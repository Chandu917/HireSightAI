import React from 'react';
import { Search, Bell } from 'lucide-react';

interface NavbarProps {
    onNavigate: (page: string) => void;
    activeTab: string;
}

export const Navbar: React.FC<NavbarProps> = () => {
    return (
        <header className="h-16 border-b border-white/5 bg-[#030614]/50 backdrop-blur-md flex items-center justify-between px-6 z-20">
            {/* Left - Appears empty as branding is in sidebar now */}
            <div></div>

            {/* Middle - Search */}
            <div className="flex-1 max-w-md relative mx-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                    type="text"
                    placeholder="Search candidates, jobs, or intelligence..."
                    className="w-full h-10 bg-white/5 border border-white/10 rounded-full pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:border-[#0ea5e9]/50 focus:bg-white/10 transition-colors cursor-text outline-none"
                />
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-4">
                <button className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors border border-white/5">
                    <Bell size={18} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#0ea5e9] shadow-[0_0_8px_#0ea5e9]"></span>
                </button>
            </div>
        </header>
    );
};
