// Local demo workspace auth — used only when no backend (VITE_API_URL) is
// configured. Accounts live in this browser only; no email confirmation is
// sent or needed. Passwords are stored as salted SHA-256 hashes, never plain.
const KEY = 'hs_demo_accounts';

type Account = { email: string; full_name: string; salt: string; hash: string };

function load(): Account[] {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}
function save(a: Account[]) { localStorage.setItem(KEY, JSON.stringify(a)); }

async function hash(salt: string, password: string): Promise<string> {
    const data = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function demoSignup(email: string, password: string, fullName: string) {
    const e = email.trim().toLowerCase();
    const accounts = load();
    if (accounts.some(a => a.email === e)) throw new Error('Account already exists in this browser — sign in instead.');
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b => b.toString(16).padStart(2, '0')).join('');
    accounts.push({ email: e, full_name: fullName || e.split('@')[0], salt, hash: await hash(salt, password) });
    save(accounts);
    return { email: e, full_name: fullName || e.split('@')[0] };
}

export async function demoLogin(email: string, password: string) {
    const e = email.trim().toLowerCase();
    const acct = load().find(a => a.email === e);
    // First time in this browser/origin: create the demo workspace account
    // instead of dead-ending with "Authentication failed". Accounts are
    // per-origin, so a new preview URL has no account until this runs.
    if (!acct) return demoSignup(e, password, '');
    if ((await hash(acct.salt, password)) !== acct.hash) throw new Error('Incorrect password for this demo account. Use "Reset demo password" below if you forgot it.');
    return { email: acct.email, full_name: acct.full_name };
}

export async function demoResetPassword(email: string, next: string) {
    const e = email.trim().toLowerCase();
    const accounts = load();
    const acct = accounts.find(a => a.email === e);
    if (!acct) return demoSignup(e, next, '');
    acct.hash = await hash(acct.salt, next);
    save(accounts);
    return { email: acct.email, full_name: acct.full_name };
}

export async function demoChangePassword(email: string, current: string, next: string) {
    const e = email.trim().toLowerCase();
    const accounts = load();
    const acct = accounts.find(a => a.email === e);
    if (!acct) throw new Error('No demo account for this email in this browser.');
    if ((await hash(acct.salt, current)) !== acct.hash) throw new Error('Current password is incorrect.');
    acct.hash = await hash(acct.salt, next);
    save(accounts);
}
