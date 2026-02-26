import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// We will create these next
import { DashboardHome } from './tabs/DashboardHome';
import { ResumeStudio } from './tabs/ResumeStudio';
import { AtsAnalysis } from './tabs/AtsAnalysis';
import { IntelligenceMatrix } from './tabs/IntelligenceMatrix';
import { StructuralOptimization } from './tabs/StructuralOptimization';
import { ActivityLog } from './tabs/ActivityLog';
import { CareerChat } from './tabs/CareerChat';

interface DashboardProps {
    activeTab: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ activeTab }) => {
    // Basic route matching to sub components
    const renderComponent = () => {
        switch (activeTab) {
            case 'dashboard':
                return <DashboardHome />;
            case 'overview': // Overview was Resume Studio
                return <ResumeStudio />;
            case 'ats-score':
                return <AtsAnalysis />;
            case 'insights':
                return <IntelligenceMatrix />;
            case 'ats-optimization':
                return <StructuralOptimization />;
            case 'scans':
                return <ActivityLog />;
            case 'chat':
                return <CareerChat />;
            default:
                return (
                    <div className="flex h-full items-center justify-center text-gray-400">
                        <div className="text-center">
                            <h2 className="text-2xl mb-4 text-white glow-text">Work in Progress</h2>
                            <p>This module is currently being calibrated.</p>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="w-full h-full relative p-2 md:p-6 lg:p-8">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                >
                    {renderComponent()}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};
