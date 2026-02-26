import React from 'react';
import {
    LayoutDashboard, History, Zap, Settings, User, LogOut,
    BarChart2, MessageSquare, TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toastBus } from './Toast';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const navSections = [
    {
        label: 'Main',
        items: [
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'overview', label: 'Resume Studio', icon: FileTextIcon },
            { id: 'ats-score', label: 'ATS Analysis', icon: TrendingUp },
        ],
    },
    {
        label: 'Intelligence',
        items: [
            { id: 'chat', label: 'AI Chat', icon: MessageSquare },
            { id: 'scans', label: 'Activity Log', icon: History },
            { id: 'insights', label: 'Intelligence Matrix', icon: Zap },
            { id: 'ats-optimization', label: 'Structural Optimization', icon: BarChart2 },
        ],
    },
    {
        label: 'Account',
        items: [
            { id: 'settings', label: 'Settings', icon: Settings },
        ],
    },
];

function FileTextIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" x2="8" y1="13" y2="13" />
            <line x1="16" x2="8" y1="17" y2="17" />
            <line x1="10" x2="8" y1="9" y2="9" />
        </svg>
    )
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const { logout, user } = useAuth();

    const handleLogout = () => {
        logout();
        toastBus.info('You have been signed out successfully.');
    };

    const initials = user?.full_name
        ? user.full_name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
        : user?.email[0]?.toUpperCase() || 'U';

    const displayName = user?.full_name || user?.email?.split('@')[0] || 'User';

    return (
        <aside className="w-64 h-full bg-[#030614]/80 backdrop-blur-xl border-r border-white/5 flex flex-col pt-6 pb-4">
            {/* Logo Header */}
            <div className="px-6 flex items-center gap-3 mb-8">
                <div className="text-[#0ea5e9]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                    </svg>
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">HireSight AI</span>
            </div>

            {/* Navigation Lists */}
            <nav className="flex-1 overflow-y-auto px-4 space-y-6">
                {navSections.map((section) => (
                    <div key={section.label}>
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                            {section.label}
                        </div>
                        <div className="space-y-1">
                            {section.items.map(({ id, label, icon: Icon }) => {
                                const isActive = activeTab === id;
                                return (
                                    <button
                                        key={id}
                                        onClick={() => setActiveTab(id)}
                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${isActive
                                                ? 'bg-[#0ea5e9]/10 text-[#0ea5e9] shadow-[inset_2px_0_0_0_#0ea5e9]'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span className="font-medium text-sm">{label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* User Footer */}
            <div className="px-4 mt-auto pt-4 border-t border-white/5">
                <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#8b5cf6] flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                        {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white truncate">{displayName}</div>
                        <div className="text-xs text-[#0ea5e9]">Pro Account</div>
                    </div>
                    <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-white transition-colors" title="Sign Out">
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </aside>
    );
};
