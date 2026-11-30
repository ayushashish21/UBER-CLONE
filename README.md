# 🚖 VeloRide — Full-Stack Uber Clone

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Real--Time-010101?logo=socketdotio)
![Razorpay](https://img.shields.io/badge/Razorpay-Payment-0C6CF2)
![Mapbox](https://img.shields.io/badge/Mapbox-Maps-000000?logo=mapbox)
![License](https://img.shields.io/badge/License-MIT-yellow)

**VeloRide** is a modern **full-stack Uber Clone** built with the **MERN Stack**, featuring **real-time ride booking**, **live captain updates**, **OTP-based ride verification**, **online payments with Razorpay**, **Mapbox integration**, **ride history for both riders and captains**, and a **captain earnings & wallet dashboard**.

---

# 🌐 Live Demo

* **Frontend (Vercel):** `https://your-veloride-domain.vercel.app` *(replace with your updated Vercel URL)*
* **Backend API (Render):** `https://uber-clone-qf7d.onrender.com`

> **Note**
>
> The backend runs on Render's free tier, so the first request after inactivity may take ~30–50 seconds to spin up.
> ---

# ✨ Features

## 👤 User (Rider)

- User Registration & Login
- JWT Authentication & Protected Routes
- Pickup & Destination Search with Mapbox Autocomplete
- Recent Searches & Popular Locations
- Dynamic Fare Calculation (**VeloGo**, **Motorbike**, **VeloAuto**)
- Book Ride with Online or Cash Payment
- Real-Time Captain Assignment & Live GPS Updates
- Live Ride Status Synchronization
- Razorpay Payment Integration
- OTP Verification
- Ride History, Ride Details Page & One-Tap Repeat Ride

---

## 🚖 Captain (Driver)

- Captain Registration & Login (with Vehicle Details)
- Protected Captain Dashboard
- Receive Live Ride Requests via Socket.IO
- Accept / Reject Rides
- OTP Verification to Start Rides & Live Ride Workflow
- Live Dashboard — total rides, earnings, and distance driven updating in real time via Socket.IO
- Ride History — search, filter by status and date range (Today / Week / Month), sort by newest, oldest, or fare
- Wallet & Earnings Dashboard — available balance, today/week/month totals, a 7-day earnings chart, payment method breakdown, and a searchable transaction list
- ---

## ⚡ Real-Time Features

Powered by **Socket.IO**

- Instant Ride Requests to Nearby Captains
- Live Captain Assignment & Location Tracking
- Ride Status Synchronization
- OTP Verification & Ride Start Events
- Ride Completion Events
- Live Dashboard Updates (captain's ride count and earnings refresh automatically without page reload)

---

## 💳 Payment System

Integrated using **Razorpay**

- Secure Order Creation
- Razorpay Checkout Modal
- Cryptographic Signature Verification on Backend
- Payment Status Tracking
- Cash & Online Payment Support

---

## 📜 User Ride History

Users can:

- View Previous Rides & Ride Status
- Check Fare & Payment Status
- Open Full Ride Details
- Repeat a Past Ride

---

## 📜 Captain Ride History

Captains can:

- View Every Driven Ride, Most Recent First
- Filter by Status (Pending / Accepted / Ongoing / Completed / Cancelled)
- Filter by Date Range (Today / Week / Month)
- Sort by Newest, Oldest, Highest Fare, or Lowest Fare
- Search by Rider Name, Pickup, or Destination
- Expand Any Ride for the Full Timeline (`created → accepted → started → completed → paid`)
- ---

## 💰 Captain Wallet & Earnings

A dedicated earnings dashboard for captains, calculated directly from completed rides:

- Available Balance — total of all paid, completed rides
- Today / This Week / This Month earnings summaries
- 7-Day Earnings Chart
- Payment Method Breakdown (Cash / Online)
- Searchable & Filterable Transaction History (Today / Week / Month / Custom Date Range)

> Withdrawals aren't implemented yet — the dashboard reports the balance without a payout flow. See **Future Improvements**.

---

## 🚖 Ride Details

Each ride displays:

- Pickup Location & Destination
- Captain & Vehicle Information
- Fare Breakdown & Payment Status
- Ride Timeline & Current Status

---

# 🚦 Ride Lifecycle

```text
User Login
      │
      ▼
Book Ride (VeloGo / Motorbike / VeloAuto)
      │
      ▼
Fare Estimation
      │
      ▼
Nearby Captain Receives Request
      │
      ▼
Captain Accepts Ride
      │
      ▼
User Receives Captain Details & Live Location
      │
      ▼
OTP Verification & Ride Starts
---

# 🛠 Tech Stack

## Frontend

- React 19
- Vite 8
- React Router DOM
- Tailwind CSS
- Axios
- GSAP & Framer Motion
- Mapbox GL JS
- Remix Icons
- Socket.IO Client

## Backend

- Node.js & Express.js
- MongoDB & Mongoose
- JWT & bcrypt
- Socket.IO
- Razorpay SDK

## Database

- MongoDB Atlas

---

# 📂 Project Structure

```text
UBER-CLONE (VeloRide)
│
├── Backend
│   ├── controllers
│   │   ├── ride.controller.js       # createRide, getFare, confirm/start/end,
│   │   │                            # getRideHistory, getCaptainRideHistory,
│   │   │                            # getCaptainWallet, getRideById, repeatRide
│   │   └── ...
│   ├── db
│   ├── middlewares
│   ├── models
│   ├── routes
│   │   ├── ride.routes.js           # includes /captain-history, /captain-wallet
│   │   └── ...
│   ├── services
│   │   ├── ride.service.js          # includes getCaptainRideHistory, getCaptainWallet
│   │   └── ...
│   ├── utils
│   ├── app.js
│   ├── socket.js
│   └── server.js
│
├── frontend
│   ├── public
│   │   ├── veloride-logo.svg
│   │   └── veloride-captain-logo.svg
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   │   ├── CaptainDetails.jsx
│   │   │   ├── CaptainCard.jsx
│   │   │   ├── LiveTracking.jsx
│   │   │   ├── RideHistoryCard.jsx
│   │   │   ├── CaptainRideHistoryCard.jsx
│   │   │   ├── Wallet/
│   │   │   │   ├── WalletHeader.jsx
│   │   │   │   ├── BalanceCard.jsx
│   │   │   │   ├── WalletSummary.jsx
│   │   │   │   ├── EarningsChart.jsx
│   │   │   │   ├── TransactionHistory.jsx
│   │   │   │   ├── TransactionCard.jsx
│   │   │   │   └── WalletSkeleton.jsx
│   │   │   └── ...
│   │   ├── context
│   │   │   ├── SocketContext.jsx
│   │   │   ├── UserContext.jsx
│   │   │   └── CaptainContext.jsx
│   │   ├── pages
│   │   │   ├── Start.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── CaptainHome.jsx
│   │   │   ├── Riding.jsx
│   │   │   ├── CaptainRiding.jsx
│   │   │   ├── Payment.jsx
│   │   │   ├── RideHistory.jsx
│   │   │   ├── RideDetails.jsx
│   │   │   ├── CaptainRideHistory.jsx
│   │   │   ├── CaptainWallet.jsx
│   │   │   └── ...
│   │   ├── services
│   │   │   └── dashboardService.js
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── .gitignore
└── README.md
```
---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/ayushashish21/UBER-CLONE.git
cd UBER-CLONE
```

## Backend Setup

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
PORT=4000
DB_CONNECT=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
MAPBOX_ACCESS_TOKEN=your_mapbox_token
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Run Backend:

```bash
npm start
```

## Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_BASE_URL=http://localhost:4000
VITE_MAPBOX_ACCESS_TOKEN=your_public_mapbox_token
VITE_RAZORPAY_KEY_ID=your_razorpay_public_key_id
```

Run Frontend:
---

# 🔗 REST API Modules

Backend APIs include:

- User Authentication
- Captain Authentication
- Ride Booking & Fare Estimation
- Ride Management & OTP Verification
- Ride History (User & Captain)
- Captain Wallet & Earnings
- Razorpay Payments
- Maps, Search History & Geolocation

## Ride Endpoints

| Method | Endpoint | Auth | Description |
| ------ | -------- | ---- | ----------- |
| POST | `/rides/create` | User | Create a new ride and notify nearby captains |
| GET | `/rides/get-fare` | User | Estimate fare for a pickup/destination pair |
| POST | `/rides/confirm` | Captain | Accept a pending ride |
| POST | `/rides/start` | Captain | Start a ride after OTP verification |
| POST | `/rides/end` | Captain | Mark a ride completed |
| GET | `/rides/history` | User | Rider's own ride history |
| GET | `/rides/captain-history` | Captain | Captain's ride history (`status` and `range` filters) |
| GET | `/rides/captain-wallet` | Captain | Balance, earnings summary, chart, transactions (`range`, `startDate`, `endDate` filters) |
| GET | `/rides/repeat/:rideId` | User | Re-fetch fare/details to repeat a past ride |
| GET | `/rides/:rideId` | User | Single ride details |
---

# 🔒 Security

- JWT Authentication with Token Blacklisting
- Password Hashing using bcrypt
- Protected User & Captain Routes
- Razorpay Payment Signature Verification
- Strict CORS Configuration via `FRONTEND_URL`
- Environment Variables for All Secrets

---

# 🗺 Maps

Powered by **Mapbox**:

- Address Autocomplete (Pickup & Destination Suggestions)
- Live Map Rendering & Captain Location Markers
- Distance & Duration Calculation
- Dynamic Fare Estimation

---

# 🚀 Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

---

# 🔮 Future Improvements

- Ratings & Reviews
- Push Notifications
- Scheduled Rides
- Captain Payout / Withdrawal Flow (balance is currently display-only)
- Admin Dashboard
- Promo Codes & Surge Pricing
- Dark Mode
- Ride Cancellation Charges

---

# 💡 Skills Demonstrated

- MERN Stack Development
- REST API Design
- JWT Authentication & Authorization
- Socket.IO Real-Time Communication
- Razorpay Payment Gateway Integration
- Mapbox Integration
- MongoDB Database Design
- React Context API & Component Architecture
- Data Visualization (Custom SVG Charts)
- CI/CD Deployment (GitHub, Vercel, Render)

---

# 👨‍💻 Author

## Ayush Ashish

- **GitHub:** https://github.com/ayushashish21
- **LinkedIn:** https://www.linkedin.com/in/n-ayush-ashish-119b95360/

---

# 📄 License & Disclaimer

**VeloRide** is an independent **Uber Clone** built strictly for **learning**, **portfolio**, and **educational** purposes. It is not affiliated with, endorsed by, or connected to Uber Technologies, Inc.

---

## ⭐ Support

If you found this project helpful or interesting, please consider giving it a **⭐ Star** on GitHub!
