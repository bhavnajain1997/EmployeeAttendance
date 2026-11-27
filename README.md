
# Employee Attendance Management System

A full-stack **Employee Attendance Management System** developed as an MCA Major Project (Bharati Vidyapeeth Deemed University). The system replaces manual attendance registers with a **Dynamic QR Code** check-in/check-out workflow, real-time HR/Admin monitoring, and Work-From-Home (WFH) request management across Web and Mobile platforms.

---

## Features

### Web Admin / HR Portal (React.js + Tailwind CSS)
- **Role-Based Login:** Secure authentication for HR/Administrators.
- **Real-Time Dashboard:** Live KPI overview (Total Employees, Present Today, Late Arrivals, Attendance Records) with charts and calendar view.
- **Employee Directory:** Add, view, search, and manage sample employee profiles, shifts, and WFH eligibility.
- **Live Office QR Display (`OFFICE-HQ-01`):** Generates a dynamic cryptographic QR code that auto-refreshes every **30 seconds** to prevent proxy attendance.
- **Attendance Records & Regularization:** Filter daily check-in/check-out logs, active working hours, and update attendance statuses.
- **WFH Request Approvals:** Review, approve, or reject employee Work-From-Home requests.
- **Attendance Policies & Limits:** Configure shift timings (`09:30 AM - 06:30 PM`), late grace periods (`15 mins`), and monthly WFH caps.

### Employee Mobile Application (React Native + Expo)
- **Employee Login & Registration:** Sign in using assigned Employee ID (`EMP-102`, etc.).
- **Dynamic QR Scanner:** Scan the live office QR display via camera (with a quick demo-sync option) to record daily Check-In and Check-Out.
- **Attendance History:** View monthly attendance percentage, present/late counts, and daily punch logs.
- **Apply for WFH:** Submit WFH requests with target date and reason, and track approval status.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Web Frontend** | React.js, Tailwind CSS, React Router, Lucide Icons |
| **Mobile App** | React Native, Expo (`expo-camera`), JavaScript |
| **Backend Server** | Node.js, Express.js, RESTful APIs |
| **Database** | MongoDB Atlas, Mongoose ODM |

---

## Project Structure

```text
Employee-Attendance-System/
├── backend/          # Node.js + Express REST APIs, Mongoose models & seed data
├── frontend/         # React.js HR/Admin Web Portal & Office QR Display
└── mobile/           # React Native (Expo) Employee Mobile App

```

---

## Setup & Installation

### 1. Clone the Repository

```bash
git clone <your-github-repo-url>
cd Employee-Attendance-System

```

### 2. Backend Setup

```bash
cd backend
npm install

```

Create a `.env` file inside `backend/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

```

Start the backend server:

```bash
npm start

```

### 3. Web Admin Portal Setup

```bash
cd frontend
npm install
npm start

```

### 4. Mobile App Setup (Expo)

```bash
cd mobile
npm install
npx expo start

```

*(Update `API_URL` in the mobile app with your PC's local IPv4 address to test on Android via Expo Go.)*

---

## Demo Credentials

| Role | Employee ID | Password |
| --- | --- | --- |
| **Admin / HR** | `EMP-101` | `1234` |
| **Employee** | `EMP-102` | `1234` |

---

## Author

* **Bhavna Jain** — MCA (Batch 2025–2027), Bharati Vidyapeeth (Deemed to be University), Pune

```

*(Bas `<your-github-repo-url>` ki jagah apni repository ka URL daal dein aur commit kar dein!)*

```
