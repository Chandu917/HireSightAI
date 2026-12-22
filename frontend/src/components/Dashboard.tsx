import React, { Suspense, lazy } from 'react';

// Lazy-load each tab so a sidebar click only parses/renders that tab
// (recharts etc. stay out of the initial bundle) — keeps INP low.
const DashboardHome = lazy(() => import('./tabs/DashboardHome').then(m => ({ default: m.DashboardHome })));
const ResumeStudio = lazy(() => import('./tabs/ResumeStudio').then(m => ({ default: m.ResumeStudio })));
const AtsAnalysis = lazy(() => import('./tabs/AtsAnalysis').then(m => ({ default: m.AtsAnalysis })));
const IntelligenceMatrix = lazy(() => import('./tabs/IntelligenceMatrix').then(m => ({ default: m.IntelligenceMatrix })));
const StructuralOptimization = lazy(() => import('./tabs/StructuralOptimization').then(m => ({ default: m.StructuralOptimization })));
const ActivityLog = lazy(() => import('./tabs/ActivityLog').then(m => ({ default: m.ActivityLog })));
const CareerChat = lazy(() => import('./tabs/CareerChat').then(m => ({ default: m.CareerChat })));

interface DashboardProps { activeTab: string; }

export const Dashboard: React.FC<DashboardProps> = ({ activeTab }) => {
    const renderComponent = () => {
        switch (activeTab) {
            case 'dashboard': return <DashboardHome />;
            case 'overview': return <ResumeStudio />;
            case 'ats-score': return <AtsAnalysis />;
            case 'insights': return <IntelligenceMatrix />;
            case 'ats-optimization': return <StructuralOptimization />;
            case 'scans': return <ActivityLog />;
            case 'chat': return <CareerChat />;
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
            <Suspense fallback={<div className="p-6 text-sm text-gray-400">Loading…</div>}>
                {renderComponent()}
            </Suspense>
        </div>
    );
};
