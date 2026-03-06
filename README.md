# 🛡 Smart City Zero-Trust Secure API Gateway

> **Hackathon Demo Project** — A visually impressive, fully functional frontend prototype simulating enterprise-grade API security for urban infrastructure systems.

![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![React](https://img.shields.io/badge/React-18.2-61dafb?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-646cff?style=flat-square&logo=vite)
![Zero Trust](https://img.shields.io/badge/Architecture-Zero--Trust-00d4ff?style=flat-square)

---

## 🎯 Project Overview

A **Smart City API Gateway** demo that showcases:

| Feature | Description |
|---|---|
| 🔐 Zero-Trust Security | Simulated token verification, role checks, rate limiting, audit logging |
| 👥 Role-Based Access Control | 5 roles with different API permissions |
| 🏙️ Urban API Simulation | Traffic, Water, Power city infrastructure APIs |
| 📋 Audit Logs | Full access trail stored in localStorage |
| 🎨 Enterprise UI | Dark cyber theme, glassmorphism, animations |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone https://github.com/tharunnarasimman11-oss/smart-city-gateway.git
cd smart-city-gateway

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) 🎉

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
smart-city-gateway/
├── public/
│   └── shield.svg              # Favicon
├── src/
│   ├── components/
│   │   ├── ApiDataModal.jsx    # Mock JSON API response modal
│   │   ├── AuditLogsPanel.jsx  # Security audit log table
│   │   ├── CyberBackground.jsx # Animated bg, particles, matrix rain
│   │   ├── Navbar.jsx          # Responsive top navigation
│   │   ├── SecurityBanner.jsx  # System security status panel
│   │   ├── Typewriter.jsx      # Typewriter text animation
│   │   └── ZeroTrustModal.jsx  # Animated ZTNA verification flow
│   ├── pages/
│   │   ├── LandingPage.jsx     # Hero page with CTA
│   │   ├── LoginPage.jsx       # Auth login with JWT simulation
│   │   ├── SignupPage.jsx      # User registration
│   │   └── Dashboard.jsx       # Role-based API dashboard
│   ├── utils/
│   │   ├── constants.js        # Roles, API data, colors
│   │   ├── globalStyles.js     # All CSS animations & styles
│   │   └── storage.js          # localStorage helpers + JWT
│   ├── App.jsx                 # Root component + router
│   └── main.jsx                # React entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 👥 Role-Based Access Control

| Role | Traffic API | Water API | Power API | Audit Logs |
|------|:-----------:|:---------:|:---------:|:----------:|
| **Super Admin**      | ✅ Full | ✅ Full | ✅ Full | ✅ Full |
| **Department Admin** | ✅ Full | ✅ Full | ❌      | ❌      |
| **City Officer**     | ✅ Full | ❌      | ✅ Full | ❌      |
| **Analyst**          | 👁 Read | 👁 Read | 👁 Read | ❌      |
| **Auditor**          | ❌      | ❌      | ❌      | ✅ Full |

---

## 🔐 Zero-Trust Verification Flow

Every API click triggers a 4-step animated security check:

```
1. 🔑 Verifying JWT Token
2. 👤 Checking Role-Based Access
3. ⚡ Applying Rate Limit Policy
4. 📝 Logging Request to Audit Trail
         ↓
   ✅ Access Granted  OR  🔴 Access Denied
```

---

## 🏙️ Simulated Urban APIs

```json
// Traffic API
{
  "city": "Metro City",
  "congestionLevel": "Moderate",
  "activeIncidents": 3,
  "avgSpeed": "34 km/h",
  "monitoredZones": 48
}

// Water API
{
  "zone": "North",
  "consumption": "1.2M Liters",
  "status": "Normal",
  "pressure": "4.2 bar",
  "treatmentPlants": 6
}

// Power API
{
  "affectedAreas": 2,
  "status": "Restoration in progress",
  "gridLoad": "78%",
  "renewable": "42%",
  "substations": 14
}
```

---

## 🎨 Design System

| Property | Value |
|---|---|
| **Base Color** | `#020817` |
| **Primary Accent** | `#00d4ff` (Neon Blue) |
| **Secondary Accent** | `#00ff9d` (Neon Green) |
| **Warning** | `#ffd700` (Gold) |
| **Danger** | `#ff4444` (Red) |
| **Heading Font** | Orbitron (Google Fonts) |
| **Body Font** | JetBrains Mono (Google Fonts) |
| **Card Style** | Glassmorphism + backdrop-filter |

### Animation Effects
- 🌐 Animated grid background
- ✨ 30 floating neon particles
- 🟩 Matrix rain characters
- 🔄 Rotating concentric rings
- 📝 Typewriter text effect
- 💫 Staggered fade-up reveals
- 🌟 Glow pulse on shield icon
- 🔵 Animated status dots
- ↗️ Card hover lift + glow
- 🔄 Spinner loader on auth

---

## 💾 Data Storage

All data is stored in **localStorage** (no backend required):

| Key | Content |
|---|---|
| `sc_users` | Registered user accounts |
| `sc_token` | Current session JWT (fake) |
| `sc_user` | Current logged-in user object |
| `sc_logs` | Audit log entries (max 200) |

---

## 🔒 Security Features Demonstrated

- ✅ **Zero-Trust Architecture** — Never trust, always verify
- ✅ **Role-Based Access Control** — Least-privilege enforcement
- ✅ **JWT Authentication** — Token-based session management
- ✅ **Rate Limiting Simulation** — API abuse prevention
- ✅ **Audit Logging** — Complete access trail with timestamps
- ✅ **TLS Encryption Indicator** — TLS 1.3 status shown per API
- ✅ **Access Denied Enforcement** — Unauthorized roles blocked

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| CSS Animations | All visual effects (no external lib) |
| localStorage | Mock database |
| Google Fonts | Orbitron + JetBrains Mono |

---

## 📸 Pages

1. **Landing Page** — Hero with animated shield, typewriter, stats
2. **Signup Page** — Register with role selection
3. **Login Page** — Authenticate with fake JWT generation
4. **Dashboard** — Role-gated API cards, security banner, quick stats
5. **Zero-Trust Modal** — Animated 4-step verification flow
6. **API Data Modal** — Live mock JSON response viewer
7. **Audit Logs Panel** — Complete access event table

---

## 📝 License

MIT License — Free to use for hackathons, demos, and learning.

---

## 👨‍💻 Author

**Tharun Narasimman**
- GitHub: [@tharunnarasimman11-oss](https://github.com/tharunnarasimman11-oss)

---

> Built with ❤️ for Smart City Innovation Hackathon
