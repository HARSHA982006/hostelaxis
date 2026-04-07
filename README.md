
# Hostelaxis - Smart Hostel Gate Pass Management System

**Hostelaxis** is a modern, paperless, and secure web-based application designed to streamline the hostel gate pass process. It connects Students, Wardens, and Gatekeepers in a unified digital ecosystem to ensure safety, transparency, and efficiency.

---

## 🚀 Key Features

### 🔐 Authentication & Security
*   **Role-Based Access Control:** Distinct portals for Students, Wardens, Gatekeepers, and Admins.
*   **Phone Number Verification:** Integrated **phone.email** widget for secure OTP-based phone verification during student sign-up.
*   **Session Persistence:** User sessions and data are persisted using Local Storage.

### 🎓 Student Portal
*   **Digital Application:** Apply for gate passes instantly with reasons, destination, and timings.
*   **Emergency Mode:** Dedicated toggle for urgent requests that highlights the ticket for Wardens.
*   **Real-Time Status:** Track request status (Pending, Approved, Rejected) live on the dashboard.
*   **QR Code Pass:** Automatically generates a secure QR code upon approval.
*   **Downloadable Pass:** Students can download their QR code as an image.
*   **Edit Requests:** Ability to modify details of pending requests.
*   **History:** View past travel history and status.
*   **Warden Contact:** Quick access to warden contact details.

### 👮 Warden Portal
*   **Command Dashboard:** High-level view of students outside, pending requests, and late returns.
*   **Analytics:** Visual charts (Bar & Pie) showing weekly activity trends and return rates.
*   **Quick Actions:** Approve or Reject requests with a single click.
*   **Emergency Alerts:** Visual indicators for emergency pass requests.
*   **Reporting:** Search student history and **Export Reports to CSV**.
*   **System Logs:** View detailed audit logs of all system activities.
*   **Auto-Late Detection:** System automatically flags students who haven't returned by their expected time.

### 🛡️ Gatekeeper Portal
*   **QR Scanner:** Simulation of QR code scanning to fetch ticket details instantly.
*   **Manual Verification:** Fallback option to verify using Ticket ID.
*   **Check-Out / Check-In:**
    *   **Exit:** Verifies approval status before allowing exit. Records actual exit time.
    *   **Entry:** Marks the student as returned and records actual return time.
*   **Visual Validation:** Clear Green/Red indicators for Allowed/Denied status.

### ⚙️ Admin Portal
*   **User Stats:** Overview of total users registered in the system.
*   **User Management:** View list of registered students, wardens, and staff.

### 🎨 UI/UX & System
*   **Dark/Light Mode:** Fully responsive theme toggling.
*   **Responsive Design:** Optimized for Mobile, Tablet, and Desktop.
*   **Interactive Charts:** Data visualization using Recharts.

---

## 🛠️ Tech Stack
*   **Frontend:** React.js (v18+)
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Charts:** Recharts
*   **QR Codes:** react-qr-code
*   **State Management:** React Context API
*   **Authentication:** Custom Logic + phone.email Widget

---

## 🧪 Demo Credentials

The application comes pre-loaded with the following accounts for testing:

| Role | Email | Password |
|------|-------|----------|
| **Student** | `alice@college.edu` | `password` |
| **Warden** | `warden@college.edu` | `password` |
| **Gatekeeper** | `gate@college.edu` | `password` |
| **Admin** | `admin@college.edu` | `password` |

---

## 📱 How to Use

### 1. Student Flow
1.  Login as **Student**.
2.  Click **"Apply Gate Pass"**.
3.  Fill in details (Reason, Time, Destination). Toggle "Emergency" if needed.
4.  Submit. Status is now **PENDING**.

### 2. Warden Flow
1.  Login as **Warden**.
2.  Go to **Pending Requests**.
3.  Click **Approve**.
4.  (Optional) Check **Dashboard** charts and **History** for reports.

### 3. Student Flow (Post-Approval)
1.  Refresh/Login as **Student**.
2.  Status is **APPROVED**.
3.  Click **"View QR"** to see the digital pass.

### 4. Gatekeeper Flow (Exit)
1.  Login as **Gatekeeper**.
2.  Click **"Simulate QR Scan"** (or enter Ticket ID).
3.  Verify details match the student.
4.  Click **"Confirm Exit"**. Ticket status becomes **OUT**.

### 5. Gatekeeper Flow (Return)
1.  When student returns, Gatekeeper scans the pass again.
2.  Click **"Confirm Return"**. Ticket status becomes **RETURNED**.

---

## 📂 Project Structure

```
/
├── index.html          # Entry HTML (Tailwind CDN)
├── index.tsx           # Entry Point
├── App.tsx             # Main Router & Layout Logic
├── types.ts            # TypeScript Definitions
├── metadata.json       # Permission Config
├── README.md           # Documentation
│
├── context/
│   └── AppContext.tsx  # Global State & Logic
│
├── components/
│   ├── Common.tsx      # Reusable UI (Button, Card, Modal, Badge)
│   └── Layout.tsx      # Sidebar & Navigation Wrapper
│
└── pages/
    ├── LandingPage.tsx     # Home Page
    ├── AuthPage.tsx        # Login/Signup with Phone Auth
    ├── StudentPortal.tsx   # Student Dashboard
    ├── WardenPortal.tsx    # Warden Dashboard
    ├── GatekeeperPortal.tsx# Security Checkpoint
    ├── AdminPortal.tsx     # Admin Management
    └── HowItWorksPage.tsx  # Explainer Page
```
