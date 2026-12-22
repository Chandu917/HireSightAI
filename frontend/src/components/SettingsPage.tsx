import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Key, Eye, EyeOff, Bell, Brain, Trash2, Lock } from 'lucide-react';
import { toastBus } from './Toast';
import { isDemoMode } from '../api/client';
import { demoChangePassword } from '../api/localAuth';
import { useAuth } from '../context/AuthContext';

interface ToggleSwitchProps {
    enabled: boolean;
    onToggle: () => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ enabled, onToggle }) => (
    <button
        type="button"
        onClick={onToggle}
        className={`toggle ${enabled ? 'bg-[#C6A66B]' : 'bg-white/10'}`}
    >
        <div className={`toggle-thumb ${enabled ? 'translate-x-5' : ''}`} />
    </button>
);

interface SettingRowProps {
    icon: React.ReactNode;
    title: string;
    desc: string;
    control: React.ReactNode;
}

const SettingRow: React.FC<SettingRowProps> = ({ icon, title, desc, control }) => (
    <div className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
        <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#9AA0AE] flex-shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-[#8B909C] mt-0.5">{desc}</p>
            </div>
        </div>
        <div className="flex-shrink-0 ml-4">{control}</div>
    </div>
);

export const SettingsPage: React.FC = () => {
    const { user } = useAuth();
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [currentPw, setCurrentPw] = useState('');
    const [newPw, setNewPw] = useState('');
    const [aiEnabled, setAiEnabled] = useState(true);
    const [notifications, setNotifications] = useState(true);

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPw.length < 8) {
            toastBus.error('Password must be at least 8 characters.');
            return;
        }
        if (isDemoMode()) {
            try {
                await demoChangePassword(user?.email || '', currentPw, newPw);
                toastBus.success('Demo workspace password updated in this browser.');
            } catch (err: any) {
                toastBus.error(err?.message || 'Password could not be updated.');
                return;
            }
        } else {
            toastBus.info('Password change needs the connected backend account.');
            return;
        }
        setCurrentPw('');
        setNewPw('');
    };

    return (
        <div className="p-8 max-w-[1200px] mx-auto space-y-8">
            <div className="mb-2 text-center md:text-left">
                <h1 className="text-[32px] font-bold tracking-tight text-white mb-2">Settings</h1>
                <p className="text-base text-[#8B909C]">BLACKLABEL workspace preferences and security. Demo data stays in this browser.</p>
            </div>

            {/* Account Security */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-[#15171D] border border-white/10 rounded-xl p-8">
                <h3 className="text-base font-semibold text-white mb-6">Account Security</h3>

                <form onSubmit={handlePasswordChange} className="max-w-md space-y-5">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-[#D6D9E0]">Current Password</label>
                        <div className="relative">
                            <input
                                type={showCurrent ? 'text' : 'password'}
                                value={currentPw}
                                onChange={(e) => setCurrentPw(e.target.value)}
                                className="w-full bg-[#15171D] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#C6A66B] focus:outline-none focus:ring-1 focus:ring-[#C6A66B]/40 transition-all pr-12"
                                placeholder="Enter current password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrent(!showCurrent)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9AA0AE] hover:text-white"
                            >
                                {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-[#D6D9E0]">New Password</label>
                        <div className="relative">
                            <input
                                type={showNew ? 'text' : 'password'}
                                value={newPw}
                                onChange={(e) => setNewPw(e.target.value)}
                                className="w-full bg-[#15171D] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#C6A66B] focus:outline-none focus:ring-1 focus:ring-[#C6A66B]/40 transition-all pr-12"
                                placeholder="Min. 8 characters"
                            />
                            <button
                                type="button"
                                onClick={() => setShowNew(!showNew)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9AA0AE] hover:text-white"
                            >
                                {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="bg-gradient-to-r from-[#C6A66B] to-[#A98A52] text-white hover:from-[#D8BC84] hover:to-[#C6A66B] px-6 py-2.5 rounded-lg text-sm font-medium transition-all shadow-lg shadow-black/30 ">
                        Update Password
                    </button>
                </form>
            </motion.div>

            {/* Preferences */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#15171D] border border-white/10 rounded-xl p-8">
                <h3 className="text-base font-semibold text-white mb-2">Preferences</h3>

                <div className="divide-y divide-white/10">
                    <SettingRow
                        icon={<Brain size={18} />}
                        title="AI-Powered Suggestions"
                        desc="Enable deep contextual analysis and career recommendations."
                        control={<ToggleSwitch enabled={aiEnabled} onToggle={() => setAiEnabled(!aiEnabled)} />}
                    />
                    <SettingRow
                        icon={<Bell size={18} />}
                        title="Email Notifications"
                        desc="Get notified when your scan results are ready."
                        control={<ToggleSwitch enabled={notifications} onToggle={() => setNotifications(!notifications)} />}
                    />
                </div>
            </motion.div>
        </div>
    );
};
