import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Minus } from 'lucide-react'

const STOP = new Set('the and for with you your are will have has from this that they them then than into over under per role work team years year experience required requirements responsibilities candidate should must able using use used including include includes knowledge strong good excellent skills skill job description about our their who what when where which while within across plus etc'.split(' '))
const LANES: Record<string, string[]> = {
  'Core tools': ['javascript','typescript','python','java','sql','html','css','react','node','excel','git'],
  'Data': ['analysis','analytics','dashboard','reporting','mysql','postgresql','power','tableau','statistics','etl'],
  'Delivery': ['api','testing','deployment','agile','documentation','communication','problem','quality','automation'],
}
function words(text: string) {
  return [...new Set((text.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || []).filter(w => !STOP.has(w)))]
}
const EXAMPLE_JD = 'Frontend Developer: HTML, CSS, JavaScript, responsive design, API integration, Git, testing, communication and dashboard UI.'
const EXAMPLE_RESUME = 'Frontend projects with HTML, CSS, JavaScript, Git and responsive UI. Built HireSight AI and SurakshaAI. SQL, Python and Excel.'

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="HireSight AI logo">
      <rect width="64" height="64" rx="14" fill="#090A0D"/><path d="M19 15v34M45 15v34M19 32h26" stroke="#F2F2F0" strokeWidth="6" strokeLinecap="square"/><path d="M32 8v48" stroke="#C6A66B" strokeWidth="2.5"/><circle cx="32" cy="32" r="4" fill="#C6A66B"/></svg>
  )
}

export function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  const [jd, setJd] = useState(EXAMPLE_JD)
  const [resume, setResume] = useState(EXAMPLE_RESUME)
  const [role, setRole] = useState('Frontend Developer')
  const [ran, setRan] = useState(true)
  const [copied, setCopied] = useState(false)
  const [editedSummary, setEditedSummary] = useState<string | null>(null)

  const result = useMemo(() => {
    const jdWords = words(jd).slice(0, 40)
    const resumeText = resume.toLowerCase()
    const matched = jdWords.filter(w => resumeText.includes(w))
    const missing = jdWords.filter(w => !resumeText.includes(w))
    const score = jdWords.length ? Math.round((matched.length / jdWords.length) * 100) : 0
    return { jdWords, matched, missing, score }
  }, [jd, resume])

  const generatedSummary = `${role} — matched keywords: ${result.matched.join(', ') || 'none yet'}. Gaps to close honestly: ${result.missing.slice(0, 8).join(', ') || 'none in this check'}.`
  const summary = editedSummary ?? generatedSummary
  const verdict = result.score >= 70 ? 'Close — tailor and apply' : result.score >= 40 ? 'Fixable gap — tailor first' : 'Not yet — close a real gap first'
  const download = () => {
    const blob = new Blob([`HIRESIGHT AI — MATCH REPORT\n\n${summary}\n\nKeyword match estimate: ${result.score}% (${result.matched.length} of ${result.jdWords.length})\nMatched: ${result.matched.join(', ')}\nMissing: ${result.missing.join(', ')}\n\nOnly add a missing keyword if you can demonstrate it in an interview.\n`], { type: 'text/plain' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'hiresight-match-report.txt'; a.click(); URL.revokeObjectURL(a.href)
  }

  return (
    <main className="hs-page" id="top">
      <header className="hs-nav">
        <a className="hs-brand" href="#top"><LogoMark size={38}/><span>HireSight<em>AI</em></span></a>
        <nav><a href="#check">Check</a><a href="#method">Method</a><a href="#builder">Builder</a></nav>
        <div className="hs-nav-actions"><button className="hs-linkbtn" onClick={onGetStarted}>Workspace</button><a className="hs-btn" href="#check">Check my resume</a></div>
      </header>

      <section className="hs-hero">
        <div className="hs-hero-copy">
          <p className="hs-eyebrow">BLACKLABEL · CAREER INTELLIGENCE</p>
          <h1>Your career.<br/><span>Without compromise.</span></h1>
          <p className="hs-lede">Paste your resume and the job description. HireSight shows the keywords you match, the requirements you’re missing, and the exact fixes to make before you apply.</p>
          <div className="hs-actions"><a className="hs-btn hs-btn-lg" href="#check">Evaluate my resume <ArrowRight size={17}/></a><a className="hs-btn hs-btn-ghost hs-btn-lg" href="#method">How the score works</a></div>
          <p className="hs-micro">Runs in your browser · Nothing uploaded or stored · Keyword estimate, not a real ATS</p>
          <div className="hs-hero-proof">
            <div><strong>{result.matched.length} of {result.jdWords.length}</strong><span>requirements matched in sample</span></div>
            <div><strong>{result.score}%</strong><span>transparent denominator</span></div>
            <div><strong>0</strong><span>fake testimonials</span></div>
          </div>
        </div>

        <aside className="hs-panel" aria-label="Sample match report">
          <div className="hs-panel-head"><span>SAMPLE REPORT</span><b>{role}</b></div>
          <div className="hs-score-row">
            <div className="hs-dial" style={{'--p': `${result.score}%`} as React.CSSProperties}><strong>{result.score}%</strong></div>
            <div><h2>{verdict}</h2><p>{result.matched.length} matched · {result.missing.length} missing<br/>of {result.jdWords.length} identified requirements</p></div>
          </div>
          <p className="hs-label">MATCHED — KEEP, WITH PROOF</p>
          <div className="hs-chips">{result.matched.slice(0,10).map(w => <span className="hs-chip ok" key={w}><Check size={13}/>{w}</span>)}</div>
          <p className="hs-label">MISSING — LEARN OR LEAVE OUT</p>
          <div className="hs-chips">{result.missing.slice(0,10).map(w => <span className="hs-chip miss" key={w}><Minus size={13}/>{w}</span>)}</div>
          <p className="hs-first-fix"><b>First fix:</b> {result.missing[0] ? `Add evidence for “${result.missing[0]}” only if you genuinely used it.` : 'Lead with your strongest matched proof.'}</p>
        </aside>
      </section>

      <div className="hs-trust"><span>Transparent keyword matching</span><span>Every score shows its denominator</span><span>Sample data is labelled as sample</span></div>

      <section className="hs-section" id="check">
        <div className="hs-head"><span>01</span><div><p className="hs-eyebrow">THE CHECK</p><h2>See exactly where your resume<br/>misses the job description.</h2></div></div>
        <div className="hs-grid">
          <label className="hs-field">JOB DESCRIPTION<textarea value={jd} onChange={e => { setJd(e.target.value); setRan(false); setEditedSummary(null) }} rows={8} placeholder="Paste the full job description"/></label>
          <label className="hs-field">YOUR RESUME TEXT<textarea value={resume} onChange={e => { setResume(e.target.value); setRan(false); setEditedSummary(null) }} rows={8} placeholder="Paste your resume text"/></label>
        </div>
        <div className="hs-actions">
          <button className="hs-btn" onClick={() => setRan(true)}>Analyse match</button>
          <button className="hs-btn hs-btn-ghost" onClick={() => { setJd(EXAMPLE_JD); setResume(EXAMPLE_RESUME); setRan(true); setEditedSummary(null) }}>Load sample</button>
          <button className="hs-btn hs-btn-ghost" onClick={() => { setJd(''); setResume(''); setRan(false); setEditedSummary(null) }}>Clear both</button>
        </div>
        {ran && (result.jdWords.length < 5
          ? <p className="hs-note hs-warn">Paste a fuller job description for a meaningful check.</p>
          : <div className="hs-result" aria-live="polite">
              <div className="hs-result-score"><strong>{result.score}%</strong><span>KEYWORD MATCH ESTIMATE<br/>{result.matched.length} of {result.jdWords.length} requirements</span><b>{verdict}</b></div>
              <div>
                <p className="hs-label">MATCHED</p><div className="hs-chips">{result.matched.map((w,i) => <span className="hs-chip ok" style={{animationDelay:`${i*40}ms`}} key={w}><Check size={13}/>{w}</span>)}</div>
                <p className="hs-label">MISSING — NEVER FAKE THESE</p><div className="hs-chips">{result.missing.map((w,i) => <span className="hs-chip miss" style={{animationDelay:`${200+i*40}ms`}} key={w}><Minus size={13}/>{w}</span>)}</div>
              </div>
            </div>)}
      </section>

      <section className="hs-section hs-lenses">
        <div className="hs-head"><span>02</span><div><p className="hs-eyebrow">THREE LENSES</p><h2>Three ways your resume gets judged.</h2></div></div>
        <div className="hs-three">
          <article><b>01</b><h3>ATS keywords</h3><p>Does the resume contain the role’s required terms — visibly, with a denominator?</p></article>
          <article><b>02</b><h3>Recruiter scan</h3><p>Can a human see role fit, tools and outcomes in seconds?</p></article>
          <article><b>03</b><h3>Fixes</h3><p>What should change first — without inventing experience?</p></article>
        </div>
        <div className="hs-lanes">
          {Object.entries(LANES).map(([lane, skills]) => {
            const inJd = skills.filter(s => result.jdWords.includes(s))
            const have = inJd.filter(s => result.matched.includes(s))
            const pct = inJd.length ? Math.round((have.length / inJd.length) * 100) : 0
            return <div className="hs-lane" key={lane}><span>{lane}</span><div className="hs-bar"><i style={{ width: `${pct}%` }}/></div><strong>{inJd.length ? `${have.length}/${inJd.length}` : '—'}</strong></div>
          })}
        </div>
      </section>

      <section className="hs-section" id="summary">
        <div className="hs-head"><span>03</span><div><p className="hs-eyebrow">RESUME SUMMARY</p><h2>A summary you can defend<br/>in the interview.</h2></div></div>
        <label className="hs-field hs-role">TARGET ROLE<input value={role} onChange={e => { setRole(e.target.value); setEditedSummary(null) }}/></label>
        <label className="hs-field">EDITABLE SUMMARY<textarea value={summary} onChange={e => setEditedSummary(e.target.value)} rows={4}/></label>
        <div className="hs-actions">
          <button className="hs-btn" onClick={download}><Download size={16}/> Download report</button>
          <button className="hs-btn hs-btn-ghost" onClick={() => { navigator.clipboard?.writeText(summary); setCopied(true) }}><Copy size={16}/> {copied ? 'Copied' : 'Copy summary'}</button>
        </div>
      </section>

      <section className="hs-method" id="method">
        <p className="hs-eyebrow">METHOD</p><h2>No black-box score.</h2>
        <div className="hs-three hs-three-dark">
          <article><h3>What is counted</h3><p>Requirement terms identified in the job description, checked against your resume text.</p></article>
          <article><h3>How it is calculated</h3><p>Matched requirements divided by total identified requirements. The denominator is always shown.</p></article>
          <article><h3>What it cannot do</h3><p>It cannot predict a company’s private ATS or guarantee an interview. Never add a skill you cannot explain.</p></article>
        </div>
      </section>

      <section className="hs-section hs-builder" id="builder">
        <p className="hs-eyebrow">BUILDER</p>
        <h2>Built by Gujjala Ganga Chandu.</h2>
        <p>After seeing strong candidates rejected for invisible keyword and positioning gaps. Live product, honest method, no invented users.</p>
        <div className="hs-actions">
          <a className="hs-btn hs-btn-ghost" href="https://github.com/Chandu917/HireSightAI" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
          <a className="hs-btn hs-btn-ghost" href="https://www.linkedin.com/in/gujjalagangachandu" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
          <button className="hs-btn" onClick={onGetStarted}>Open workspace <ArrowUpRight size={16}/></button>
        </div>
      </section>

      <footer className="hs-footer">
        <div className="hs-brand"><LogoMark size={32}/><span>HireSight<em>AI</em></span></div>
        <p>Apply with your eyes open. Keyword estimate, not a real ATS. Text stays in your browser on this page.</p>
        <a href="#check">Back to check ↑</a>
      </footer>
    </main>
  )
}
