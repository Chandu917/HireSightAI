import { useState, useEffect, startTransition, Suspense, lazy } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AuthPage } from './pages/AuthPage'
import { LandingPage } from './pages/LandingPage'
import { Dashboard } from './components/Dashboard'
import { ToastProvider, Toast, ToastType } from './components/Toast'
import { Sidebar } from './components/Sidebar'
import { Navbar } from './components/Navbar'
const ProfilePage = lazy(() => import('./components/ProfilePage').then(m => ({ default: m.ProfilePage })))
const SettingsPage = lazy(() => import('./components/SettingsPage').then(m => ({ default: m.SettingsPage })))

// ─── Authenticated App Shell ──────────────────────────────────────────────────
function AuthenticatedApp() {
    const [activeTab, setActiveTabState] = useState(() => localStorage.getItem('hs_active_tab') || 'overview')
    const setActiveTab = (tab: string) => { localStorage.setItem('hs_active_tab', tab); startTransition(() => setActiveTabState(tab)); }

    useEffect(() => {
        const handleNav = (e: Event) => {
            setActiveTab((e as CustomEvent).detail);
        };
        window.addEventListener('hs-navigate', handleNav);
        return () => window.removeEventListener('hs-navigate', handleNav);
    }, []);

    return (
        <div className="app-shell bl-shell">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="main-content-wrapper">
                <Navbar onNavigate={setActiveTab} activeTab={activeTab} />
                <div className="page-content">
                    <Suspense fallback={<div className="p-6 text-sm text-gray-400">Loading…</div>}>
                        {activeTab === 'profile' ? <ProfilePage /> :
                            activeTab === 'settings' ? <SettingsPage /> :
                                <Dashboard activeTab={activeTab} />}
                    </Suspense>
                </div>
            </div>
        </div>
    )
}

// ─── Root Controller ──────────────────────────────────────────────────────────
function AppContent() {
    const { isAuthenticated } = useAuth()
    const [showAuth, setShowAuthState] = useState(() => sessionStorage.getItem('hs_show_auth') === '1')
    const setShowAuth = (v: boolean) => { sessionStorage.setItem('hs_show_auth', v ? '1' : '0'); setShowAuthState(v); }

    if (isAuthenticated) return <AuthenticatedApp />
    if (showAuth) return <AuthPage />
    return <LandingPage onGetStarted={() => setShowAuth(true)} />
}

// ─── Toast Bridge ─────────────────────────────────────────────────────────────
function App() {
    return (
        <AuthProvider>
            <ToastProvider>
                <AppContent />
            </ToastProvider>
        </AuthProvider>
    )
}

export default App
