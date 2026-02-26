import { motion, AnimatePresence, useInView, useAnimation } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import {
    Zap, CheckCircle, Github, Linkedin, ArrowRight, Star,
    Upload, Brain, Shield, Target, Clock, FileText,
    AlertCircle, Sparkles, Eye, BarChart2, TrendingUp,
    MessageSquare, Building2, Play, Lock, Laptop2
} from 'lucide-react'

const ease = [0.25, 0.1, 0.25, 1] as const

// ─── Animated Counter ─────────────────────────────────────────────────────────
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
    const [val, setVal] = useState(0)
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true })
    useEffect(() => {
        if (!inView) return
        const dur = 1600; const start = performance.now()
        const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1)
            setVal(Math.round((1 - Math.pow(1 - p, 3)) * to))
            if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    }, [inView, to])
    return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

// ─── Score Ring ───────────────────────────────────────────────────────────────
function ScoreRing({ score }: { score: number }) {
    const size = 80; const r = 31; const c = 2 * Math.PI * r
    const ctrl = useAnimation()
    const ref = useRef<SVGCircleElement>(null)
    const inView = useInView(ref as any, { once: true })
    useEffect(() => {
        if (inView) ctrl.start({ strokeDashoffset: c - (score / 100) * c, transition: { duration: 1.3, ease } })
    }, [inView])
    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="7" />
            <motion.circle ref={ref} cx="40" cy="40" r={r} fill="none"
                stroke="url(#ring-grad)" strokeWidth="7" strokeLinecap="round"
                strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={ctrl} />
            <defs>
                <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
            </defs>
        </svg>
    )
}

// ─── Section fade wrapper ─────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = '', style = {} }: { children: React.ReactNode; delay?: number; className?: string; style?: any }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-60px' })
    return (
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay, ease }} className={className} style={style}>
            {children}
        </motion.div>
    )
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon, color, bg, title, desc, badge }: any) {
    return (
        <motion.div whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}
            style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16, padding: '28px', cursor: 'default',
                transition: 'border-color 0.3s'
            }}>
            <div style={{
                width: 44, height: 44, borderRadius: 12, background: bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 16, color
            }}>
                {icon}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 8 }}>{title}</h3>
            <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, marginBottom: 16 }}>{desc}</p>
            <span style={{
                fontSize: 10, fontWeight: 700, color, background: 'rgba(255,255,255,0.05)',
                padding: '4px 10px', borderRadius: 6, textTransform: 'uppercase', letterSpacing: '0.05em'
            }}>✓ {badge}</span>
        </motion.div>
    )
}

// ─── Step Card ────────────────────────────────────────────────────────────────
function StepCard({ n, icon, title, desc, note }: any) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ position: 'relative', display: 'inline-flex', marginBottom: 24 }}>
                <span style={{
                    position: 'absolute', fontSize: 80, fontWeight: 900, color: 'rgba(255,255,255,0.025)',
                    top: '50%', left: '50%', transform: 'translate(-50%,-50%)', userSelect: 'none', letterSpacing: -4
                }}>{n}</span>
                <motion.div whileHover={{ scale: 1.1 }} style={{
                    width: 64, height: 64, borderRadius: 16, background: 'rgba(59,130,246,0.1)',
                    border: '1px solid rgba(59,130,246,0.25)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', color: '#60A5FA', position: 'relative', zIndex: 1
                }}>
                    {icon}
                </motion.div>
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 8 }}>{title}</h3>
            <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, marginBottom: 12, maxWidth: 200, margin: '0 auto 12px' }}>{desc}</p>
            <span className="neon-badge" style={{ fontSize: 10 }}>{note}</span>
        </div>
    )
}

// ─── Testimonial Card ───────────────────────────────────────────────────────
function TestimonialCard({ q, name, role, avatar }: any) {
    return (
        <motion.div whileHover={{ y: -6 }} style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20, padding: 28, cursor: 'default'
        }}>
            <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} style={{ color: '#FBBF24', fill: '#FBBF24' }} />)}
            </div>
            <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>"{q}"</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: 'linear-gradient(135deg,#3B82F6,#6366F1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 800, color: '#fff', flexShrink: 0
                }}>{avatar}</div>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{name}</p>
                    <p style={{ fontSize: 11, color: '#64748b' }}>{role}</p>
                </div>
            </div>
        </motion.div>
    )
}

// ─── Hero Dashboard Card ──────────────────────────────────────────────────────
function HeroCard() {
    const [phase, setPhase] = useState<'analyzing' | 'done'>('analyzing')
    useEffect(() => { const t = setTimeout(() => setPhase('done'), 2200); return () => clearTimeout(t) }, [])

    const bars = [
        { label: 'Semantic Match', value: 84, color: '#3B82F6' },
        { label: 'Skill Coverage', value: 71, color: '#8B5CF6' },
        { label: 'Keyword Density', value: 92, color: '#10B981' },
    ]

    return (
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'relative', maxWidth: 420, width: '100%' }}>
            {/* Soft radial glow */}
            <div style={{
                position: 'absolute', inset: -30, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(99,102,241,0.08), transparent)',
                pointerEvents: 'none'
            }} />
            {/* Card */}
            <div style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(28px)', borderRadius: 24,
                padding: 24, boxShadow: '0 40px 100px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden'
            }}>
                {phase === 'analyzing' && <div className="scan-line" />}

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                    <div>
                        <p style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Live Analysis</p>
                        <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginTop: 2 }}>Senior ML Engineer · Google</p>
                    </div>
                    <AnimatePresence mode="wait">
                        {phase === 'analyzing' ? (
                            <motion.span key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px',
                                    borderRadius: 9999, fontSize: 10, fontWeight: 700, color: '#F59E0B',
                                    background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)'
                                }}>
                                <span style={{ width: 6, height: 6, background: '#F59E0B', borderRadius: '50%', animation: 'ping 1s infinite' }} />
                                ANALYZING
                            </motion.span>
                        ) : (
                            <motion.span key="d" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px',
                                    borderRadius: 9999, fontSize: 10, fontWeight: 700, color: '#10B981',
                                    background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)'
                                }}>
                                <CheckCircle size={10} /> COMPLETE
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>

                {/* Score row */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20,
                    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 14, padding: 14
                }}>
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                        <ScoreRing score={84} />
                        <div style={{
                            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                            alignItems: 'center', justifyContent: 'center'
                        }}>
                            <span style={{ fontSize: 22, fontWeight: 900, color: '#fff', lineHeight: 1 }}>84</span>
                            <span style={{ fontSize: 9, color: '#64748b', fontWeight: 700 }}>/100</span>
                        </div>
                    </div>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 4 }}>Strong ATS Match</p>
                        <p style={{ fontSize: 11, color: '#64748b' }}>2 critical gaps · Top 18%</p>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}
                            style={{ fontSize: 10, color: '#10B981', fontWeight: 700, marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                            <TrendingUp size={10} /> +12 pts from last version
                        </motion.p>
                    </div>
                </div>

                {/* Bars */}
                <div style={{ marginBottom: 16 }}>
                    {bars.map((bar, i) => (
                        <div key={bar.label} style={{ marginBottom: i < bars.length - 1 ? 10 : 0 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                <span style={{ fontSize: 11, color: '#64748b' }}>{bar.label}</span>
                                <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>{bar.value}%</span>
                            </div>
                            <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 9999, overflow: 'hidden' }}>
                                <motion.div style={{ height: '100%', background: bar.color, borderRadius: 9999 }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${bar.value}%` }}
                                    transition={{ delay: 2.0 + i * 0.2, duration: 0.9, ease }} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Skill tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['Python', 'FastAPI', 'PyTorch', 'NLP'].map((s, i) => (
                        <motion.span key={s} className="skill-tag-match" style={{ fontSize: 10 }}
                            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 2.5 + i * 0.08 }}>
                            {s}
                        </motion.span>
                    ))}
                    {['MLOps', 'Kubeflow'].map((s, i) => (
                        <motion.span key={s} className="skill-tag-missing" style={{ fontSize: 10 }}
                            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 2.85 + i * 0.08 }}>
                            {s}
                        </motion.span>
                    ))}
                </div>

                {/* Bottom badge */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.1 }}
                    style={{
                        position: 'absolute', bottom: -18, left: -16,
                        background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)',
                        backdropFilter: 'blur(12px)', borderRadius: 14, padding: '10px 16px',
                        display: 'flex', alignItems: 'center', gap: 8
                    }}>
                    <CheckCircle size={13} style={{ color: '#10B981' }} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#6EE7B7' }}>Feedback ready in 2.3s</span>
                </motion.div>

                {/* Zap badge */}
                <motion.div
                    style={{
                        position: 'absolute', top: -14, right: -14, width: 52, height: 52,
                        borderRadius: 14, background: 'linear-gradient(135deg,#3B82F6,#6366F1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 24px rgba(59,130,246,0.6)'
                    }}
                    animate={{ boxShadow: ['0 0 24px rgba(59,130,246,0.5)', '0 0 44px rgba(99,102,241,0.8)', '0 0 24px rgba(59,130,246,0.5)'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
                    <Zap size={20} style={{ color: '#fff' }} />
                </motion.div>
            </div>
        </motion.div>
    )
}

// ─── MAIN LANDING PAGE ────────────────────────────────────────────────────────
export function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
    const [scrolled, setScrolled] = useState(false)
    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', fn, { passive: true })
        return () => window.removeEventListener('scroll', fn)
    }, [])

    const features = [
        { icon: <Target size={20} />, color: '#60A5FA', bg: 'rgba(59,130,246,0.12)', title: 'Exact ATS Score', desc: 'Precise numerical score before you even click apply. No more guessing.', badge: '84/100 avg after optimization' },
        { icon: <Brain size={20} />, color: '#A78BFA', bg: 'rgba(139,92,246,0.12)', title: 'Semantic NLP Engine', desc: 'Powered by Sentence‑BERT transformers. Real contextual understanding, not keyword stuffing.', badge: 'Transformer‑based accuracy' },
        { icon: <Zap size={20} />, color: '#FBBF24', bg: 'rgba(245,158,11,0.12)', title: 'Skill Gap Detection', desc: 'Prioritized missing skills with an actionable learning roadmap for your target role.', badge: 'Avg 4 gaps per scan' },
        { icon: <FileText size={20} />, color: '#34D399', bg: 'rgba(16,185,129,0.12)', title: 'Resume Builder & Optimization', desc: 'AI‑driven suggestions to restructure and rewrite for maximum ATS pass‑through.', badge: '3× more callbacks' },
        { icon: <MessageSquare size={20} />, color: '#22D3EE', bg: 'rgba(6,182,212,0.12)', title: 'Interview Chat Assistant', desc: 'Practice role‑specific interview questions with an AI that adapts to your JD.', badge: 'Role‑adapted Q&A' },
        { icon: <AlertCircle size={20} />, color: '#FB923C', bg: 'rgba(249,115,22,0.12)', title: 'ATS Red Flag Detection', desc: 'Detect invisible formatting errors that cause auto‑rejection before a human reads your resume.', badge: 'Formatting audit engine' },
    ]

    const steps = [
        { n: '01', icon: <Upload size={22} />, title: 'Upload Resume', desc: 'PDF or DOCX. Private. Never stored.', note: 'PDF & DOCX · Max 10MB' },
        { n: '02', icon: <Brain size={22} />, title: 'Paste Job Description', desc: 'Any company, any role. Full JD gives sharper results.', note: 'Any job description' },
        { n: '03', icon: <BarChart2 size={22} />, title: 'Get AI Score & Insights', desc: 'ATS score, skill gaps, keyword analysis, improvement plan.', note: 'Results in under 3 seconds' },
    ]

    const testimonials = [
        { q: 'I was applying to 20+ jobs with zero callbacks. HireSight gave me a 41/100 score. After fixing the gaps, I got 3 interviews in 2 weeks.', name: 'Arjun K.', role: 'SDE Intern → Full‑Time at Juspay', avatar: 'A' },
        { q: 'The skill‑gap feature was a game‑changer. Added Docker and LangChain after the roadmap — got shortlisted at 2 startups immediately.', name: 'Priya M.', role: 'ML Fresher → AI Engineer at Sarvam', avatar: 'P' },
        { q: 'No other tool gives the semantic match score. This is the kind of analysis big companies use internally. Finally democratized for job seekers.', name: 'Rohit S.', role: 'Backend Engineer at Razorpay', avatar: 'R' },
    ]

    const stats = [
        { to: 12400, suffix: '+', label: 'Resumes Analyzed' },
        { to: 92, suffix: '%', label: 'Match Accuracy' },
        { to: 3, suffix: 's', label: 'Analysis Speed' },
        { to: 2800, suffix: '+', label: 'Jobs Cracked' },
    ]

    return (
        <div style={{ minHeight: '100vh', background: '#0B1220', color: '#fff', overflowX: 'hidden' }}>

            {/* Ambient blobs */}
            <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
                <div className="animate-blob" style={{
                    position: 'absolute', top: -250, right: -150, width: 700, height: 700, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)'
                }} />
                <div className="animate-blob-delay" style={{
                    position: 'absolute', bottom: -200, left: -100, width: 500, height: 500, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)'
                }} />
            </div>

            {/* ── NAVBAR ── */}
            <motion.header
                initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
                    background: scrolled ? 'rgba(11,18,32,0.92)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(24px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
                    padding: scrolled ? '13px 0' : '22px 0',
                    transition: 'all 0.3s ease'
                }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* Logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {/* H letter without square background */}
                        <div style={{
                            fontSize: 28, fontWeight: 900, color: '#fff', fontFamily: 'inherit'
                        }}>H</div>
                        <span style={{ fontWeight: 700, fontSize: 17, color: '#fff' }}>HireSight </span>
                        <span style={{
                            fontWeight: 700,
                            fontSize: 17,
                            background: 'linear-gradient(135deg,#3B82F6,#6366F1)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            letterSpacing: '0.03em'
                        }}>AI</span>
                    </div>

                    {/* Nav */}
                    <nav style={{ display: 'flex', alignItems: 'center', gap: 32, fontSize: 14, fontWeight: 500, color: '#94a3b8' }}>
                        {[['Features', '#features'], ['How It Works', '#how-it-works'], ['Success Stories', '#testimonials']].map(([label, href]) => (
                            <a key={label} href={href} style={{ transition: 'color 0.2s' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}>{label}</a>
                        ))}
                        <button onClick={onGetStarted}
                            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 14, fontWeight: 500, fontFamily: 'inherit' }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                            onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}>Login</button>
                        <motion.button onClick={onGetStarted} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                            style={{
                                background: 'linear-gradient(135deg,#2563EB,#4F46E5)', border: 'none',
                                color: '#fff', padding: '9px 20px', borderRadius: 9999, fontSize: 13,
                                fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                                boxShadow: '0 0 20px rgba(59,130,246,0.4)', display: 'flex', alignItems: 'center', gap: 6,
                                animation: 'gradientShift 8s ease infinite',
                            }}>
                            Get Started <ArrowRight size={13} />
                        </motion.button>
                    </nav>
                </div>
            </motion.header>

            {/* ── HERO SECTION ── */}
            <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '140px 32px 100px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
                    {/* Left */}
                    <div>
                        {/* Badge */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                            className="neon-badge" style={{ marginBottom: 32 }}>
                            <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                                style={{ width: 6, height: 6, background: '#60A5FA', borderRadius: '50%', display: 'inline-block' }} />
                            Sentence‑BERT · Transformer NLP · v1.2 Enterprise
                        </motion.div>

                        {/* Test Update Signal */}
                        <div className="mb-6 inline-block px-4 py-1 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase tracking-[0.3em] animate-pulse shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                            v4.0 Neural Update Active
                        </div>

                        {/* Heading – increased font size by 10% */}
                        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
                            style={{ fontSize: 'clamp(48px,5.5vw,79px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, marginBottom: 24 }}>
                            Stop Guessing.<br />
                            <span className="shimmer-text">Start Getting<br />Interviews.</span>
                        </motion.h1>

                        {/* Sub */}
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}
                            style={{ fontSize: 17, color: '#94a3b8', lineHeight: 1.7, maxWidth: 480, marginBottom: 40 }}>
                            AI‑powered ATS scoring and resume intelligence built on{' '}
                            <strong style={{ color: '#fff', fontWeight: 600 }}>transformer‑based NLP.</strong>{' '}
                            Get your exact score, skill gaps, and improvement plan in under 3 seconds.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                            style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 40 }}>
                            <motion.button onClick={onGetStarted}
                                whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(59,130,246,0.7)' }} whileTap={{ scale: 0.97 }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    padding: '16px 32px', borderRadius: 9999, fontSize: 16, fontWeight: 700,
                                    color: '#fff', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                                    background: 'linear-gradient(135deg,#2563EB,#4F46E5)',
                                    boxShadow: '0 0 30px rgba(59,130,246,0.45)',
                                    animation: 'gradientShift 6s ease infinite'
                                }}>
                                <Zap size={17} /> Analyze My Resume — Free
                            </motion.button>
                            <motion.a href="#how-it-works"
                                whileHover={{ scale: 1.03 }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    padding: '16px 32px', borderRadius: 9999, fontSize: 16, fontWeight: 600,
                                    color: '#94a3b8', border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(255,255,255,0.03)', cursor: 'pointer', textDecoration: 'none',
                                    transition: 'all 0.2s'
                                }}>
                                <Play size={15} /> See How It Works
                            </motion.a>
                        </motion.div>

                        {/* Social proof */}
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                            style={{ fontSize: 13, color: '#64748b', fontWeight: 500, marginBottom: 24 }}>
                            Trusted by <strong style={{ color: '#fff' }}>10,000+</strong> job seekers
                        </motion.p>

                        {/* Trust bullets */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}
                            style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                            {[
                                { icon: <Lock size={12} />, text: 'No sign‑up required' },
                                { icon: <Shield size={12} />, text: 'Resume never stored' },
                                { icon: <Zap size={12} />, text: 'Results in under 3 seconds' },
                            ].map(({ icon, text }) => (
                                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#64748b', fontWeight: 500 }}>
                                    <span style={{ color: '#60A5FA' }}>{icon}</span>{text}
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right — Hero Card */}
                    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
                        style={{ display: 'flex', justifyContent: 'flex-end', paddingBottom: 32 }}>
                        <HeroCard />
                    </motion.div>
                </div>
            </section>

            {/* ── STATS ── */}
            <section style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)', padding: '56px 32px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32, textAlign: 'center' }}>
                    {stats.map((s, i) => (
                        <FadeIn key={s.label} delay={i * 0.1}>
                            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}>
                                <div style={{ fontSize: 40, fontWeight: 900, color: '#fff', marginBottom: 6 }}>
                                    <Counter to={s.to} suffix={s.suffix} />
                                </div>
                                <p style={{ fontSize: 12, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</p>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section id="features" style={{ padding: '144px 32px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <FadeIn style={{ textAlign: 'center', marginBottom: 80 }}>
                        <p style={{ fontSize: 11, fontWeight: 700, color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Platform Capabilities</p>
                        <h2 style={{ fontSize: 'clamp(36px,4vw,56px)', fontWeight: 800, letterSpacing: -1, marginBottom: 16 }}>
                            Everything You Need to Land the Interview
                        </h2>
                        <p style={{ fontSize: 16, color: '#64748b', maxWidth: 500, margin: '0 auto' }}>Built on real NLP engineering — not surface‑level keyword matching.</p>
                    </FadeIn>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                        {features.map((f, i) => (
                            <FadeIn key={f.title} delay={i * 0.08}>
                                <FeatureCard {...f} />
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section id="how-it-works" style={{
                padding: '144px 32px', position: 'relative', zIndex: 1,
                background: 'rgba(255,255,255,0.015)',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                borderBottom: '1px solid rgba(255,255,255,0.06)'
            }}>
                <div style={{ maxWidth: 900, margin: '0 auto' }}>
                    <FadeIn style={{ textAlign: 'center', marginBottom: 96 }}>
                        <p style={{ fontSize: 11, fontWeight: 700, color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>How It Works</p>
                        <h2 style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, letterSpacing: -1, marginBottom: 16 }}>From Upload to Insight in 3 Steps</h2>
                        <p style={{ fontSize: 16, color: '#64748b', maxWidth: 400, margin: '0 auto' }}>No sign‑up. No setup. No friction. Just instant AI‑powered results.</p>
                    </FadeIn>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 80, position: 'relative' }}>
                        {/* Connector line */}
                        <div style={{ position: 'absolute', top: 32, left: 'calc(33% + 20px)', right: 'calc(33% + 20px)', height: 1, background: 'linear-gradient(90deg,rgba(59,130,246,0.3),rgba(99,102,241,0.3))', zIndex: 0 }} />
                        {steps.map((s, i) => (
                            <FadeIn key={s.title} delay={i * 0.15}>
                                <StepCard {...s} />
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIALS ── */}
            <section id="testimonials" style={{ padding: '144px 32px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <FadeIn style={{ textAlign: 'center', marginBottom: 80 }}>
                        <p style={{ fontSize: 11, fontWeight: 700, color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Success Stories</p>
                        <h2 style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, letterSpacing: -1 }}>Real Results from Real Job Seekers</h2>
                    </FadeIn>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                        {testimonials.map((t, i) => (
                            <FadeIn key={t.name} delay={i * 0.12}>
                                <TestimonialCard {...t} />
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FOUNDER ── */}
            <section style={{
                padding: '120px 32px', position: 'relative', zIndex: 1,
                background: 'rgba(255,255,255,0.015)',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                borderBottom: '1px solid rgba(255,255,255,0.06)'
            }}>
                <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 64, flexWrap: 'wrap' }}>
                    <FadeIn>
                        <div style={{ position: 'relative' }}>
                            <motion.div whileHover={{ boxShadow: '0 0 60px rgba(59,130,246,0.5)' }}
                                style={{
                                    width: 120, height: 120, borderRadius: 24,
                                    background: 'linear-gradient(135deg,#3B82F6,#6366F1)',
                                    boxShadow: '0 0 40px rgba(59,130,246,0.35)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 48, fontWeight: 900, color: '#fff',
                                    transition: 'box-shadow 0.3s'
                                }}>G</motion.div>
                            <div style={{
                                position: 'absolute', bottom: -6, right: -6, width: 32, height: 32,
                                background: '#10B981', borderRadius: 10,
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <CheckCircle size={16} />
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.1} style={{ flex: 1, minWidth: 280 } as any}>
                        <p style={{ fontSize: 11, fontWeight: 700, color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Built by the Founder</p>
                        <h3 style={{ fontSize: 32, fontWeight: 900, color: '#fff', marginBottom: 4, letterSpacing: -0.5 }}>Gujjala Gangachandu</h3>
                        <p style={{ fontSize: 14, color: '#60A5FA', fontWeight: 600, marginBottom: 20 }}>Cybersecurity Engineer & AI Developer</p>
                        <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, maxWidth: 520, marginBottom: 28 }}>
                            HireSight AI was built to solve the frustration of job seekers receiving no feedback from automated screening systems.
                            Using transformer‑based semantic matching and multi‑factor scoring,
                            this platform delivers clear, explainable resume intelligence.
                        </p>
                        <div style={{ display: 'flex', gap: 12 }}>
                            {[
                                { icon: <Github size={15} />, label: 'GitHub', href: 'https://github.com', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', color: '#94a3b8' },
                                { icon: <Linkedin size={15} />, label: 'LinkedIn', href: 'https://linkedin.com', bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.25)', color: '#60A5FA' },
                            ].map(({ icon, label, href, bg, border, color }) => (
                                <motion.a key={label} href={href} target="_blank" rel="noreferrer"
                                    whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '10px 20px', borderRadius: 12, fontSize: 13,
                                        fontWeight: 600, color, background: bg,
                                        border: `1px solid ${border}`, textDecoration: 'none',
                                        transition: 'all 0.2s'
                                    }}>
                                    {icon}{label}
                                </motion.a>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* ── FINAL CTA ── */}
            <section style={{ padding: '144px 32px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
                    <FadeIn>
                        <div style={{
                            background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 40, padding: '96px 80px',
                            boxShadow: '0 0 80px rgba(59,130,246,0.1)',
                            position: 'relative', overflow: 'visible'
                        }}>
                            {/* Glow behind CTA */}
                            <div className="cta-glow" style={{
                                position: 'absolute', inset: -30, borderRadius: 50,
                                background: 'radial-gradient(circle, rgba(99,102,241,0.08), transparent)',
                                pointerEvents: 'none', zIndex: -1
                            }} />

                            <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: 24 }}>
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} style={{ color: '#FBBF24', fill: '#FBBF24' }} />)}
                                <span style={{ fontSize: 12, color: '#64748b', marginLeft: 8, alignSelf: 'center' }}>Trusted by 10,000+ job seekers</span>
                            </div>

                            <h2 style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 900, letterSpacing: -1, lineHeight: 1.1, marginBottom: 20 }}>
                                Your Next Interview<br />
                                <span className="shimmer-text">Starts With Your Score.</span>
                            </h2>
                            <p style={{ fontSize: 16, color: '#64748b', marginBottom: 40 }}>
                                Stop applying blind. Get your exact ATS score, close the skill gaps, and walk into every interview prepared.
                            </p>
                            <motion.button onClick={onGetStarted}
                                whileHover={{ scale: 1.06, boxShadow: '0 0 80px rgba(59,130,246,0.75)' }} whileTap={{ scale: 0.97 }}
                                style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 10,
                                    padding: '20px 44px', borderRadius: 9999, fontSize: 18, fontWeight: 800,
                                    color: '#fff', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                                    background: 'linear-gradient(135deg,#2563EB,#4F46E5)',
                                    boxShadow: '0 0 40px rgba(59,130,246,0.5)', marginBottom: 20,
                                    animation: 'gradientShift 6s ease infinite'
                                }}>
                                <Zap size={20} /> Analyze My Resume Free <ArrowRight size={16} />
                            </motion.button>
                            <p style={{ fontSize: 12, color: '#475569' }}>No account required · PDF or DOCX · Under 3 seconds</p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer style={{
                padding: '48px 32px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                background: 'rgba(0,0,0,0.3)',
                position: 'relative', zIndex: 1
            }}>
                <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#3B82F6,#6366F1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#fff'
                        }}>H</div>
                        <span style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>HireSight <span style={{ color: '#60A5FA' }}>AI</span></span>
                    </div>
                    <div style={{ display: 'flex', gap: 24, fontSize: 13, color: '#64748b' }}>
                        {['Privacy', 'Terms', 'Support'].map(l => (
                            <a key={l} href="#" style={{ transition: 'color 0.2s' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}>{l}</a>
                        ))}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: 12, color: '#475569' }}>© 2026 HireSight AI — Built by Gujjala Gangachandu</p>
                        <p style={{ fontSize: 11, color: '#334155', marginTop: 2 }}>Built with NLP Engineering & SaaS Architecture</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
