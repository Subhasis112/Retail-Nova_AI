# Retail Nova AI Store Assistant

Retail Nova AI is a mobile-first retail intelligence prototype for the problem statement "AI Retail Store Assistant". It combines a Python API, React frontend, Three.js store visualization, and MySQL-ready schema to simulate real-time store operations.

## What It Does

- Detects shelf inventory gaps with a simulated computer vision scanner.
- Recommends restocking actions with priority, units, and confidence score.
- Shows animated in-store intelligence using Three.js.
- Provides a normal customer login/signup flow plus separate staff, manager, and owner workspaces.
- Uses role-based permissions for shelf scanning, restocking, and product creation.
- Adds customer OTP verification, internal password login, signed session tokens, password strength checks, and password visibility toggle.
- Protects the owner page behind an unlisted hashed invite route plus server-side owner checks.
- Switches the full interface across English and multiple Indian languages.
- Finds product locations and generates indoor navigation routes.
- Predicts crowd congestion for store zones.
- Provides a multilingual voice-ready customer assistant.
- Runs without Docker or complex infrastructure.

## Tech Stack

- Frontend: React 18, CSS, Three.js
- Backend: Python standard library HTTP API
- Database: JSON fallback for instant demo, MySQL schema and seed files included
- Optional voice: Browser SpeechRecognition API

## Run The Project

```powershell
python backend/server.py
```

Open:

```text
http://127.0.0.1:8000
```

The server automatically creates `data/retail_nova.json` on first run.

## Login And Signup Flow

Customers use the public Login and Signup buttons on the front page. Customer login/signup requests an email OTP.

Staff, manager, and owner accounts are internal company accounts and do not require OTP.

| Role | URL | Email | Password |
| --- | --- | --- | --- |
| Customer | `/` then Login or Signup | any valid email | OTP only |
| Staff | `/staff` | `staff@retailnova.in` | `Staff@123` |
| Manager | `/manager` | `manager@retailnova.in` | `Manager@123` |
| Owner | `/owner/f1109c74b0b8118053f2023618878187` | `owner@retailnova.in` | `Owner@123` |

Owner access is intentionally not shown as a normal navigation link. The hashed route is a demo invite path; protected actions still require owner credentials and a signed owner session.

## Gmail OTP Setup

The backend is wired to send customer OTP emails from:

```text
mahatosubhasis06@gmail.com
```

For local demo safety, if SMTP credentials are not configured, the OTP is displayed on screen instead. To send real email, set these environment variables before running the server:

```powershell
$env:SMTP_HOST="smtp.gmail.com"
$env:SMTP_PORT="587"
$env:SMTP_FROM="mahatosubhasis06@gmail.com"
$env:SMTP_USERNAME="mahatosubhasis06@gmail.com"
$env:SMTP_PASSWORD="your-gmail-app-password"
python backend/server.py
```

Use a Gmail App Password, not the normal Gmail password.

## MySQL Setup

The demo runs immediately with JSON persistence. For a database-backed presentation, import:

```powershell
mysql -u root -p < backend/mysql_schema.sql
mysql -u root -p < backend/mysql_seed.sql
```

The current Python server keeps the JSON fallback to stay simple and reliable for demos. The schema mirrors the app objects so a MySQL repository can be added later without changing the frontend API.

## Key API Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/overview` | Dashboard KPIs, alerts, shelves, crowd, products |
| GET | `/api/shelves` | Shelf inventory and AI restock metadata |
| GET | `/api/crowd` | Crowd prediction by zone |
| GET | `/api/products?q=milk` | Product search |
| POST | `/api/analyze-shelf` | Simulate computer vision gap detection |
| POST | `/api/restock/complete` | Mark a shelf as restocked |
| POST | `/api/navigation` | Create route to a product |
| POST | `/api/assistant` | Multilingual customer/staff assistant |
| POST | `/api/auth/request-otp` | Request role login OTP |
| POST | `/api/auth/verify-otp` | Verify OTP and receive signed session token |
| POST | `/api/auth/signup` | Create customer signup and send OTP |
| POST | `/api/auth/internal-login` | Staff, manager, owner password login |
| POST | `/api/products/add` | Add products as manager or owner |
| POST | `/api/feedback` | Save footer feedback |

## Feature Mapping

| Problem Requirement | Implemented Prototype Feature |
| --- | --- |
| Inaccurate inventory visibility | Shelf scanner, gap percentage, stock/capacity tracking |
| Delayed restocking | AI action queue with units, priority, confidence |
| Poor navigation | Product search and route map from entrance |
| Overcrowded areas | Density forecasting and zone recommendations |
| Inefficient assistance | Chat and voice-ready assistant |
| Real-time intelligence | Live refresh, animated 3D scene, operational alerts |
| Mobile-first experience | Responsive dashboard with bottom navigation |
| Role-specific access | Customer, staff, manager, and owner workspaces |
| Security basics | OTP login, signed tokens, hashed owner path, role checks |
| Indian language access | Full UI language selector for multiple Indian languages |

## Suggested Demo Flow

1. Start on the landing page and show the polished storefront, animation, footer, and feedback section.
2. Use customer Signup, receive OTP, and enter the customer shopping assistant.
3. Open `/staff`, login without OTP, and run an AI shelf scan.
4. Open `/manager`, login without OTP, and add a new product.
5. Open the owner invite route and explain the hashed link plus server-side role protection.

## Folder Structure

```text
backend/
  server.py            Python API and static file server
  mysql_schema.sql     MySQL tables
  mysql_seed.sql       Sample MySQL data
frontend/
  index.html           React/Three.js entry
  app.jsx              React app
  styles.css           Mobile-first UI
data/
  retail_nova.json     Created automatically on first server run
```
