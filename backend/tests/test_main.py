import pytest
from fastapi.testclient import TestClient
from main import app
from app.core.database import get_database

client = TestClient(app)

# Note: In a real test, we would use a mock DB or a test DB.
# For demonstration, we'll test the endpoint logic.

def test_auth_flow():
    # 1. Signup
    signup_data = {
        "email": "test@example.com",
        "password": "securepassword123",
        "full_name": "Test User"
    }
    # We ignore if user exists for this demo test
    client.post("/auth/signup", json=signup_data)

    # 2. Login
    login_response = client.post("/auth/login", data={
        "username": "test@example.com",
        "password": "securepassword123"
    })
    assert login_response.status_code == 200
    token = login_response.json()["access_token"]
    assert token is not None
    return token

def test_protected_evaluate_unauthorized():
    response = client.post("/evaluate", data={"jd": "Python Developer"})
    # Should fail because no token provided
    assert response.status_code == 401

def test_protected_evaluate_authorized():
    token = test_auth_flow()
    headers = {"Authorization": f"Bearer {token}"}
    
    # Mock a PDF upload
    file_content = b"%PDF-1.4 test content" 
    files = {"file": ("resume.pdf", file_content, "application/pdf")}
    
    response = client.post(
        "/evaluate", 
        data={"jd": "Need a Python expert"}, 
        files=files,
        headers=headers
    )
    
    assert response.status_code == 200
    assert "overall_score" in response.json()
    assert "feedback" in response.json()
