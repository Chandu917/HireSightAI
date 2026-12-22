import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Download, Github, Linkedin, X } from 'lucide-react'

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
      <rect width="64" height="64" rx="12" fill="#F7F0E1" stroke="#2B1A12" strokeWidth="3"/>
      <path d="M16 14v36M16 32h18" stroke="#2B1A12" strokeWidth="7" strokeLinecap="round"/>
      <circle cx="42" cy="30" r="13" fill="none" stroke="#C7512F" strokeWidth="6"/>
      <circle cx="42" cy="30" r="4" fill="#B3261E"/>
      <path d="M51 40 59 52" stroke="#2B1A12" strokeWidth="7" strokeLinecap="round"/>
    </svg>
  )
}

export function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  const [jd, setJd] = useState(EXAMPLE_JD)
  const [resume, setResume] = useState(EXAMPLE_RESUME)
  const [role, setRole] = useState('Frontend Developer')
  const [ran, setRan] = useState(true)
  const [copied, setCopied] = useState(false)

  const result = useMemo(() => {
    const jdWords = words(jd).slice(0, 40)
    const resumeText = resume.toLowerCase()
    const matched = jdWords.filter(w => resumeText.includes(w))
    const missing = jdWords.filter(w => !resumeText.includes(w))
    const score = jdWords.length ? Math.round((matched.length / jdWords.length) * 100) : 0
    return { jdWords, matched, missing, score }
  }, [jd, resume])

  const summary = `${role} — matched keywords: ${result.matched.join(', ') || 'none yet'}. Gaps to close honestly: ${result.missing.slice(0, 8).join(', ') || 'none in this check'}.`
  const download = () => {
    const blob = new Blob([`HIRESIGHT AI — RECRUITER'S DESK NOTES\n\n${summary}\n\nKeyword match: ${result.score}%\nMatched: ${result.matched.join(', ')}\nMissing: ${result.missing.join(', ')}\n`], { type: 'text/plain' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'hiresight-desk-notes.txt'; a.click(); URL.revokeObjectURL(a.href)
  }

  return (
    <main className="proof-page">
      <header className="proof-nav">
        <a className="proof-brand" href="#top"><LogoMark /><span>HireSight<em>AI</em></span></a>
        <nav><a href="#check">01 Check</a><a href="#ledger">02 Desk notes</a><a href="#builder">03 Builder</a></nav>
        <button className="proof-btn proof-btn-dark" onClick={onGetStarted}>Open workspace <ArrowRight size={16}/></button>
      </header>

      <section className="proof-hero" id="top">
        <div className="desk-paper-fly" aria-hidden="true"><span>RESUME</span><i/><i/><i/><b>✓ MATCH</b></div>
        <div className="desk-magnifier" aria-hidden="true"><LogoMark size={72}/></div>
        <p className="proof-kicker">THE RECRUITER'S DESK — BUILT BY GUJJALA GANGA CHANDU</p>
        <h1>See your resume<br/>through a<br/><span>recruiter's eyes.</span></h1>
        <div className="proof-hero-row">
          <p>Paste the job description and your resume. HireSight marks it up like a recruiter would — green ticks for matched proof, red-pencil notes for honest gaps, and a summary you can defend. No invented users. No fake testimonials.</p>
          <a className="proof-btn" href="#check">Run the check <ArrowRight size={16}/></a>
        </div>
        <div className="proof-strip"><span>✓ MATCHED PROOF</span><span>✎ RED-PENCIL GAPS</span><span>SKILL-GAP NOTES</span><span>RESUME SUMMARY</span><span>CHECK IT YOURSELF</span></div>
      </section>

      <section className="proof-section" id="check">
        <div className="proof-head"><span>01</span><div><p className="proof-kicker">THE PROBLEM / WHAT I BUILT</p><h2>Applying blind is the problem.<br/>A visible score is the fix.</h2></div></div>
        <div className="proof-grid">
          <label className="proof-field">JOB DESCRIPTION<textarea value={jd} onChange={e => { setJd(e.target.value); setRan(false) }} rows={7}/></label>
          <label className="proof-field">YOUR RESUME TEXT<textarea value={resume} onChange={e => { setResume(e.target.value); setRan(false) }} rows={7}/></label>
        </div>
        <div className="proof-actions">
          <button className="proof-btn" onClick={() => setRan(true)}>Run the check</button>
          <button className="proof-btn proof-btn-ghost" onClick={() => { setJd(EXAMPLE_JD); setResume(EXAMPLE_RESUME); setRan(true) }}>Reload example</button>
          <button className="proof-btn proof-btn-ghost" onClick={() => { setJd(''); setResume(''); setRan(false) }}>Clear both</button>
        </div>

        {ran && (
          <div className="proof-result" aria-live="polite">
            <div className="desk-scan-sweep" aria-hidden="true"/>
            <span className={`desk-stamp ${result.score >= 70 ? '' : result.score >= 40 ? 'tailor' : 'gap'}`}>{result.score >= 70 ? 'MATCH' : result.score >= 40 ? 'TAILOR' : 'GAP'}</span>
            <div className="proof-score"><strong>{result.score}%</strong><span>KEYWORD MATCH<br/>{result.matched.length} matched · {result.missing.length} missing</span></div>
            <div>
              <p className="proof-kicker">✓ MATCHED — KEEP, WITH PROOF</p>
              <div className="proof-chips">{result.matched.map((w,i) => <span className="chip ok" style={{animationDelay:`${i*60}ms`}} key={w}><Check size={13}/>{w}</span>)}</div>
              <p className="proof-kicker">✎ MISSING — STICKY NOTE: LEARN OR LEAVE OUT, NEVER FAKE</p>
              <div className="proof-chips">{result.missing.map((w,i) => <span className="chip miss" style={{animationDelay:`${300+i*70}ms`}} key={w}><X size={13}/>{w}</span>)}</div>
            </div>
          </div>
        )}
      </section>

      <section className="proof-section proof-dark" id="ledger">
        <div className="proof-head"><span>02</span><div><p className="proof-kicker">SKILL-GAP DESK NOTES</p><h2>Where the gap actually is.</h2></div></div>
        {Object.entries(LANES).map(([lane, skills]) => {
          const inJd = skills.filter(s => result.jdWords.includes(s))
          const have = inJd.filter(s => result.matched.includes(s))
          const pct = inJd.length ? Math.round((have.length / inJd.length) * 100) : 0
          return <div className="proof-lane" key={lane}><span>{lane}</span><div className="proof-bar"><i style={{ width: `${pct}%` }}/></div><strong>{inJd.length ? `${have.length}/${inJd.length}` : '—'}</strong></div>
        })}
        <p className="proof-note">Honest demo: this browser check is keyword matching, labelled as such. It does not claim to be a company’s real ATS.</p>
      </section>

      <section className="proof-section" id="builder">
        <div className="proof-head"><span>03</span><div><p className="proof-kicker">RESUME BUILDER / WHAT YOU GET</p><h2>A summary you can defend<br/>in the interview.</h2></div></div>
        <label className="proof-field">TARGET ROLE<input value={role} onChange={e => setRole(e.target.value)}/></label>
        <article className="proof-resume"><LogoMark size={34}/><h3>{role}</h3><p>{summary}</p><p className="proof-note">Tip: {result.score >= 70 ? 'close enough to tailor and apply — lead with the matched proof.' : result.score >= 40 ? 'tailor the headline and bullets to the matched keywords, then apply.' : 'do not force this one — close a real gap first, or pick a closer role.'}</p></article>
        <div className="proof-actions">
          <button className="proof-btn" onClick={download}><Download size={16}/> Download desk notes</button>
          <button className="proof-btn proof-btn-ghost" onClick={() => { navigator.clipboard?.writeText(summary); setCopied(true) }}><Copy size={16}/> {copied ? 'Copied' : 'Copy summary'}</button>
        </div>
      </section>

      <footer className="proof-footer">
        <div className="proof-brand"><LogoMark size={34}/><span>HireSight<em>AI</em></span></div>
        <p>Designed and built by Gujjala Ganga Chandu. Removed: fake stats, invented testimonials, dead links. Updated: working keyword check, skill-gap ledger, resume summary.</p>
        <div className="proof-actions">
          <a href="https://github.com/Chandu917/HireSightAI" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
          <a href="https://www.linkedin.com/in/gujjalagangachandu" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
          <button onClick={onGetStarted}>Workspace <ArrowUpRight size={15}/></button>
        </div>
      </footer>
    </main>
  )
}
