from sentence_transformers import SentenceTransformer, util
import torch
import re
from typing import List, Dict

class NLPService:
    def __init__(self):
        # Premium model for semantic similarity
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        # Core skill sets for extraction (could be expanded or moved to DB)
        self.skill_database = [
            "Python", "FastAPI", "React", "Node.js", "MongoDB", "PostgreSQL", 
            "Docker", "Kubernetes", "AWS", "TensorFlow", "PyTorch", "NLP", 
            "Machine Learning", "System Design", "JWT", "REST API"
        ]

    def evaluate(self, resume_text: str, job_description: str) -> Dict:
        # 1. Semantic Similarity (Sentence-BERT)
        resume_emb = self.model.encode(resume_text, convert_to_tensor=True)
        jd_emb = self.model.encode(job_description, convert_to_tensor=True)
        semantic_score = float(util.cos_sim(resume_emb, jd_emb)[0][0]) * 100

        # 2. Skill Extraction & Match
        extracted_skills = self._extract_skills(resume_text)
        required_skills = self._extract_skills(job_description)
        
        matches = set(extracted_skills).intersection(set(required_skills))
        missing = set(required_skills) - set(extracted_skills)
        
        skill_score = (len(matches) / len(required_skills) * 100) if required_skills else 100

        # 3. Keyword Density (Simple factor)
        # In a real scenario, this would be more complex
        keyword_score = self._calculate_keyword_density(resume_text, required_skills)

        # 4. Weighted Multi-factor Scoring
        # 50% Semantic, 30% Skill Match, 20% Keyword Density
        overall_score = (semantic_score * 0.5) + (skill_score * 0.3) + (keyword_score * 0.2)

        # 5. Explainable AI Feedback
        feedback = self._generate_feedback(overall_score, matches, missing)

        return {
            "overall_score": round(overall_score, 2),
            "breakdown": {
                "semantic_match": round(semantic_score, 2),
                "skill_match": round(skill_score, 2),
                "keyword_relevance": round(keyword_score, 2)
            },
            "matched_skills": list(matches),
            "missing_skills": list(missing),
            "feedback": feedback
        }

    def _extract_skills(self, text: str) -> List[str]:
        found_skills = []
        for skill in self.skill_database:
            if re.search(r'\b' + re.escape(skill) + r'\b', text, re.IGNORECASE):
                found_skills.append(skill)
        return found_skills

    def _calculate_keyword_density(self, text: str, required_skills: List[str]) -> float:
        if not required_skills: return 100
        count = 0
        words = text.lower().split()
        for skill in required_skills:
            count += words.count(skill.lower())
        
        # Normalize: say 5 mentions of core skills is a "perfect" density for relevance
        density = (count / (len(required_skills) * 2)) * 100
        return min(density, 100)

    def _generate_feedback(self, score, matches, missing):
        if score > 80:
            msg = "Excellent match! Your profile strongly aligns with the core requirements."
        elif score > 60:
            msg = "Good match, but some key areas could be strengthened."
        else:
            msg = "Low match. Consider tailoring your experience to hit these missing keywords."
            
        if missing:
            msg += f" High priority skills to add: {', '.join(list(missing)[:3])}."
        
        return msg
