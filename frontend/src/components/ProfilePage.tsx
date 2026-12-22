import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, Linkedin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api, { isDemoMode } from '../api/client';
import { toastBus } from './Toast';

export const ProfilePage: React.FC = () => {
    const { user, login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        full_name: user?.full_name || '',
        target_role: user?.target_role || 'Software Engineer',
        experience_level: user?.experience_level || 'Fresher',
        linkedin: user?.linkedin || '',
    });

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isDemoMode()) {
                const token = localStorage.getItem('token');
                if (token) login(token, { ...user, ...formData });
                toastBus.success('Profile saved in this demo workspace.');
                return;
            }
            const res = await api.put('/users/update', formData);
            const token = localStorage.getItem('token');
            if (token) login(token, res.data);
            toastBus.success('Identity profile updated.');
        } catch {
            toastBus.error('Profile could not be saved. Try again.');
        } finally {
            setLoading(false);
        }
    };

    const initials = (user?.full_name || user?.email || 'U')
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="page-container space-y-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-white mb-2">Account Identity</h1>
                <p className="text-sm font-medium text-[#9AA0AE]">Manage your system credentials and target career parameters.</p>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-12 gap-8">

                {/* Left Column: Avatar & Summary */}
                <div className="md:col-span-4 space-y-6">
                    <div className="card p-8 text-center flex flex-col items-center">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#C6A66B] to-[#7796C9] flex items-center justify-center text-2xl font-bold text-white mb-4 border-2 border-[#C6A66B]/30 shadow-glow">
                            {initials}
                        </div>
                        <h2 className="text-lg font-bold text-white truncate max-w-full">{user?.full_name || user?.email?.split('@')[0]}</h2>
                        <p className="text-xs font-semibold text-[#9AA0AE] uppercase tracking-widest mt-1">{user?.target_role || 'User Profile'}</p>
                    </div>
                </div>

                {/* Right Column: Settings Form */}
                <div className="md:col-span-8">
                    <div className="card p-8">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 pb-4 border-b border-white/10">Configuration Parameters</h3>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#9AA0AE] uppercase tracking-widest">Full Legal Name</label>
                                    <input
                                        type="text"
                                        value={formData.full_name}
                                        onChange={handleChange('full_name')}
                                        className="input-field"
                                        placeholder="Identification Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#9AA0AE] uppercase tracking-widest">System Email</label>
                                    <input
                                        type="email"
                                        value={user?.email || ''}
                                        disabled
                                        className="input-field opacity-60 cursor-not-allowed"
                                        placeholder="user@domain.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#9AA0AE] uppercase tracking-widest">Target Designation</label>
                                    <input
                                        type="text"
                                        value={formData.target_role}
                                        onChange={handleChange('target_role')}
                                        className="input-field"
                                        placeholder="e.g. Senior Frontend Engineer"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#9AA0AE] uppercase tracking-widest">Seniority Matrix</label>
                                    <select
                                        value={formData.experience_level}
                                        onChange={handleChange('experience_level')}
                                        className="input-field appearance-none"
                                    >
                                        <option value="Fresher">Entry Level (0-1 yrs)</option>
                                        <option value="Junior">Associate (1-3 yrs)</option>
                                        <option value="Intermediate">Mid-Level (3-5 yrs)</option>
                                        <option value="Senior">Principal (5+ yrs)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-[#9AA0AE] uppercase tracking-widest">Professional Graph (LinkedIn)</label>
                                <input
                                    type="text"
                                    value={formData.linkedin}
                                    onChange={handleChange('linkedin')}
                                    className="input-field"
                                    placeholder="https://linkedin.com/in/identifier"
                                />
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary"
                            >
                                {loading ? 'Committing Changes...' : 'Commit Configuration'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </motion.div>
    );
};
