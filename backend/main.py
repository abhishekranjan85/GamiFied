from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from pydantic import BaseModel
import hashlib
from typing import Optional, List

app = FastAPI()

# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- MongoDB ----------------
MONGO_URI = "mongodb+srv://alokmehta833_db_user:EXKlXHR2LKLG1wry@cluster0.i08ajsr.mongodb.net/gamefield?appName=Cluster0"

client = MongoClient(MONGO_URI)
db = client["quiz_app"]
users = db["users"]
colleges = db["colleges"]  # New collection for college rankings

# ---------------- Models ----------------
class SignupData(BaseModel):
    name: str
    email: str
    username: str
    college: str
    password: str

class LoginData(BaseModel):
    username: str
    password: str

class AuthData(BaseModel):
    username: str
    password: str

# ---------------- HELPERS ----------------

def calculate_level(score: int) -> int:
    if score < 25:
        return 0  # Below 25 - No level
    elif score >= 25 and score <= 70:
        return 1  # First level: 25-70
    elif score >= 71 and score <= 85:
        return 2  # Second level: 71-85
    elif score >= 86 and score <= 95:
        return 3  # Third level: 86-95
    else:  # score > 95
        return 4  # Fourth level: 96-100

def calculate_badges(level: int):
    badges = []
    if level >= 1:
        badges.append("Eco Beginner")
    if level >= 2:
        badges.append("Green Learner")
    if level >= 3:
        badges.append("Eco Warrior")
    if level >= 4:
        badges.append("Sustainability Master")
    return badges

def add_activity(user, text, points=0):
    activity = user.get("recentActivity", [])
    activity.insert(0, {
        "text": text,
        "points": points
    })
    return activity[:5]   # keep last 5 only

def hash_password(password: str):
    return hashlib.sha256(password.encode()).hexdigest()

def update_college_ranking(college_name: str, user_score: int, username: str):
    """Update college ranking when a user scores"""
    college = colleges.find_one({"name": college_name})
    
    if college:
        # Update existing college
        total_students = college.get("total_students", 0)
        total_score = college.get("total_score", 0) + user_score
        
        # Update top students
        top_students = college.get("top_students", [])
        if username not in top_students:
            # Get all students from this college with their scores
            college_users = users.find({"college": college_name}, {"username": 1, "score": 1})
            all_students = [(u["username"], u.get("score", 0)) for u in college_users]
            all_students.sort(key=lambda x: x[1], reverse=True)
            top_students = [student[0] for student in all_students[:5]]  # Top 5 students
        
        colleges.update_one(
            {"name": college_name},
            {"$set": {
                "total_students": total_students,
                "total_score": total_score,
                "average_score": total_score / total_students if total_students > 0 else 0,
                "top_students": top_students
            }}
        )
    else:
        # Create new college entry
        colleges.insert_one({
            "name": college_name,
            "total_students": 1,
            "total_score": user_score,
            "average_score": user_score,
            "top_students": [username],
            "badge": None  # Will be assigned based on ranking
        })

# ---------------- Signup ----------------
@app.post("/signup")
def signup(data: SignupData):
    # Check if username exists
    if users.find_one({"username": data.username}):
        raise HTTPException(status_code=400, detail="Username already exists")
    
    # Check if email exists
    if users.find_one({"email": data.email}):
        raise HTTPException(status_code=400, detail="Email already exists")

    user = {
        "name": data.name,
        "email": data.email,
        "username": data.username,
        "college": data.college,
        "password": hash_password(data.password),
        "score": 0,
        "level": 1,
        "badges": [],
        "notifications": 0,
        "streak": 0,
        "carbonSaved": 0,
        "recentActivity": [],
        "subjectCertificates": [],
        "levelCertificates": []
    }

    users.insert_one(user)
    
    # Update college rankings
    update_college_ranking(data.college, 0, data.username)

    # Remove sensitive fields
    user.pop("password", None)
    user.pop("_id", None)

    return {
        "success": True,
        "user": user
    }

# ---------------- Login ----------------
@app.post("/login")
def login(data: LoginData):
    user = users.find_one({"username": data.username})

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user["password"] != hash_password(data.password):
        raise HTTPException(status_code=401, detail="Wrong password")

    user.pop("password", None)
    user.pop("_id", None)

    return {
        "success": True,
        "user": user
    }

# ---------------- Get User ----------------
@app.get("/user/{username}")
def get_user(username: str):
    user = users.find_one({"username": username})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # --------------------
    # CORE CALCULATIONS
    # --------------------
    score = user.get("score", 0)
    old_level = user.get("level", 1)
    old_rank = user.get("rank", None)

    level = calculate_level(score)
    badges = calculate_badges(level)

    # Rank calculation
    rank = users.count_documents({"score": {"$gt": score}}) + 1

    # --------------------
    # RECENT ACTIVITY LOGIC
    # --------------------
    recent_activity = user.get("recentActivity", [])

    # Level up activity
    if level > old_level:
        recent_activity.insert(0, {
            "text": f"Level Up! Reached Level {level}",
            "points": 0
        })

    # Rank improvement activity
    if old_rank and rank < old_rank:
        recent_activity.insert(0, {
            "text": f"Rank improved to #{rank}",
            "points": 0
        })

    # keep only last 5
    recent_activity = recent_activity[:5]

    # --------------------
    # PERSIST EVERYTHING
    # --------------------
    users.update_one(
        {"username": username},
        {"$set": {
            "level": level,
            "badges": badges,
            "rank": rank,
            "recentActivity": recent_activity
        }}
    )

    # --------------------
    # RESPONSE
    # --------------------
    return {
        "username": user["username"],
        "name": user.get("name", ""),
        "email": user.get("email", ""),
        "college": user.get("college", ""),
        "score": score,
        "level": level,
        "rank": rank,
        "badges": badges,
        "notifications": user.get("notifications", 0),
        "streak": user.get("streak", 0),
        "carbonSaved": user.get("carbonSaved", 0),
        "recentActivity": recent_activity,
        "subjectCertificates": user.get("subjectCertificates", []),
        "levelCertificates": user.get("levelCertificates", [])
    }

# ---------------- Quiz Submit ----------------
@app.post("/quiz/submit")
def submit_quiz(data: dict):
    username = data["username"]
    domain = data["domain"]
    quiz_score = data["score"]

    user = users.find_one({"username": username})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    old_score = user.get("score", 0)
    old_level = user.get("level", 1)

    total_score = old_score + quiz_score
    level = calculate_level(total_score)
    badges = calculate_badges(level)

    # ---- Certificates ----
    subject_certs = set(user.get("subjectCertificates", []))
    new_subject = domain not in subject_certs
    subject_certs.add(domain)

    level_certs = set(user.get("levelCertificates", []))
    for i in range(1, level + 1):
        level_certs.add(i)

    # ---- Activity ----
    activity = user.get("recentActivity", [])

    activity = add_activity(
        user,
        f"Completed {domain} quiz",
        quiz_score
    )

    if level > old_level:
        activity = add_activity(
            {"recentActivity": activity},
            f"Level Up! Reached Level {level}"
        )

    if new_subject:
        activity = add_activity(
            {"recentActivity": activity},
            f"Earned certificate in {domain}"
        )

    users.update_one(
        {"username": username},
        {"$set": {
            "score": total_score,
            "level": level,
            "badges": badges,
            "recentActivity": activity,
            "subjectCertificates": list(subject_certs),
            "levelCertificates": list(level_certs)
        }}
    )
    
    # Update college ranking with new score
    if "college" in user:
        update_college_ranking(user["college"], quiz_score, username)

    return {"success": True}

# ---------------- LEADERBOARD (Individual) ----------------
@app.get("/leaderboard")
def leaderboard():
    cursor = users.find(
        {},
        {
            "_id": 0,
            "username": 1,
            "name": 1,
            "college": 1,
            "score": 1,
            "level": 1,
            "subjectCertificates": 1,
            "levelCertificates": 1
        }
    ).sort("score", -1)

    leaderboard = []
    for user in cursor:
        leaderboard.append({
            "username": user.get("username"),
            "name": user.get("name", user.get("username")),
            "college": user.get("college", "Not Specified"),
            "score": user.get("score", 0),
            "level": user.get("level", 1),
            "subjectCertificates": user.get("subjectCertificates", []),
            "levelCertificates": user.get("levelCertificates", [])
        })

    return leaderboard

# ---------------- COLLEGE LEADERBOARD (New) ----------------
@app.get("/college-leaderboard")
def college_leaderboard():
    """Get college rankings with medals"""
    cursor = colleges.find({}, {"_id": 0}).sort("total_score", -1)
    
    college_list = []
    for i, college in enumerate(cursor):
        medal = None
        if i == 0:
            medal = "gold"
        elif i == 1:
            medal = "silver"
        elif i == 2:
            medal = "bronze"
            
        college_list.append({
            "rank": i + 1,
            "college": college.get("name"),
            "total_students": college.get("total_students", 0),
            "total_score": college.get("total_score", 0),
            "average_score": round(college.get("average_score", 0), 2),
            "top_students": college.get("top_students", [])[:3],  # Top 3 students
            "medal": medal
        })
    
    return college_list

# ---------------- Certificates ----------------
@app.get("/certificates/{username}")
def get_certificates(username: str):
    user = users.find_one({"username": username})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "username": username,
        "subjectCertificates": user.get("subjectCertificates", []),
        "levelCertificates": user.get("levelCertificates", [])
    }

# ---------------- Profile ----------------
@app.get("/profile/{username}")
def get_profile(username: str):
    user = users.find_one({"username": username})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    score = user.get("score", 0)
    level = calculate_level(score)
    badges = calculate_badges(level)
    rank = users.count_documents({"score": {"$gt": score}}) + 1

    return {
        "username": user["username"],
        "name": user.get("name", ""),
        "email": user.get("email", ""),
        "college": user.get("college", ""),
        "score": score,
        "level": level,
        "rank": rank,
        "badges": badges,
        "streak": user.get("streak", 0),
        "carbonSaved": user.get("carbonSaved", 0),
        "subjectCertificates": user.get("subjectCertificates", []),
        "levelCertificates": user.get("levelCertificates", [])
    }