# AI Retail Store Assistant Project Report

## Problem Summary

Retail stores need real-time shelf visibility, faster restocking, indoor guidance, crowd prediction, and multilingual assistance. Retail Nova AI addresses these needs through a lightweight mobile-first platform that simulates store intelligence for customers and staff.

## Objectives Covered

- Computer vision style inventory gap detection
- Shelf restocking recommendations
- Indoor product navigation
- Crowd congestion prediction
- Multilingual customer interaction
- Real-time operations dashboard
- Role-specific workspaces for customer, staff, manager, and owner
- Product creation tools for manager and owner
- Customer signup/login with OTP, internal password login, signed token sessions, and hashed owner route

## System Architecture

```mermaid
flowchart LR
  A["Customer or Staff Mobile UI"] --> B["React Dashboard"]
  B --> C["Python API Server"]
  C --> D["Shelf Intelligence"]
  C --> E["Navigation Engine"]
  C --> F["Crowd Predictor"]
  C --> G["Assistant Logic"]
  C --> J["Auth and Role Permissions"]
  C --> H["JSON Demo Store"]
  C -. production option .-> I["MySQL Database"]
```

## Modules

1. Shelf Intelligence
   Detects visual gap percentage, estimates remaining stock, assigns urgency, and creates a restocking task.

2. Indoor Navigation
   Stores zones as a graph and calculates the shortest path from entrance to a product zone.

3. Crowd Prediction
   Uses density, trend, and live wave simulation to forecast congestion risk.

4. Customer Assistant
   Handles product lookup, crowd help, and staff restocking questions in multiple language styles.

5. 3D Store View
   Uses Three.js to animate shelves, customer movement, and operational hot spots.

6. Role and Security Layer
   Customers use normal login/signup with OTP. Staff and managers use internal password login without OTP. Owners access a hashed invite path with server-side role protection.

7. Multilingual UI Layer
   The language selector changes the main interface across English and Indian languages including Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, and Urdu.

## Future Scope

- Replace simulated shelf scans with OpenCV object detection.
- Connect `server.py` to MySQL repository methods.
- Add employee authentication.
- Add QR-based customer positioning.
- Add text-to-speech output for the assistant.
- Add admin analytics for daily stockout and congestion history.
- Configure Gmail SMTP app password for real OTP sending from `mahatosubhasis06@gmail.com`.
