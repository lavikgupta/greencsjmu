# GreenCSJMU – AI Powered Sustainable Campus 🌿

> **Chhatrapati Shahu Ji Maharaj University (CSJMU) Smart Environmental Management & Telemetry Portal**

GreenCSJMU is a complete, hackathon-ready MERN web application built for **Chhatrapati Shahu Ji Maharaj University**. It integrates IoT-style campus sustainability tracking (Electricity kWh, Water L, Waste kg, CO2 reduction), a rule-based **AI Sustainability Assistant**, environmental issue ticketing, gamified Green Points (+10 to +30) with dynamic leaderboards, and an Admin Control Center.

---

## 🚀 Demo Credentials (Pre-Loaded)

The application includes one-click autofill demo login buttons on the Sign In page:

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| **Student** | `student@csjmu.ac.in` | `password123` | Student Dashboard, AI Assistant, Issue Reporting, Activities, Leaderboard |
| **Admin** | `admin@csjmu.ac.in` | `admin123` | Admin Control Center, Ticket Status Manager, Institutional Analytics |

---

## ⚡ Quick Start Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (Optional – The backend includes an **Automated In-Memory Database Fallback Store** so `npm start` works out-of-the-box on any computer without requiring MongoDB to be installed or running!).

### 1. Install Server Dependencies
```bash
cd server
npm install
```

### 2. Install Client Dependencies
```bash
cd ../client
npm install
```

### 3. Run Application Locally

**Option A: Run Server & Client Separately**
- **Terminal 1 (Backend Server)**:
  ```bash
  cd server
  npm start
  ```
  *(Server runs on `http://localhost:5000`)*

- **Terminal 2 (Frontend Client)**:
  ```bash
  cd client
  npm run dev
  ```
  *(Vite Dev Server runs on `http://localhost:3000`)*

---

## 🌿 MongoDB Connection Configuration

By default, the server connects to local MongoDB:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/greencsjmu
```
If local MongoDB is available, the server automatically seeds 10 demo users, 10 environmental tickets, 6 activities, and 30 days of temporal telemetry.
If MongoDB service is unavailable, the server automatically falls back to an **InMemory High-Speed Demo Store**, ensuring the judging demo never fails!

---

## 🎯 Hackathon Demo Walkthrough Flow

1. **Open Landing Page** (`http://localhost:3000`)
   - Review campus stats, Problem, Solution, and Features. Click **Explore Dashboard**.
2. **Student Login**
   - Click **Student Demo** autofill button $\rightarrow$ Sign In with `student@csjmu.ac.in`.
3. **Student Dashboard**
   - Inspect **Campus Green Score (78/100)** and weighted algorithm index.
   - Interact with the **Campus Eco-Heatmap** (CSE Block, Library, Hostel A/B).
   - View Recharts graphs for Electricity, Water, Waste, and CO2 reduction.
4. **AI Sustainability Assistant**
   - Click **Launch AI Eco Bot** or select *AI Assistant* tab.
   - Click quick prompt: *"Electricity consumption increased by 18%. What should we do?"*
   - Observe contextual action items and calculated kWh / CO2 savings!
5. **Report Environmental Issue**
   - Navigate to *Report Issue*. Select **Water Leakage** at **Hostel A** with **High Priority**.
   - Click **Submit Issue** $\rightarrow$ Generates ticket ID (e.g. `ECO-9012`) and awards **+10 Green Points**!
6. **Join Sustainability Drive**
   - Navigate to *Green Activities*. Click **Join Activity** on *"CSJMU Campus Tree Plantation Drive"*.
   - Receive **+30 Green Points** award message!
7. **Leaderboard & Ranks**
   - Navigate to *Leaderboard*. Toggle between **Students**, **Departments**, and **Hostels** rankings.
8. **Admin Control Center**
   - Logout and sign in as Admin (`admin@csjmu.ac.in` / `admin123`).
   - Navigate to *Manage Issues*. Update ticket `ECO-9012` status from `Submitted` to `In Progress` or `Resolved`.
   - Open *Campus Analytics* to view telemetry breakdown across all university blocks.

---

## 🛠️ Tech Stack & Key Libraries

- **Frontend**: React.js (Vite), TailwindCSS, Recharts, Lucide React Icons, React Router v6
- **Backend**: Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs`, Cors, Mongoose
- **Engine**: Rule-Based Smart AI Recommendation Engine with temporal energy diagnostics

---

## 📁 Clean Project Structure

```
greencsjmu/
├── client/          # Vite + React Frontend App
│   ├── src/
│   │   ├── components/  # Navbar, Sidebar, StatCard, ChartCard, GreenScoreGauge, CampusHeatmap, etc.
│   │   ├── context/     # AuthContext with JWT & user points state
│   │   ├── pages/       # Landing, Login, Register, Dashboard, AI, Issue Report, Leaderboard, Admin, etc.
│   │   └── services/    # REST API client
├── server/          # Node.js + Express Backend Server
│   ├── config/      # Database connection & memory fallback strategy
│   ├── controllers/ # Auth, Dashboard, AI, Issue, Activity, User, Admin controllers
│   ├── models/      # Mongoose Schemas (User, Issue, Activity, SustainabilityData, etc.)
│   ├── seed/        # Pre-loaded realistic CSJMU seed dataset
│   ├── services/    # Local AI Recommendation Engine
│   └── server.js    # Express Server Entry Point
└── README.md
```
