import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.services.nlp_service import NLPService

def run_evaluation():
    nlp = NLPService()
    
    # Mock "Labeled" Test Dataset
    # (Resume Text, Job Description, Expected Skills found)
    test_cases = [
        {
            "resume": "Experienced Python developer with FastAPI and React background. Worked with MongoDB.",
            "jd": "Needed: Python expert with experience in FastAPI and MongoDB.",
            "expected_skills": ["Python", "FastAPI", "MongoDB"]
        },
        {
            "resume": "Junior dev with Node.js and REST API knowledge.",
            "jd": "Senior Python role requiring Docker and AWS.",
            "expected_skills": ["Python", "Docker", "AWS"]
        }
    ]

    total_precision = 0
    total_recall = 0
    total_f1 = 0

    print("--- NLP CORE EVALUATION ---")
    for i, case in enumerate(test_cases):
        results = nlp.evaluate(case["resume"], case["jd"])
        matched = set(results["matched_skills"])
        missing = set(results["missing_skills"])
        actual_present_in_resume = set(nlp._extract_skills(case["resume"]))
        
        # Calculate Metrics based on Skill Extraction
        true_positives = len(matched)
        false_positives = len(actual_present_in_resume - set(case["expected_skills"]))
        false_negatives = len(missing)

        precision = true_positives / (true_positives + false_positives) if (true_positives + false_positives) > 0 else 0
        recall = true_positives / (true_positives + false_negatives) if (true_positives + false_negatives) > 0 else 0
        f1 = 2 * (precision * recall) / (precision + recall) if (precision + recall) > 0 else 0

        total_precision += precision
        total_recall += recall
        total_f1 += f1

        print(f"Case {i+1}: Score={results['overall_score']} | P={precision:.2f} R={recall:.2f} F1={f1:.2f}")

    avg_p = total_precision / len(test_cases)
    avg_r = total_recall / len(test_cases)
    avg_f1 = total_f1 / len(test_cases)

    print("\n--- FINAL METRICS ---")
    print(f"Average Precision: {avg_p:.2f}")
    print(f"Average Recall: {avg_r:.2f}")
    print(f"Average F1 Score: {avg_f1:.2f}")

if __name__ == "__main__":
    run_evaluation()
