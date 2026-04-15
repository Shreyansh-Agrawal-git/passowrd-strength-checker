from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
import math
from typing import List, Dict, Any

app = FastAPI(title="Password Strength Checker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

COMMON_PASSWORDS = {
    "password", "123456", "password1", "12345678", "qwerty", "abc123",
    "monkey", "1234567", "letmein", "trustno1", "dragon", "baseball",
    "iloveyou", "master", "sunshine", "ashley", "bailey", "passw0rd",
    "shadow", "123123", "654321", "superman", "qazwsx", "michael",
    "football", "welcome", "jesus", "ninja", "mustang", "password2",
    "admin", "login", "hello", "charlie", "donald", "password123",
    "qwerty123", "iloveyou1", "1q2w3e4r", "pass", "test", "sample",
    "changeme", "secret", "user", "root", "toor", "pass1234"
}

KEYBOARD_PATTERNS = [
    "qwerty", "asdf", "zxcv", "qwertyuiop", "asdfghjkl", "zxcvbnm",
    "1234567890", "0987654321", "qweasdzxc", "!@#$%^&*()"
]


def detect_keyboard_pattern(password: str) -> bool:
    lower = password.lower()
    for pattern in KEYBOARD_PATTERNS:
        for i in range(len(pattern) - 2):
            if pattern[i:i+4] in lower:
                return True
    return False


def detect_repeated_chars(password: str) -> bool:
    for i in range(len(password) - 2):
        if password[i] == password[i+1] == password[i+2]:
            return True
    return False


def calculate_entropy(password: str) -> float:
    charset_size = 0
    if re.search(r'[a-z]', password): charset_size += 26
    if re.search(r'[A-Z]', password): charset_size += 26
    if re.search(r'[0-9]', password): charset_size += 10
    if re.search(r'[!@#$%^&*()_+\-=\[\]{}|;:,.<>?/~`"\'\\]', password): charset_size += 32
    if charset_size == 0:
        return 0
    return len(password) * math.log2(charset_size)


class PasswordRequest(BaseModel):
    password: str
    context: str = "general"  # general, company, resume


def check_password(password: str, context: str) -> Dict[str, Any]:
    issues = []
    suggestions = []
    bonuses = []
    score = 0

    # --- LENGTH ---
    length = len(password)
    min_len = 14 if context == "company" else 10 if context == "resume" else 8

    if length == 0:
        return {
            "score": 0, "label": "Empty", "color": "#555",
            "issues": ["Password is empty."],
            "suggestions": ["Enter a password to begin analysis."],
            "bonuses": [], "breakdown": [], "entropy": 0
        }

    if length >= min_len + 4:
        score += 2.5
        bonuses.append(f"Excellent length ({length} characters)")
    elif length >= min_len:
        score += 1.5
        bonuses.append(f"Good length ({length} characters)")
    elif length >= min_len - 2:
        score += 0.5
        issues.append(f"Password is a bit short ({length} chars, recommended {min_len}+)")
        suggestions.append(f"Add {min_len - length + 2} or more characters to meet {context} standards")
    else:
        issues.append(f"Password is too short ({length} chars, minimum {min_len} for {context})")
        suggestions.append(
            f"Increase length to at least {min_len} characters — longer passwords are exponentially harder to crack"
        )

    # --- CHARACTER CLASSES ---
    has_lower = bool(re.search(r'[a-z]', password))
    has_upper = bool(re.search(r'[A-Z]', password))
    has_digit = bool(re.search(r'[0-9]', password))
    has_special = bool(re.search(r'[!@#$%^&*()_+\-=\[\]{}|;:,.<>?/~`"\'\\]', password))
    class_count = sum([has_lower, has_upper, has_digit, has_special])

    if has_lower:
        bonuses.append("Contains lowercase letters")
    else:
        issues.append("Missing lowercase letters")
        suggestions.append("Add lowercase letters (a-z) to increase character variety")

    if has_upper:
        bonuses.append("Contains uppercase letters")
    else:
        issues.append("Missing uppercase letters")
        suggestions.append("Mix in uppercase letters (A-Z) — avoid placing them only at the start")

    if has_digit:
        bonuses.append("Contains numbers")
    else:
        issues.append("No numbers present")
        suggestions.append("Include numbers (0-9) — avoid predictable sequences like '123'")

    if has_special:
        bonuses.append("Contains special characters")
    else:
        issues.append("No special characters")
        suggestions.append("Add special characters like !@#$%^&* — they dramatically increase complexity")

    if class_count == 4:
        score += 2.5
    elif class_count == 3:
        score += 1.5
    elif class_count == 2:
        score += 0.5

    # --- COMMON PASSWORD CHECK ---
    if password.lower() in COMMON_PASSWORDS:
        score = max(0, score - 3)
        issues.append("This is a commonly used / breached password")
        suggestions.append(
            "Avoid passwords found in breach lists — use a passphrase or a password manager"
        )

    # --- KEYBOARD PATTERN ---
    if detect_keyboard_pattern(password):
        score = max(0, score - 1.5)
        issues.append("Contains keyboard pattern (e.g. qwerty, asdf, 1234)")
        suggestions.append("Avoid sequential keyboard paths — they are easily guessed by attackers")

    # --- REPEATED CHARACTERS ---
    if detect_repeated_chars(password):
        score = max(0, score - 1)
        issues.append("Contains 3+ repeated consecutive characters (e.g. aaa, 111)")
        suggestions.append("Avoid character repetition — use varied characters throughout")

    # --- SEQUENTIAL NUMBERS/LETTERS ---
    if re.search(r'(012|123|234|345|456|567|678|789|890|abc|bcd|cde|def)', password.lower()):
        score = max(0, score - 0.5)
        issues.append("Contains sequential characters (e.g. 123, abc)")
        suggestions.append("Replace sequential runs with random characters")

    # --- ENTROPY BONUS ---
    entropy = calculate_entropy(password)
    if entropy >= 80:
        score += 2
        bonuses.append(f"Very high entropy ({entropy:.0f} bits)")
    elif entropy >= 60:
        score += 1.5
        bonuses.append(f"High entropy ({entropy:.0f} bits)")
    elif entropy >= 40:
        score += 1
        bonuses.append(f"Moderate entropy ({entropy:.0f} bits)")
    elif entropy >= 25:
        score += 0.5
    else:
        issues.append(f"Low entropy ({entropy:.0f} bits) — password is too predictable")
        suggestions.append("Increase password complexity to raise entropy above 60 bits")

    # --- CONTEXT-SPECIFIC RULES ---
    if context == "company":
        if not has_special:
            score = max(0, score - 0.5)
        if length < 12:
            score = max(0, score - 0.5)
            issues.append("Company-grade passwords should be at least 12–14 characters")
            suggestions.append(
                "For corporate environments, use 14+ character passwords with all 4 character classes"
            )
        if class_count < 3:
            issues.append("Company standards require 3+ character types")
            suggestions.append(
                "Use uppercase, lowercase, numbers, and symbols for compliance-grade security"
            )
    elif context == "resume":
        if length < 10:
            issues.append("Resume/professional accounts need stronger passwords")
            suggestions.append(
                "Use at least 10–12 characters — resume portals hold sensitive personal and career info"
            )

    # Clamp score 0–10
    score = min(10, max(0, round(score, 1)))

    # Label + color
    if score >= 8.5:
        label, color = "Exceptional", "#00e676"
    elif score >= 7:
        label, color = "Strong", "#69f0ae"
    elif score >= 5:
        label, color = "Moderate", "#ffeb3b"
    elif score >= 3:
        label, color = "Weak", "#ff9800"
    else:
        label, color = "Very Weak", "#f44336"

    breakdown = [
        {"category": "Length",           "detail": f"{length} characters",                                          "ok": length >= min_len},
        {"category": "Lowercase",         "detail": "a-z present" if has_lower else "Missing",                      "ok": has_lower},
        {"category": "Uppercase",         "detail": "A-Z present" if has_upper else "Missing",                      "ok": has_upper},
        {"category": "Numbers",           "detail": "0-9 present" if has_digit else "Missing",                      "ok": has_digit},
        {"category": "Symbols",           "detail": "Special chars present" if has_special else "Missing",          "ok": has_special},
        {"category": "Common Password",   "detail": "Not in breach list" if password.lower() not in COMMON_PASSWORDS else "Found in breach list", "ok": password.lower() not in COMMON_PASSWORDS},
        {"category": "Keyboard Patterns", "detail": "None detected" if not detect_keyboard_pattern(password) else "Detected",   "ok": not detect_keyboard_pattern(password)},
        {"category": "Char Repetition",   "detail": "None detected" if not detect_repeated_chars(password) else "Detected",     "ok": not detect_repeated_chars(password)},
        {"category": "Entropy",           "detail": f"{entropy:.0f} bits",                                         "ok": entropy >= 50},
    ]

    return {
        "score": score,
        "label": label,
        "color": color,
        "issues": issues,
        "suggestions": suggestions,
        "bonuses": bonuses,
        "breakdown": breakdown,
        "entropy": round(entropy, 1),
    }


@app.post("/check")
def check(req: PasswordRequest):
    return check_password(req.password, req.context)


@app.get("/")
def root():
    return {"message": "Password Strength Checker API is running ✅"}
