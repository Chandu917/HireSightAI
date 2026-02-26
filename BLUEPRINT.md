# 🚀 HIRE SIGHT AI - MASTER BLUEPRINT

This document serves as the final product blueprint and development reference for HireSight AI.

## 🏗 SYSTEM ARCHITECTURE

### Backend
* **FastAPI**: Modular structure for scalability.
* **NLP Core**: Sentence-Transformers (`all-MiniLM-L6-v2`) for semantic embeddings.
* **Scoring**: Weighted multi-factor algorithm (Semantic, Skills, Experience, Keywords).
* **Database**: MongoDB (Production-grade async operations).
* **Security**: JWT authentication with protected routes and file validation.

### Frontend
* **React (Vite) + TypeScript**: Modern, performant core.
* **Design**: Tailwind CSS with Framer Motion for high-end Glassmorphism aesthetics.
* **Responsiveness**: Fully adaptive for mobile, tablet, and desktop.

---

## 🌐 LANDING PAGE & UX
* **Hero**: "Elevate Your Career with AI Precision."
* **Aesthetics**: Dark gradient background (#0f172a) with animated blobs and motion particles.
* **Upload**: Interactive drag-and-drop zone with animated states (idle, dragging, analyzing).
* **Feedback**: High-performance toast notification system (not browser alerts).

---

## 🔐 AUTHENTICATION & DASHBOARD
* **Flow**: Secure Signup/Login with JWT stored in local storage/protected context.
* **Dashboard Layout**: Sidebar-driven navigation (Overview, Scans, Insights, Settings).
* **Visuals**: Radar charts for skill coverage, heatmaps, and AI-driven career suggestions.

---

## 🧠 NLP ENGINE DETAILS
1. **Parsing**: PDF/DOCX extraction.
2. **Analysis**: 
    * 50% Semantic similarity (Sentence-BERT).
    * 20% Skill match.
    * 20% Experience relevance.
    * 10% Keyword density.
3. **Explainable AI**: Matches vs. Gaps with actionable feedback.

---

## 🚀 PRODUCTION STANDARDS
* Secure file validation & rate limiting.
* Environment variable protection.
* Clean, production-ready console logs.
* Deployment to Vercel (Frontend) and Render (Backend).

---
*“This looks like a funded AI startup.”*
