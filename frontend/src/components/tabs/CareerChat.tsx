import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Loader, Sparkles } from 'lucide-react';
import { loadDemoScans, DemoScan } from '../../api/demoScans';

// Local rule-based career assistant. Honest by design: no AI backend is
// claimed. Answers are built from the user's own saved Resume Studio
// keyword checks (this browser) plus general, verifiable career guidance.

const list = (items: string[], max = 8) =>
  items.length ? items.slice(0, max).join(', ') + (items.length > max ? ` (+${items.length - max} more)` : '') : 'none';

function scanSummary(scan: DemoScan) {
  return `Your latest check: ${scan.overall_score}% keyword match — ${scan.matched_skills.length} matched, ${scan.missing_skills.length} missing.`;
}

export function careerAssistantAnswer(raw: string, scan: DemoScan | null): string {
  const q = raw.toLowerCase().trim();
  const has = (...words: string[]) => words.some(w => q.includes(w));

  if (/^(hi+|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(q) || q === 'hi') {
    return scan
      ? `Hi! Good to see you. ${scanSummary(scan)}\n\nAsk me things like:\n• "What keywords am I missing?"\n• "How do I improve my resume?"\n• "Help me prepare for the interview"\n• "What should I learn next?"`
      : `Hi! I'm your HireSight career assistant. I work right here in your browser — no account data leaves this device.\n\nStart in Resume Studio: paste a job description + your resume text and run the keyword check. Then come back and ask me "What am I missing?" or "How do I improve?" and I'll answer from your real result.\n\nYou can also ask me now about ATS, keywords, summaries, or interview prep.`;
  }

  if (has('who are you', 'are you ai', 'are you an ai', 'chatgpt', 'real ai')) {
    return `Honest answer: I'm a local career assistant built into HireSight, not a cloud AI model. I answer from your saved Resume Studio checks in this browser plus proven resume/interview guidance — so I never invent your data. For a real keyword result, Resume Studio is the source of truth.`;
  }

  if (has('thank', 'thanks', 'great', 'awesome', 'good job')) {
    return `You're welcome! Next best step: ${scan ? 'close one missing keyword you can genuinely demonstrate, then re-run the check and watch the score move.' : 'run your first check in Resume Studio, then ask me what to fix first.'}`;
  }

  if (has('bye', 'see you')) return `Bye for now — your checks stay saved in this browser. Come back after your next Resume Studio run and we'll improve the score together.`;

  if (has('score', 'my result', 'how did i do', 'match %', 'percentage')) {
    if (!scan) return `No check saved yet, so I won't guess a score. Go to Resume Studio, paste the job description and your resume text, run the check — then ask me again and I'll read your real result.`;
    const verdict = scan.overall_score >= 80 ? 'Strong match — tailor the summary to this role and apply.' : scan.overall_score >= 60 ? 'Good base — a few honest keyword fixes can lift this.' : 'Weak match for this JD — either close real gaps or target a closer role.';
    return `${scanSummary(scan)}\nMatched: ${list(scan.matched_skills)}\nMissing: ${list(scan.missing_skills)}\n\n${verdict}\nRemember: this is a transparent keyword estimate, not a real ATS or a hiring guarantee.`;
  }

  if (has('missing', 'gap', 'lacking', 'not matching')) {
    if (!scan) return `I need your check first — run Resume Studio with the JD + resume, and I'll list your exact missing keywords here.`;
    if (!scan.missing_skills.length) return `No missing keywords in your latest check — every JD keyword we tracked appears in your resume. Now make sure each one is backed by a real bullet you can explain in an interview.`;
    return `Missing from your resume for this JD: ${list(scan.missing_skills, 12)}.\n\nFix them honestly, in this order:\n1. Already know it? Add it to Skills + one project/experience bullet proving it.\n2. Used a synonym? Use the JD's exact word.\n3. Don't know it yet? Don't fake it — learn the basics, build a small proof, then add it.\n\nAsk "what should I learn next?" and I'll prioritise these for you.`;
  }

  if (has('matched', 'strength', 'good at', 'my skills')) {
    if (!scan) return `Run a Resume Studio check first and I'll show the exact keywords your resume already proves.`;
    return `Your resume already matches: ${list(scan.matched_skills, 12)}.\n\nUse these as your headline strengths: put the top 3–4 in your summary, and prepare one short story (situation → action → result) for each before the interview.`;
  }

  if (has('learn', 'study', 'course', 'upskill', 'next skill')) {
    if (scan && scan.missing_skills.length) {
      const top = scan.missing_skills.slice(0, 3);
      return `Learn in this order (from your missing keywords): ${top.join(' → ')}.\n\nFor each one: learn the core concepts, build one small demonstrable project or exercise, then add it to your resume with a bullet describing what you built. Re-run the check after each — your score should climb honestly.`;
    }
    return `Best next skills depend on your target role. Run a Resume Studio check against a real JD and I'll turn your missing keywords into a learning order. General rule: learn what the JD repeats most, and prove it with a project before claiming it.`;
  }

  if (has('improve', 'better resume', 'fix my resume', 'resume tips', 'tailor')) {
    const base = `Resume improvement checklist:\n1. Headline = exact target role title from the JD.\n2. Summary (3 lines): role + top matched skills + one proof/project.\n3. Skills section: mirror the JD's exact keywords you can demonstrate.\n4. Bullets: action verb + tool + result. No invented metrics.\n5. One page, clean headings, no tables/images that break parsing.\n6. Re-run the Resume Studio check after editing.`;
    return scan ? `${scanSummary(scan)}\n\n${base}\n\nYour first fix: ${scan.missing_skills.length ? `address "${scan.missing_skills[0]}" if you can demonstrate it.` : 'your keywords are covered — sharpen bullets and summary.'}` : base;
  }

  if (has('summary', 'headline', 'objective', 'profile')) {
    const skills = scan && scan.matched_skills.length ? list(scan.matched_skills, 5) : 'your top 4–5 matched skills';
    return `Summary formula (3 lines):\n"[Target role] with hands-on experience in ${skills}. Built [your strongest project] using [tools]. Seeking [role] opportunities where I can [value you bring]."\n\nHeadline = the exact role title from the JD. Keep it truthful — every word should survive an interview question.`;
  }

  if (has('interview', 'prepare', 'hr round', 'questions')) {
    const topics = scan && scan.matched_skills.length ? list(scan.matched_skills, 6) : 'the skills on your resume';
    return `Interview prep plan:\n1. Prepare a 60-second intro: who you are, strongest project, why this role.\n2. Revise deeply: ${topics} — expect questions on anything your resume claims.\n3. One story per project: problem → what you built → tools → result.\n4. Research the company: product, customers, recent news.\n5. Prepare 2 questions to ask them about the team and role.\n\nNever claim a skill you can't demonstrate live.`;
  }

  if (has('ats', 'applicant tracking')) {
    return `ATS (Applicant Tracking System) software scans resumes for the JD's keywords before a human reads them. HireSight's check is a transparent keyword estimate — it shows matched/missing terms with a denominator, but it is not a real ATS and can't guarantee shortlisting.\n\nTo pass real ATS: use exact JD keywords you can prove, standard headings (Experience, Skills, Projects, Education), one column, no images/tables, and a clean PDF.`;
  }

  if (has('keyword')) {
    return `Keywords are the exact skill/tool words in a job description (e.g. SQL, Excel, Python). Recruiters and ATS search for them literally — synonyms often don't count.\n\n${scan ? `In your latest check you matched ${scan.matched_skills.length} and missed ${scan.missing_skills.length}: ${list(scan.missing_skills)}.` : 'Run Resume Studio to see your matched vs missing keywords for a specific JD.'}\n\nRule: add a keyword only when you can demonstrate it in an interview.`;
  }

  if (has('how to use', 'how does', 'resume studio', 'get started', 'start')) {
    return `How HireSight works:\n1. Resume Studio — paste the job description + your resume text, run the keyword check.\n2. Dashboard / ATS Analysis / Intelligence Matrix — see your score, matched and missing keywords.\n3. Fix honestly, re-run, watch the score improve.\n4. Ask me here: "What am I missing?", "How do I improve?", "Interview prep".\n\nEverything runs and stays in this browser.`;
  }

  if (has('job', 'apply', 'application', 'naukri', 'linkedin')) {
    return `Applying smartly:\n1. Tailor the resume per role — headline + summary + skills matched to that JD.\n2. Apply early; fresh postings get read first.\n3. Apply on the company portal first, job boards second.\n4. Track every application (company, role, date, status) so you never duplicate.\n5. Only apply where you genuinely fit most requirements — quality beats volume.\n\nRun each JD through Resume Studio before applying.`;
  }

  if (has('project', 'portfolio', 'github')) {
    return `Projects that get you hired:\n1. Live link + clean GitHub repo with a clear README (problem, features, tech, screenshots).\n2. Describe your role and the tools — truthfully.\n3. 2–3 strong projects beat 8 tutorial clones.\n4. Match project bullets to the JD keywords you can prove.`;
  }

  if (has('salary', 'ctc', 'package', 'lpa')) {
    return `I won't invent salary numbers — they vary by company, city and role. Research the specific role's range on the job posting and salary sites, know your floor, and let the recruiter share their range first. Never put a salary figure on your resume.`;
  }

  return `I can help with that from your HireSight data and proven career guidance. Try asking:\n• "What's my score?"\n• "What keywords am I missing?"\n• "How do I improve my resume?"\n• "Write my summary"\n• "Interview prep"\n• "What should I learn next?"\n• "Explain ATS"\n\n${scan ? scanSummary(scan) : 'Tip: run a Resume Studio check first — then my answers use your real result.'}`;
}

const QUICK = ['Hi', "What's my score?", 'What keywords am I missing?', 'How do I improve my resume?', 'Interview prep', 'What should I learn next?'];

export const CareerChat = () => {
    const [scan, setScan] = useState<DemoScan | null>(() => loadDemoScans()[0] || null);
    const [messages, setMessages] = useState([
        { role: 'ai', text: scan
            ? `Hi! I'm your HireSight career assistant. ${scanSummary(scan)} Ask me what you're missing, how to improve, or how to prepare for the interview.`
            : `Hi! I'm your HireSight career assistant. Run a check in Resume Studio, then ask me "What am I missing?" — or ask me now about ATS, keywords, summaries, or interview prep.` }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages, isTyping]);

    const send = (text: string) => {
        const userMsg = text.trim();
        if (!userMsg || isTyping) return;
        const latest = loadDemoScans()[0] || null;
        setScan(latest);
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');
        setIsTyping(true);
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'ai', text: careerAssistantAnswer(userMsg, latest) }]);
            setIsTyping(false);
        }, 450);
    };

    return (
        <div className="flex h-full w-full max-w-5xl mx-auto items-center justify-center gap-6 relative p-4">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C6A66B]/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="flex-[1.5] max-w-[560px] w-full h-[560px] glass-card rounded-2xl flex flex-col border border-[#C6A66B]/25 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-[#15171D]/90 relative z-10">
                <div className="flex items-center justify-between p-4 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div>
                            <div className="text-white font-bold tracking-wide leading-none">HireSight Assistant</div>
                            <div className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Local career assistant · answers from your checks</div>
                        </div>
                    </div>
                    <MessageSquare className="w-4 h-4 text-[#C6A66B]" />
                </div>

                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                    <div className="flex flex-col gap-4">
                        {messages.map((msg, i) => (
                            <div key={i} className={`rounded-xl p-4 border relative max-w-[88%] ${msg.role === 'ai' ? 'border-[#7796C9]/40 bg-[#7796C9]/5 self-start' : 'border-[#C6A66B]/40 bg-[#C6A66B]/5 self-end'}`}>
                                <span className={`${msg.role === 'ai' ? 'text-[#7796C9]' : 'text-[#C6A66B]'} font-bold uppercase block mb-1 text-[10px] tracking-widest`}>
                                    {msg.role === 'ai' ? 'HireSight Assistant' : 'You'}
                                </span>
                                <p className="text-sm leading-relaxed text-white whitespace-pre-line">{msg.text}</p>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="rounded-xl p-4 border border-[#7796C9]/40 bg-[#7796C9]/5 max-w-[88%] self-start flex items-center gap-2">
                                <Loader className="w-4 h-4 text-[#7796C9] animate-spin" />
                                <span className="text-xs text-gray-300">Checking your saved result…</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="px-4 pb-2 flex flex-wrap gap-2">
                    {QUICK.map(q => (
                        <button key={q} onClick={() => send(q)} className="text-[11px] px-3 py-1.5 rounded-full border border-[#C6A66B]/40 text-[#C6A66B] hover:bg-[#C6A66B]/10 transition-colors">{q}</button>
                    ))}
                </div>

                <div className="p-4 pt-2">
                    <div className="relative">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') send(input); }}
                            className="w-full bg-white/5 border border-white/10 rounded-xl h-12 pl-4 pr-12 text-sm text-white placeholder-gray-500 outline-none focus:border-[#C6A66B]/60 transition-all"
                            placeholder="Ask about your resume, keywords, interview…"
                        />
                        <button onClick={() => send(input)} disabled={!input.trim()} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#C6A66B] flex items-center justify-center text-black hover:opacity-90 transition-opacity disabled:opacity-40">
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex-1 max-w-[320px] h-[560px] glass-card rounded-2xl hidden md:flex flex-col border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-[#15171D]/70 relative overflow-hidden z-10 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-white tracking-wide"><Sparkles className="w-4 h-4 text-[#C6A66B]" /> Your latest check</div>
                {scan ? (
                    <div className="mt-6 space-y-5">
                        <div>
                            <div className="text-5xl font-black text-[#5AC8A5]">{scan.overall_score}%</div>
                            <div className="text-xs text-gray-400 mt-1">keyword match estimate</div>
                        </div>
                        <div className="text-sm text-gray-300"><span className="text-[#5AC8A5] font-bold">{scan.matched_skills.length} matched</span> · <span className="text-[#C6A66B] font-bold">{scan.missing_skills.length} missing</span></div>
                        <div>
                            <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-2">Top missing</div>
                            <div className="flex flex-wrap gap-2">
                                {scan.missing_skills.slice(0, 8).map(k => <span key={k} className="text-[11px] px-2 py-1 rounded-md border border-[#C6A66B]/40 text-[#C6A66B]">{k}</span>)}
                                {!scan.missing_skills.length && <span className="text-sm text-gray-400">None — full coverage.</span>}
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed">Only add a missing keyword if you can demonstrate it in an interview.</p>
                    </div>
                ) : (
                    <p className="mt-6 text-sm text-gray-400 leading-relaxed">No check saved yet. Run Resume Studio with a job description + your resume text — your score and missing keywords will appear here, and I'll answer from them.</p>
                )}
            </div>
        </div>
    );
};
