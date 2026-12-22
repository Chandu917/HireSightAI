import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Lock, Mail, Zap, ArrowRight, Shield, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api, { apiConfigured } from '../api/client'
import { demoLogin, demoSignup, demoResetPassword } from '../api/localAuth'

// ── Floating recruitment particles in background ──────────────────────────────
const FLOATERS = [
    { text: 'ATS Score: 91%', x: 5, y: 12, delay: 0 },
    { text: 'Senior SDE · Google', x: 78, y: 8, delay: 0.4 },
    { text: 'Skill Match: 87%', x: 60, y: 25, delay: 0.9 },
    { text: 'Resume Parsed ✓', x: 15, y: 65, delay: 0.2 },
    { text: 'ML Engineer · Meta', x: 82, y: 60, delay: 0.7 },
    { text: 'Keyword Density: 92%', x: 3, y: 40, delay: 1.2 },
    { text: 'Interview Ready ✓', x: 70, y: 80, delay: 0.5 },
    { text: 'Backend Eng · Stripe', x: 40, y: 88, delay: 1.5 },
    { text: 'Gap: Docker, K8s', x: 88, y: 40, delay: 0.3 },
    { text: 'AI/ML Role · OpenAI', x: 25, y: 20, delay: 1.0 },
    { text: 'Score +12 pts ↑', x: 55, y: 50, delay: 0.6 },
    { text: 'Data Eng · Razorpay', x: 10, y: 80, delay: 1.8 },
]

function RecruitmentBackground() {
    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
            {/* Radial glow */}
            <div style={{
                position: 'absolute', top: -200, left: -200, width: 700, height: 700, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(198,166,107,0.08), transparent 70%)'
            }} />
            <div style={{
                position: 'absolute', bottom: -150, right: -100, width: 500, height: 500, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(198,166,107,0.06), transparent 70%)'
            }} />

            {/* Floating pills */}
            {FLOATERS.map((f, i) => (
                <motion.div
                    key={i}
                    style={{
                        position: 'absolute',
                        left: `${f.x}%`,
                        top: `${f.y}%`,
                        whiteSpace: 'nowrap',
                        fontSize: 11,
                        fontWeight: 600,
                        color: 'rgba(148,163,184,0.5)',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: 9999,
                        padding: '5px 12px',
                        backdropFilter: 'blur(6px)',
                        letterSpacing: '0.02em',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: [0, 0.7, 0.7, 0], y: [20, 0, -8, -20] }}
                    transition={{
                        duration: 7 + (i % 3),
                        repeat: Infinity,
                        delay: f.delay + i * 0.15,
                        ease: 'easeInOut',
                    }}
                />
            ))}

            {/* Subtle grid lines */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
            }} />
        </div>
    )
}

// ─────────────────────────────────────────────────────────────────────────────
export function AuthPage() {
    const { login } = useAuth()
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [fullName, setFullName] = useState('')
    const [showPwd, setShowPwd] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [successMsg, setSuccessMsg] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setSuccessMsg(null)

        try {
            if (!apiConfigured) {
                // No backend deployed/configured: clear local demo access.
                // No email confirmation exists in this mode — signup gives
                // immediate access, login verifies the same browser account.
                const user = isLogin
                    ? await demoLogin(email, password)
                    : await demoSignup(email, password, fullName)
                login('demo-local', user)
                return
            }
            const doLogin = async () => {
                const formData = new URLSearchParams()
                formData.append('username', email.trim().toLowerCase())
                formData.append('password', password)
                const res = await api.post('/auth/login', formData, {
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
                })
                login(res.data.access_token, { email: email.trim().toLowerCase(), full_name: fullName || undefined })
            }
            if (isLogin) {
                await doLogin()
            } else {
                await api.post('/auth/signup', {
                    email: email.trim().toLowerCase(),
                    password,
                    full_name: fullName || email.split('@')[0]
                })
                // Backend sends no confirmation email — sign in immediately
                // instead of leaving the new account with no access.
                await doLogin()
            }
        } catch (err: any) {
            setError(
                err.response?.data?.detail ||
                (err.code === 'ERR_NETWORK' || !err.response && err.request
                    ? 'Cannot reach the HireSight server. Please try again shortly.'
                    : err.message) ||
                'Authentication failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const switchMode = (toLogin: boolean) => {
        setIsLogin(toLogin)
        setError(null)
        setSuccessMsg(null)
    }

    const inputWrap = (
        id: string,
        label: string,
        type: string,
        value: string,
        onChange: (v: string) => void,
        icon: React.ReactNode,
        placeholder: string,
        suffix?: React.ReactNode
    ) => (
        <div style={{ marginBottom: 20 }}>
            <label htmlFor={id} style={{
                display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8',
                marginBottom: 7, letterSpacing: '0.04em'
            }}>{label}</label>
            <div style={{
                display: 'flex', alignItems: 'center',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12, overflow: 'hidden',
                transition: 'border-color 0.2s, box-shadow 0.2s'
            }}>
                <span style={{ paddingLeft: 14, color: '#475569', flexShrink: 0, display: 'flex', alignItems: 'center' }}>{icon}</span>
                <input
                    id={id}
                    type={type}
                    required
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    placeholder={placeholder}
                    onFocus={e => {
                        const wrap = e.currentTarget.parentElement!
                        wrap.style.borderColor = 'rgba(198,166,107,0.6)'
                        wrap.style.boxShadow = '0 0 0 3px rgba(198,166,107,0.12)'
                    }}
                    onBlur={e => {
                        const wrap = e.currentTarget.parentElement!
                        wrap.style.borderColor = 'rgba(255,255,255,0.1)'
                        wrap.style.boxShadow = 'none'
                    }}
                    style={{
                        flex: 1, background: 'transparent', border: 'none', outline: 'none',
                        padding: '13px 12px', color: '#fff', fontSize: 14, fontFamily: 'inherit'
                    }}
                />
                {suffix}
            </div>
        </div>
    )

    return (
        <div style={{
            minHeight: '100vh', background: 'linear-gradient(90deg,#090A0D 0 45%,#15171D 45% 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', overflow: 'hidden', padding: '24px'
        }}>
            <RecruitmentBackground />

            <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                    width: '100%', maxWidth: 460, position: 'relative', zIndex: 1,
                    background: 'rgba(255,255,255,0.045)',
                    backdropFilter: 'blur(32px)',
                    WebkitBackdropFilter: 'blur(32px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 20,
                    boxShadow: '0 30px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)',
                    padding: 40
                }}>

                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 36 }}>
                    <div style={{
                        fontSize: 22, fontWeight: 900, color: '#fff',
                        lineHeight: 1, userSelect: 'none'
                    }}>H</div>
                    <span style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>
                        HireSight{' '}
                        <span style={{
                            background: 'linear-gradient(135deg,#C6A66B,#7796C9)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text', letterSpacing: '0.04em'
                        }}>AI</span>
                    </span>
                </div>

                {/* Header */}
                <div style={{ marginBottom: 28 }}>
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#C6A66B', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 8 }}>
                        {isLogin ? 'BLACKLABEL · Welcome back' : 'Get started free'}
                    </p>
                    <h2 style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.15, color: '#fff', marginBottom: 10, letterSpacing: -0.5 }}>
                        {isLogin ? 'A clearer perspective begins here' : 'Create Your Account'}
                    </h2>
                    <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.55 }}>
                        {isLogin
                            ? 'Sign in to your private career intelligence workspace.'
                            : 'Start analyzing your resume against any job in seconds.'}
                    </p>
                </div>

                {/* Tab switcher */}
                <div style={{
                    display: 'flex', background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12,
                    padding: 4, marginBottom: 28, gap: 4
                }}>
                    {(['Sign In', 'Sign Up'] as const).map((label, i) => {
                        const active = isLogin === (i === 0)
                        return (
                            <button key={label} type="button" onClick={() => switchMode(i === 0)}
                                style={{
                                    flex: 1, padding: '9px 0', borderRadius: 9, fontSize: 13, fontWeight: 700,
                                    border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                                    background: active ? 'linear-gradient(135deg,#C6A66B,#8A6D3B)' : 'transparent',
                                    color: active ? '#fff' : '#64748b',
                                    boxShadow: active ? '0 0 16px rgba(198,166,107,0.3)' : 'none',
                                    transition: 'all 0.25s ease'
                                }}>
                                {label}
                            </button>
                        )
                    })}
                </div>

                {/* Form */}
                <AnimatePresence mode="wait">
                    <motion.form key={isLogin ? 'login' : 'signup'}
                        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}
                        onSubmit={handleSubmit}
                        autoComplete="off">

                        {!isLogin && inputWrap('fullName', 'Full Name', 'text', fullName, setFullName,
                            <User size={16} />, 'Your full name'
                        )}

                        <div style={{ marginBottom: 20 }}>
                            <label htmlFor="email" style={{
                                display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8',
                                marginBottom: 7, letterSpacing: '0.04em'
                            }}>Email</label>
                            <div style={{
                                display: 'flex', alignItems: 'center',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: 12, overflow: 'hidden',
                                transition: 'border-color 0.2s, box-shadow 0.2s'
                            }}>
                                <span style={{ paddingLeft: 14, color: '#475569', flexShrink: 0, display: 'flex', alignItems: 'center' }}><Mail size={16} /></span>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="off"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    onFocus={e => {
                                        const wrap = e.currentTarget.parentElement!
                                        wrap.style.borderColor = 'rgba(198,166,107,0.6)'
                                        wrap.style.boxShadow = '0 0 0 3px rgba(198,166,107,0.12)'
                                    }}
                                    onBlur={e => {
                                        const wrap = e.currentTarget.parentElement!
                                        wrap.style.borderColor = 'rgba(255,255,255,0.1)'
                                        wrap.style.boxShadow = 'none'
                                    }}
                                    style={{
                                        flex: 1, background: 'transparent', border: 'none', outline: 'none',
                                        padding: '13px 12px', color: '#fff', fontSize: 14, fontFamily: 'inherit'
                                    }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <label htmlFor="password" style={{
                                display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8',
                                marginBottom: 7, letterSpacing: '0.04em'
                            }}>Password</label>
                            <div style={{
                                display: 'flex', alignItems: 'center',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: 12, overflow: 'hidden',
                                transition: 'border-color 0.2s, box-shadow 0.2s'
                            }}>
                                <span style={{ paddingLeft: 14, color: '#475569', flexShrink: 0, display: 'flex', alignItems: 'center' }}><Lock size={16} /></span>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPwd ? 'text' : 'password'}
                                    required
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    onFocus={e => {
                                        const wrap = e.currentTarget.parentElement!
                                        wrap.style.borderColor = 'rgba(198,166,107,0.6)'
                                        wrap.style.boxShadow = '0 0 0 3px rgba(198,166,107,0.12)'
                                    }}
                                    onBlur={e => {
                                        const wrap = e.currentTarget.parentElement!
                                        wrap.style.borderColor = 'rgba(255,255,255,0.1)'
                                        wrap.style.boxShadow = 'none'
                                    }}
                                    style={{
                                        flex: 1, background: 'transparent', border: 'none', outline: 'none',
                                        padding: '13px 12px', color: '#fff', fontSize: 14, fontFamily: 'inherit'
                                    }}
                                />
                                <button type="button" onClick={() => setShowPwd(!showPwd)}
                                    style={{
                                        background: 'transparent', border: 'none',
                                        padding: '0 12px', cursor: 'pointer', color: '#475569',
                                        display: 'flex', alignItems: 'center'
                                    }}>
                                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        {isLogin && (
                            <div style={{ textAlign: 'right', marginTop: -12, marginBottom: 20 }}>
                                <a href="#" onClick={e => { e.preventDefault(); setError('Demo workspace: type a new password above, sign in, then use "Reset demo password & sign in".'); }} style={{ fontSize: 12, color: '#C6A66B', textDecoration: 'none', fontWeight: 500 }}
                                    onMouseEnter={e => (e.currentTarget.style.opacity = '0.75')}
                                    onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                                    Forgot password?
                                </a>
                            </div>
                        )}

                        {/* Success */}
                        {successMsg && (
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                style={{ color: '#34D399', fontSize: 13, marginBottom: 14, textAlign: 'center', fontWeight: 600 }}>
                                ✓ {successMsg}
                            </motion.p>
                        )}

                        {/* Error */}
                        {error && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                style={{ marginBottom: 14, textAlign: 'center' }}>
                                <p style={{ color: '#F87171', fontSize: 13 }}>{error}</p>
                                {!apiConfigured && isLogin && email && password && (
                                    <button type="button"
                                        onClick={async () => { const user = await demoResetPassword(email, password); login('demo-local', user); }}
                                        style={{ marginTop: 8, background: 'none', border: '1px solid rgba(198,166,107,0.5)', borderRadius: 9999, padding: '6px 14px', color: '#C6A66B', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', fontSize: 12 }}>
                                        Reset demo password &amp; sign in
                                    </button>
                                )}
                            </motion.div>
                        )}

                        {/* Submit */}
                        <motion.button type="submit" disabled={loading}
                            whileHover={{ scale: 1.03, boxShadow: '0 0 50px rgba(198,166,107,0.65)' }}
                            whileTap={{ scale: 0.97 }}
                            style={{
                                width: '100%', padding: '14px 0', borderRadius: 12, marginTop: 4,
                                background: 'linear-gradient(135deg,#C6A66B,#8A6D3B)',
                                color: '#fff', fontSize: 15, fontWeight: 800,
                                border: 'none', cursor: loading ? 'default' : 'pointer', fontFamily: 'inherit',
                                boxShadow: '0 0 28px rgba(198,166,107,0.4)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                opacity: loading ? 0.75 : 1, transition: 'opacity 0.2s'
                            }}>
                            {loading ? (
                                <motion.div animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                                    style={{
                                        width: 18, height: 18, borderRadius: '50%',
                                        border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff'
                                    }} />
                            ) : (
                                <>
                                    <Zap size={16} />
                                    {isLogin ? 'Sign In' : 'Create Account'}
                                    <ArrowRight size={15} />
                                </>
                            )}
                        </motion.button>
                    </motion.form>
                </AnimatePresence>

                {/* Switch mode */}
                <p style={{ marginTop: 28, textAlign: 'center', fontSize: 13, color: '#64748b' }}>
                    {isLogin ? "Don't have an account? " : 'Already have an account? '}
                    <button type="button" onClick={() => switchMode(!isLogin)}
                        style={{ background: 'none', border: 'none', color: '#C6A66B', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13 }}>
                        {isLogin ? 'Create one' : 'Sign in'}
                    </button>
                </p>

                {!apiConfigured && (
                    <p style={{ marginTop: 16, textAlign: 'center', fontSize: 12, color: '#C6A66B', lineHeight: 1.5 }}>
                        Demo workspace: account is saved in this browser only.
                        No confirmation email — sign in or sign up and you are in immediately. You stay signed in across refresh and tabs.
                    </p>
                )}

                {/* Security note */}
                <p style={{ marginTop: 20, textAlign: 'center', fontSize: 11, color: '#334155', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 5 }}>
                    <Shield size={11} style={{ color: '#475569' }} />
                    Encrypted · Resume never stored · Secure authentication
                </p>
            </motion.div>
        </div>
    )
}
