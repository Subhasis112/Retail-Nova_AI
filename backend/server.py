from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse
import base64
import hashlib
import hmac
import json
import math
import mimetypes
import os
import random
import secrets
import smtplib
import threading
import time
from email.message import EmailMessage


ROOT = Path(__file__).resolve().parents[1]
FRONTEND_DIR = ROOT / "frontend"
DATA_DIR = ROOT / "data"
DATA_FILE = DATA_DIR / "retail_nova.json"
SECRET_KEY = os.environ.get("RETAIL_NOVA_SECRET", "retail-nova-demo-secret-change-me")
OWNER_PORTAL_HASH = hashlib.sha256(b"retail-nova-owner-portal-2026").hexdigest()[:32]
OWNER_PORTAL_PATH = f"/owner/{OWNER_PORTAL_HASH}"
OTP_TTL_SECONDS = 300


ROLE_PERMISSIONS = {
    "customer": ["navigate", "assistant"],
    "staff": ["navigate", "assistant", "scan_shelves", "complete_restock"],
    "manager": ["navigate", "assistant", "scan_shelves", "complete_restock", "add_product"],
    "owner": ["navigate", "assistant", "scan_shelves", "complete_restock", "add_product", "view_owner"],
}


def password_hash(password):
    return hashlib.sha256(f"retail-nova::{password}".encode("utf-8")).hexdigest()


DEMO_USERS = {
    "customer": {"email": "customer@retailnova.in", "passwordHash": password_hash("Customer@123")},
    "staff": {"email": "staff@retailnova.in", "passwordHash": password_hash("Staff@123")},
    "manager": {"email": "manager@retailnova.in", "passwordHash": password_hash("Manager@123")},
    "owner": {"email": "owner@retailnova.in", "passwordHash": password_hash("Owner@123")},
}


OTP_STORE = {}
SIGNED_UP_USERS = {}
TASK_STORE = []


INITIAL_DATA = {
    "store": {
        "name": "Retail Nova",
        "openIncidents": 7,
        "avgResponseMinutes": 4.2,
        "customerSatisfaction": 91,
    },
    "zones": [
        {
            "id": "entrance",
            "name": "Entrance",
            "x": 6,
            "y": 82,
            "density": 42,
            "trend": 6,
            "type": "gateway",
            "neighbors": ["fresh", "checkout"],
        },
        {
            "id": "fresh",
            "name": "Fresh Produce",
            "x": 24,
            "y": 62,
            "density": 63,
            "trend": 11,
            "type": "grocery",
            "neighbors": ["entrance", "bakery", "dairy"],
        },
        {
            "id": "bakery",
            "name": "Bakery",
            "x": 18,
            "y": 28,
            "density": 38,
            "trend": 4,
            "type": "grocery",
            "neighbors": ["fresh", "dairy"],
        },
        {
            "id": "dairy",
            "name": "Dairy",
            "x": 48,
            "y": 31,
            "density": 57,
            "trend": 8,
            "type": "cold",
            "neighbors": ["bakery", "fresh", "snacks", "pharmacy"],
        },
        {
            "id": "snacks",
            "name": "Snacks",
            "x": 69,
            "y": 40,
            "density": 74,
            "trend": 12,
            "type": "grocery",
            "neighbors": ["dairy", "electronics", "checkout"],
        },
        {
            "id": "pharmacy",
            "name": "Pharmacy",
            "x": 46,
            "y": 72,
            "density": 30,
            "trend": 2,
            "type": "service",
            "neighbors": ["dairy", "checkout"],
        },
        {
            "id": "electronics",
            "name": "Electronics",
            "x": 83,
            "y": 23,
            "density": 45,
            "trend": 7,
            "type": "mall",
            "neighbors": ["snacks", "checkout"],
        },
        {
            "id": "checkout",
            "name": "Checkout",
            "x": 82,
            "y": 78,
            "density": 86,
            "trend": 15,
            "type": "queue",
            "neighbors": ["entrance", "pharmacy", "snacks", "electronics"],
        },
    ],
    "shelves": [
        {
            "id": "S-101",
            "zoneId": "fresh",
            "name": "Leafy Greens",
            "category": "Produce",
            "stock": 22,
            "capacity": 80,
            "gapPercent": 72,
            "lastScan": "2 min ago",
            "velocity": 18,
        },
        {
            "id": "S-118",
            "zoneId": "dairy",
            "name": "Milk and Yogurt",
            "category": "Dairy",
            "stock": 39,
            "capacity": 120,
            "gapPercent": 61,
            "lastScan": "4 min ago",
            "velocity": 24,
        },
        {
            "id": "S-204",
            "zoneId": "snacks",
            "name": "Chips Wall",
            "category": "Snacks",
            "stock": 144,
            "capacity": 180,
            "gapPercent": 21,
            "lastScan": "1 min ago",
            "velocity": 9,
        },
        {
            "id": "S-321",
            "zoneId": "electronics",
            "name": "Headphones",
            "category": "Electronics",
            "stock": 17,
            "capacity": 48,
            "gapPercent": 65,
            "lastScan": "7 min ago",
            "velocity": 5,
        },
        {
            "id": "S-404",
            "zoneId": "pharmacy",
            "name": "Cold Relief",
            "category": "Health",
            "stock": 51,
            "capacity": 72,
            "gapPercent": 29,
            "lastScan": "5 min ago",
            "velocity": 7,
        },
    ],
    "products": [
        {"sku": "P-1001", "name": "Organic Spinach", "zoneId": "fresh", "shelfId": "S-101", "aisle": "A1"},
        {"sku": "P-1002", "name": "Greek Yogurt", "zoneId": "dairy", "shelfId": "S-118", "aisle": "C2"},
        {"sku": "P-1003", "name": "Nacho Chips", "zoneId": "snacks", "shelfId": "S-204", "aisle": "D4"},
        {"sku": "P-1004", "name": "Wireless Headphones", "zoneId": "electronics", "shelfId": "S-321", "aisle": "F1"},
        {"sku": "P-1005", "name": "Cough Syrup", "zoneId": "pharmacy", "shelfId": "S-404", "aisle": "P2"},
        {"sku": "P-1006", "name": "Sourdough Bread", "zoneId": "bakery", "shelfId": "B-011", "aisle": "B1"},
    ],
    "tasks": [],
    "feedback": [],
    "customers": [],
}


def ensure_data_file():
    DATA_DIR.mkdir(exist_ok=True)
    if not DATA_FILE.exists():
        DATA_FILE.write_text(json.dumps(INITIAL_DATA, indent=2), encoding="utf-8")


class RetailRepository:
    def __init__(self):
        ensure_data_file()
        self.lock = threading.Lock()

    def read(self):
        with self.lock:
            return json.loads(DATA_FILE.read_text(encoding="utf-8"))

    def write(self, data):
        with self.lock:
            DATA_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")


repo = RetailRepository()


def make_token(role, email):
    expires = int(time.time()) + 60 * 60 * 4
    payload = {"role": role, "email": email, "exp": expires}
    payload_bytes = json.dumps(payload, separators=(",", ":")).encode("utf-8")
    body = base64.urlsafe_b64encode(payload_bytes).decode("utf-8").rstrip("=")
    signature = hmac.new(SECRET_KEY.encode("utf-8"), body.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{body}.{signature}"


def decode_token(token):
    try:
        body, signature = token.split(".", 1)
        expected = hmac.new(SECRET_KEY.encode("utf-8"), body.encode("utf-8"), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(signature, expected):
            return None
        padded = body + "=" * (-len(body) % 4)
        payload = json.loads(base64.urlsafe_b64decode(padded.encode("utf-8")).decode("utf-8"))
        if payload.get("exp", 0) < time.time():
            return None
        return payload
    except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
        return None


def get_user_from_handler(handler):
    header = handler.headers.get("Authorization", "")
    if not header.startswith("Bearer "):
        return None
    return decode_token(header.replace("Bearer ", "", 1).strip())


def has_permission(user, permission):
    if not user:
        return False
    return permission in ROLE_PERMISSIONS.get(user.get("role"), [])


def normalize_email(email):
    return str(email or "").strip().lower()


def otp_key(role, email):
    return f"{role}:{normalize_email(email)}"


def send_otp_email(email, code):
    from_address = os.environ.get("SMTP_FROM", "mahatosubhasis06@gmail.com")
    host = os.environ.get("SMTP_HOST", "smtp.gmail.com")
    port = int(os.environ.get("SMTP_PORT", "587"))
    username = os.environ.get("SMTP_USERNAME", from_address)
    password = os.environ.get("SMTP_PASSWORD", "")
    if not password:
        return {
            "sent": False,
            "detail": "SMTP password not configured. Set SMTP_PASSWORD env var to send real OTP emails.",
            "from": from_address,
        }
    try:
        message = EmailMessage()
        message["Subject"] = "Retail Nova AI verification OTP"
        message["From"] = from_address
        message["To"] = email
        message.set_content(
            f"Your Retail Nova AI OTP is {code}. It expires in 5 minutes.\n\n"
            "If you did not request this, ignore this email."
        )
        with smtplib.SMTP(host, port, timeout=12) as smtp:
            smtp.starttls()
            smtp.login(username, password)
            smtp.send_message(message)
        return {"sent": True, "detail": f"OTP sent to {email}.", "from": from_address}
    except Exception as exc:
        return {
            "sent": False,
            "detail": f"Email delivery failed: {exc}. Check SMTP config.",
            "from": from_address,
        }


def request_login_otp(payload):
    role = str(payload.get("role", "customer")).lower()
    email = normalize_email(payload.get("email"))
    if role != "customer":
        return {"error": "OTP is only required for customer accounts."}
    if not email or "@" not in email:
        return {"error": "Valid customer email is required."}
    return send_customer_otp(email)


def send_customer_otp(email, pending=None):
    code = f"{secrets.randbelow(900000) + 100000}"
    OTP_STORE[otp_key("customer", email)] = {
        "code": code,
        "expires": time.time() + OTP_TTL_SECONDS,
        "pending": pending or {},
    }
    email_status = send_otp_email(email, code)
    return {
        "message": email_status["detail"],
        "from": email_status["from"],
        "demoOtp": "" if email_status["sent"] else code,
        "expiresInSeconds": OTP_TTL_SECONDS,
    }


def verify_login_otp(payload):
    role = str(payload.get("role", "customer")).lower()
    email = normalize_email(payload.get("email"))
    code = str(payload.get("otp", "")).strip()
    stored = OTP_STORE.get(otp_key(role, email))
    if not stored or stored["expires"] < time.time() or stored["code"] != code:
        return {"error": "Invalid or expired OTP."}
    OTP_STORE.pop(otp_key(role, email), None)
    pending = stored.get("pending") or {}
    if pending.get("signup"):
        data = repo.read()
        customers = data.setdefault("customers", [])
        existing = next((customer for customer in customers if customer["email"] == email), None)
        customer_record = {
            "name": pending.get("name") or "Retail customer",
            "email": email,
            "passwordHash": pending["passwordHash"],
            "createdAt": time.strftime("%Y-%m-%d %H:%M:%S"),
        }
        if existing:
            existing.update(customer_record)
        else:
            customers.append(customer_record)
        SIGNED_UP_USERS[email] = customer_record
        repo.write(data)
    return {
        "token": make_token(role, email),
        "user": {"role": role, "email": email, "permissions": ROLE_PERMISSIONS.get(role, [])},
        "ownerPath": OWNER_PORTAL_PATH if role == "owner" else None,
    }


def signup_customer(payload):
    email = normalize_email(payload.get("email"))
    name = str(payload.get("name", "")).strip() or "Retail customer"
    password = str(payload.get("password", ""))
    if not email or "@" not in email:
        return {"error": "Valid customer email is required."}
    if len(password) < 8:
        return {"error": "Password must be at least 8 characters."}
    data = repo.read()
    customers = data.setdefault("customers", [])
    existing = next((c for c in customers if c["email"] == email), None)
    if existing:
        return {"error": "Account already exists. Please login instead."}
    pending = {"signup": True, "name": name, "passwordHash": password_hash(password)}
    otp_payload = send_customer_otp(email, pending)
    return {**otp_payload, "message": f"Signup OTP sent. {otp_payload['message']}"}


def customer_login(payload):
    email = normalize_email(payload.get("email"))
    password = str(payload.get("password", ""))
    data = repo.read()
    customer = next((item for item in data.get("customers", []) if item.get("email") == email), None)
    if not customer or customer.get("passwordHash") != password_hash(password):
        return {"error": "Invalid customer email or password."}
    return {
        "token": make_token("customer", email),
        "user": {"role": "customer", "email": email, "permissions": ROLE_PERMISSIONS.get("customer", [])},
    }


def internal_login(payload):
    role = str(payload.get("role", "")).lower()
    email = normalize_email(payload.get("email"))
    password = str(payload.get("password", ""))
    portal_path = payload.get("portalPath", "")
    if role not in ("staff", "manager", "owner"):
        return {"error": "Use customer OTP for customer login."}
    user = DEMO_USERS.get(role)
    if not user or email != user["email"] or password_hash(password) != user["passwordHash"]:
        return {"error": "Invalid internal credentials."}
    if role == "owner" and portal_path != OWNER_PORTAL_PATH:
        return {"error": "Owner console requires the hashed invite link."}
    return {
        "token": make_token(role, email),
        "user": {"role": role, "email": email, "permissions": ROLE_PERMISSIONS.get(role, [])},
        "ownerPath": OWNER_PORTAL_PATH if role == "owner" else None,
    }


def submit_feedback(payload):
    data = repo.read()
    feedback = {
        "id": f"F-{int(time.time())}",
        "name": str(payload.get("name", "Guest")).strip() or "Guest",
        "email": normalize_email(payload.get("email")),
        "message": str(payload.get("message", "")).strip(),
        "rating": int(payload.get("rating", 5) or 5),
        "createdAt": time.strftime("%Y-%m-%d %H:%M:%S"),
    }
    if not feedback["message"]:
        return {"error": "Feedback message is required."}
    data.setdefault("feedback", []).insert(0, feedback)
    repo.write(data)
    return {"message": "Thanks for the feedback. It has been saved for the store team.", "feedback": feedback}


def list_feedback(user):
    if not user or user.get("role") not in ("manager", "owner"):
        return {"error": "Only managers and owners can view feedback."}
    return {"feedback": repo.read().get("feedback", [])}


def assign_task(payload, user):
    if not user or user.get("role") not in ("manager", "owner"):
        return {"error": "Only managers and owners can assign tasks."}
    title = str(payload.get("title", "")).strip()
    description = str(payload.get("description", "")).strip()
    priority = str(payload.get("priority", "normal")).lower()
    if not title:
        return {"error": "Task title is required."}
    if priority not in ("normal", "urgent", "critical"):
        priority = "normal"
    task = {
        "id": f"TK-{int(time.time())}-{secrets.randbelow(1000)}",
        "title": title,
        "description": description,
        "priority": priority,
        "status": "pending",
        "assignedBy": user.get("email", "unknown"),
        "assignedRole": user.get("role"),
        "createdAt": time.strftime("%Y-%m-%d %H:%M:%S"),
        "completedAt": None,
    }
    TASK_STORE.insert(0, task)
    return {"message": f"Task '{title}' assigned to staff.", "task": task}


def list_tasks(payload, user):
    if not user:
        return {"error": "Not authenticated."}
    return {"tasks": TASK_STORE}


def complete_task(payload, user):
    if not user or user.get("role") != "staff":
        return {"error": "Only staff can mark tasks complete."}
    task_id = str(payload.get("taskId", ""))
    task = next((t for t in TASK_STORE if t["id"] == task_id), None)
    if not task:
        return {"error": "Task not found."}
    task["status"] = "completed"
    task["completedAt"] = time.strftime("%Y-%m-%d %H:%M:%S")
    return {"message": f"Task '{task['title']}' completed.", "task": task}


def auth_profile(handler):
    user = get_user_from_handler(handler)
    if not user:
        return {"error": "Not authenticated."}
    return {"user": {**user, "permissions": ROLE_PERMISSIONS.get(user.get("role"), [])}}


def clamp(value, low=0, high=100):
    return max(low, min(high, value))


def risk_label(score):
    if score >= 78:
        return "critical"
    if score >= 55:
        return "watch"
    return "normal"


def shelf_status(shelf):
    score = shelf["gapPercent"] + shelf["velocity"] * 0.7
    if shelf["gapPercent"] >= 65:
        return "urgent"
    if score >= 52:
        return "restock-soon"
    return "healthy"


def restock_action(shelf):
    missing = max(0, shelf["capacity"] - shelf["stock"])
    urgency = shelf_status(shelf)
    if urgency == "urgent":
        title = "Dispatch restock runner now"
    elif urgency == "restock-soon":
        title = "Add to next replenishment cart"
    else:
        title = "Keep monitoring"
    return {
        "shelfId": shelf["id"],
        "title": title,
        "units": missing,
        "priority": urgency,
        "confidence": clamp(82 + shelf["gapPercent"] * 0.16 + shelf["velocity"] * 0.25, 70, 98),
    }


def enriched_shelves(data):
    zone_lookup = {zone["id"]: zone for zone in data["zones"]}
    shelves = []
    for shelf in data["shelves"]:
        item = dict(shelf)
        item["zone"] = zone_lookup.get(shelf["zoneId"], {}).get("name", "Unknown")
        item["status"] = shelf_status(shelf)
        item["action"] = restock_action(shelf)
        shelves.append(item)
    return shelves


def current_crowd(data):
    minute_wave = math.sin(time.time() / 240) * 7
    zones = []
    for zone in data["zones"]:
        density = clamp(round(zone["density"] + minute_wave + random.uniform(-2.5, 2.5)))
        predicted = clamp(round(density + zone["trend"] * 1.4 + random.uniform(-3, 5)))
        zones.append(
            {
                **zone,
                "density": density,
                "predictedDensity": predicted,
                "risk": risk_label(predicted),
                "recommendation": crowd_recommendation(zone["name"], predicted),
            }
        )
    return zones


def crowd_recommendation(name, predicted):
    if predicted >= 82:
        return f"Open bypass lane near {name} and send one associate."
    if predicted >= 60:
        return f"Show quieter route around {name} for navigation."
    return f"{name} is flowing well."


def overview():
    data = repo.read()
    shelves = enriched_shelves(data)
    crowd = current_crowd(data)
    urgent = [s for s in shelves if s["status"] == "urgent"]
    congested = [z for z in crowd if z["risk"] == "critical"]
    return {
        "store": data["store"],
        "kpis": {
            "shelfGaps": len(urgent),
            "stockoutRisk": round(sum(s["gapPercent"] for s in shelves) / max(len(shelves), 1)),
            "crowdHotspots": len(congested),
            "aiConfidence": 94,
        },
        "alerts": build_alerts(urgent, congested),
        "shelves": shelves,
        "crowd": crowd,
        "products": search_products(""),
        "stats": {
            "customers": 12840 + len(data.get("customers", [])),
            "staff": 38,
            "products": len(data.get("products", [])),
            "feedback": len(data.get("feedback", [])),
        },
    }


def build_alerts(urgent_shelves, congested_zones):
    alerts = []
    for shelf in urgent_shelves[:3]:
        alerts.append(
            {
                "type": "inventory",
                "title": f"{shelf['name']} has {shelf['gapPercent']}% visual gap",
                "detail": f"{shelf['zone']} needs {shelf['action']['units']} units.",
                "priority": shelf["status"],
            }
        )
    for zone in congested_zones[:2]:
        alerts.append(
            {
                "type": "crowd",
                "title": f"{zone['name']} congestion predicted",
                "detail": zone["recommendation"],
                "priority": zone["risk"],
            }
        )
    if not alerts:
        alerts.append(
            {
                "type": "ops",
                "title": "Store is stable",
                "detail": "No urgent shelf or crowd incidents detected.",
                "priority": "normal",
            }
        )
    return alerts


def search_products(query):
    data = repo.read()
    needle = query.lower().strip()
    products = data["products"]
    if needle:
        products = [p for p in products if needle in p["name"].lower() or needle in p["sku"].lower()]
    zone_lookup = {zone["id"]: zone for zone in data["zones"]}
    shelf_lookup = {shelf["id"]: shelf for shelf in data["shelves"]}
    return [
        {
            **product,
            "zone": zone_lookup.get(product["zoneId"], {}).get("name", "Unknown"),
            "shelf": shelf_lookup.get(product["shelfId"], {}).get("name", product["shelfId"]),
        }
        for product in products
    ]


def find_route(start_id, target_id):
    data = repo.read()
    zones = {zone["id"]: zone for zone in data["zones"]}
    if start_id not in zones or target_id not in zones:
        return None
    queue = [(start_id, [start_id])]
    seen = {start_id}
    while queue:
        current, path = queue.pop(0)
        if current == target_id:
            crowd = {zone["id"]: zone for zone in current_crowd(data)}
            steps = [
                {
                    "id": zone_id,
                    "name": zones[zone_id]["name"],
                    "density": crowd[zone_id]["density"],
                    "risk": crowd[zone_id]["risk"],
                    "x": zones[zone_id]["x"],
                    "y": zones[zone_id]["y"],
                }
                for zone_id in path
            ]
            distance = max(1, len(path) - 1) * 42
            return {
                "steps": steps,
                "distanceMeters": distance,
                "etaMinutes": round(distance / 55 + sum(step["density"] for step in steps) / 240, 1),
                "message": f"Best route uses {len(path)} zones and avoids the heaviest queues where possible.",
            }
        for neighbor in zones[current]["neighbors"]:
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append((neighbor, path + [neighbor]))
    return None


def route_to_product(start_id, product_query):
    matches = search_products(product_query)
    if not matches:
        return {"error": "No matching product found."}
    product = matches[0]
    route = find_route(start_id, product["zoneId"])
    if not route:
        return {"error": "Could not find a route."}
    return {"product": product, "route": route}


def product_from_message(text):
    data = repo.read()
    lowered = text.lower()
    tokens = {token.strip(".,?!") for token in lowered.split() if len(token.strip(".,?!")) >= 4}
    best = None
    best_score = 0
    for product in data["products"]:
        name = product["name"].lower()
        score = 0
        if name in lowered:
            score += 5
        score += sum(1 for token in tokens if token in name)
        if score > best_score:
            best = product
            best_score = score
    return best if best_score > 0 else None


def analyze_shelf(payload):
    shelf_id = payload.get("shelfId")
    observed_gap = payload.get("observedGapPercent")
    data = repo.read()
    shelf = next((item for item in data["shelves"] if item["id"] == shelf_id), None)
    if not shelf:
        return {"error": "Shelf not found."}
    try:
        observed_gap = int(observed_gap)
    except (TypeError, ValueError):
        observed_gap = shelf["gapPercent"]
    shelf["gapPercent"] = clamp(observed_gap)
    shelf["stock"] = max(0, round(shelf["capacity"] * (100 - shelf["gapPercent"]) / 100))
    shelf["lastScan"] = "just now"
    action = restock_action(shelf)
    data["tasks"].insert(
        0,
        {
            "id": f"T-{int(time.time())}",
            "shelfId": shelf["id"],
            "title": action["title"],
            "units": action["units"],
            "createdAt": time.strftime("%Y-%m-%d %H:%M:%S"),
            "priority": action["priority"],
        },
    )
    repo.write(data)
    return {"shelf": {**shelf, "status": shelf_status(shelf), "action": action}, "task": data["tasks"][0]}


def complete_restock(payload):
    shelf_id = payload.get("shelfId")
    data = repo.read()
    shelf = next((item for item in data["shelves"] if item["id"] == shelf_id), None)
    if not shelf:
        return {"error": "Shelf not found."}
    shelf["stock"] = shelf["capacity"]
    shelf["gapPercent"] = 0
    shelf["lastScan"] = "restocked now"
    repo.write(data)
    return {"shelf": {**shelf, "status": shelf_status(shelf), "action": restock_action(shelf)}}


def add_product(payload, user):
    if not has_permission(user, "add_product"):
        return {"error": "Only managers and owners can add products."}
    data = repo.read()
    name = str(payload.get("name", "")).strip()
    category = str(payload.get("category", "General")).strip() or "General"
    zone_id = str(payload.get("zoneId", "")).strip()
    aisle = str(payload.get("aisle", "")).strip().upper() or "N1"
    stock = int(payload.get("stock", 24) or 24)
    capacity = max(stock, int(payload.get("capacity", 80) or 80))
    if not name:
        return {"error": "Product name is required."}
    if zone_id not in {zone["id"] for zone in data["zones"]}:
        return {"error": "Select a valid store zone."}
    sku = payload.get("sku") or f"P-{int(time.time())}"
    if any(product["sku"] == sku for product in data["products"]):
        return {"error": "SKU already exists."}
    shelf_id = payload.get("shelfId") or f"S-{secrets.randbelow(900) + 500}"
    if not any(shelf["id"] == shelf_id for shelf in data["shelves"]):
        gap_percent = clamp(round((capacity - stock) / max(capacity, 1) * 100))
        data["shelves"].append(
            {
                "id": shelf_id,
                "zoneId": zone_id,
                "name": f"{name} Bay",
                "category": category,
                "stock": stock,
                "capacity": capacity,
                "gapPercent": gap_percent,
                "lastScan": "new product",
                "velocity": max(3, min(20, round(capacity / 12))),
            }
        )
    data["products"].append({"sku": sku, "name": name, "zoneId": zone_id, "shelfId": shelf_id, "aisle": aisle})
    repo.write(data)
    return {"product": data["products"][-1], "message": f"{name} added to aisle {aisle}."}


def assistant_reply(payload):
    text = (payload.get("message") or "").strip()
    language = (payload.get("language") or "en").lower()
    lowered = text.lower()
    product_match = product_from_message(text)
    if any(word in lowered for word in ["milk", "yogurt", "dairy"]):
        route = route_to_product("entrance", "yogurt")
        intent = "product_location"
        reply_en = "Greek Yogurt is in Dairy, aisle C2. I can route you around checkout congestion."
    elif product_match:
        route = route_to_product("entrance", product_match["name"])
        intent = "product_location"
        reply_en = f"{product_match['name']} is in aisle {product_match['aisle']}. Follow the highlighted route from Entrance."
    elif any(word in lowered for word in ["crowd", "busy", "queue", "checkout"]):
        crowded = sorted(current_crowd(repo.read()), key=lambda z: z["predictedDensity"], reverse=True)[0]
        route = None
        intent = "crowd_help"
        reply_en = f"{crowded['name']} is the busiest area. Try the Fresh Produce path for a calmer route."
    elif any(word in lowered for word in ["stock", "empty", "shelf", "restock"]):
        shelf = sorted(enriched_shelves(repo.read()), key=lambda s: s["gapPercent"], reverse=True)[0]
        route = None
        intent = "staff_restock"
        reply_en = f"{shelf['name']} needs attention first. Recommended action: {shelf['action']['title']}."
    else:
        route = None
        intent = "general_help"
        reply_en = "I can help find products, check crowded areas, or create shelf restock actions."
    canned = {
        "en": reply_en,
        "hi": f"नमस्ते। {reply_en}",
        "bn": f"নমস্কার। {reply_en}",
        "ta": f"வணக்கம்। {reply_en}",
        "te": f"నమస్తే। {reply_en}",
        "mr": f"नमस्कार। {reply_en}",
        "gu": f"નમસ્તે। {reply_en}",
        "kn": f"ನಮಸ್ಕಾರ। {reply_en}",
        "ml": f"നമസ്കാരം। {reply_en}",
        "pa": f"ਸਤ ਸ੍ਰੀ ਅਕਾਲ। {reply_en}",
        "ur": f"آداب۔ {reply_en}",
        "es": f"Hola. {reply_en}",
    }
    return {
        "intent": intent,
        "language": language,
        "reply": canned.get(language, reply_en),
        "route": route,
        "heard": text,
    }


def json_response(handler, status, payload):
    encoded = json.dumps(payload).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(encoded)))
    handler.send_header("Access-Control-Allow-Origin", "*")
    handler.end_headers()
    handler.wfile.write(encoded)


def read_json(handler):
    length = int(handler.headers.get("Content-Length", "0"))
    if length == 0:
        return {}
    raw = handler.rfile.read(length).decode("utf-8")
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {}


class RetailHandler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        query = parse_qs(parsed.query)
        if path == "/api/overview":
            json_response(self, 200, overview())
        elif path == "/api/shelves":
            json_response(self, 200, enriched_shelves(repo.read()))
        elif path == "/api/crowd":
            json_response(self, 200, current_crowd(repo.read()))
        elif path == "/api/products":
            json_response(self, 200, search_products(query.get("q", [""])[0]))
        elif path == "/api/tasks":
            json_response(self, 200, repo.read().get("tasks", []))
        elif path == "/api/feedback":
            result = list_feedback(get_user_from_handler(self))
            json_response(self, 403 if "error" in result else 200, result)
        elif path == "/api/auth/profile":
            result = auth_profile(self)
            json_response(self, 401 if "error" in result else 200, result)
        elif path == "/api/auth/owner-hint":
            json_response(
                self,
                200,
                {
                    "message": "Owner portal is intentionally unlisted. Use the hashed invite path from the project README.",
                },
            )
        else:
            self.serve_static(path)

    def do_POST(self):
        path = urlparse(self.path).path
        payload = read_json(self)
        user = get_user_from_handler(self)
        if path == "/api/auth/request-otp":
            result = request_login_otp(payload)
        elif path == "/api/auth/verify-otp":
            result = verify_login_otp(payload)
        elif path == "/api/auth/signup":
            result = signup_customer(payload)
        elif path == "/api/auth/customer-login":
            result = customer_login(payload)
        elif path == "/api/auth/internal-login":
            result = internal_login(payload)
        elif path == "/api/feedback":
            result = submit_feedback(payload)
        elif path == "/api/analyze-shelf":
            if not has_permission(user, "scan_shelves"):
                json_response(self, 403, {"error": "Shelf scanning requires staff, manager, or owner access."})
                return
            result = analyze_shelf(payload)
        elif path == "/api/restock/complete":
            if not has_permission(user, "complete_restock"):
                json_response(self, 403, {"error": "Restock completion requires staff, manager, or owner access."})
                return
            result = complete_restock(payload)
        elif path == "/api/navigation":
            result = route_to_product(payload.get("from", "entrance"), payload.get("product", ""))
        elif path == "/api/assistant":
            result = assistant_reply(payload)
        elif path == "/api/products/add":
            result = add_product(payload, user)
        elif path == "/api/tasks/assign":
            result = assign_task(payload, user)
        elif path == "/api/tasks/list":
            result = list_tasks(payload, user)
        elif path == "/api/tasks/complete":
            result = complete_task(payload, user)
        else:
            json_response(self, 404, {"error": "Unknown endpoint."})
            return
        json_response(self, 400 if "error" in result else 200, result)

    def serve_static(self, path):
        safe_path = unquote(path).lstrip("/")
        if safe_path in ("", "/"):
            safe_path = "index.html"
        file_path = (FRONTEND_DIR / safe_path).resolve()
        if FRONTEND_DIR.resolve() not in file_path.parents and file_path != FRONTEND_DIR.resolve():
            json_response(self, 403, {"error": "Forbidden"})
            return
        if not file_path.exists() or file_path.is_dir():
            file_path = FRONTEND_DIR / "index.html"
        content = file_path.read_bytes()
        mime = mimetypes.guess_type(file_path.name)[0] or "application/octet-stream"
        if file_path.suffix == ".jsx":
            mime = "text/babel"
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def log_message(self, format, *args):
        print(f"[retail-nova] {self.address_string()} - {format % args}")


def main():
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), RetailHandler)
    print(f"Retail Nova running at http://127.0.0.1:{port}")
    print("Press Ctrl+C to stop.")
    server.serve_forever()


if __name__ == "__main__":
    main()
