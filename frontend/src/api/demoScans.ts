// Demo-workspace scans: stored only in this browser when no backend is
// configured. Never invented — only checks the user actually ran here.
const KEY = 'hs_demo_scans';

export interface DemoScan {
  job_role: string;
  overall_score: number;
  breakdown: { semantic_match: number; skill_match: number; keyword_relevance: number };
  matched_skills: string[];
  missing_skills: string[];
  timestamp: string;
}

export function loadDemoScans(): DemoScan[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

export function saveDemoScan(scan: DemoScan) {
  const scans = [scan, ...loadDemoScans()].slice(0, 50);
  localStorage.setItem(KEY, JSON.stringify(scans));
  return scans;
}

const STOP = new Set('the and for with you your are will have has from this that our who can all any per job work team role years year experience required requirements skills ability strong using use used including include includes within across into about their they them then than such other more most well good new high'.split(' '));

export function keywordCheck(resume: string, jd: string) {
  const words = Array.from(new Set((jd.toLowerCase().match(/[a-z][a-z+#.]{2,}/g) || [])
    .filter(w => !STOP.has(w)))).slice(0, 40);
  const hay = resume.toLowerCase();
  const matched = words.filter(w => hay.includes(w));
  const missing = words.filter(w => !hay.includes(w));
  const score = words.length ? Math.round((matched.length / words.length) * 100) : 0;
  return { words, matched, missing, score };
}
