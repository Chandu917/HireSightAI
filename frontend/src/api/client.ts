import axios from 'axios';

// Production must set VITE_API_URL to the deployed backend. Without it we do
// NOT silently call localhost (unreachable for visitors) — AuthPage falls
// back to a clearly-labelled local demo workspace instead.
export const API_URL: string | undefined = import.meta.env.VITE_API_URL || undefined;
export const apiConfigured = Boolean(API_URL);
// Demo workspace = no backend configured OR signed in with a local demo
// account. In demo mode inner pages must use local data only: no backend
// calls, no "Failed to fetch" toasts.
export const isDemoMode = () => !apiConfigured || localStorage.getItem('token') === 'demo-local';

const api = axios.create({ baseURL: API_URL || 'http://localhost:8000', timeout: 15000 });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token && token !== 'demo-local') config.headers.Authorization = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const url: string = error.config?.url || '';
        // Never reload on auth errors — that hid "incorrect password" and
        // looked like sign-in silently doing nothing.
        if (error.response?.status === 401 && !url.includes('/auth/')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.dispatchEvent(new Event('hs-auth-cleared'));
        }
        return Promise.reject(error);
    }
);

export default api;
