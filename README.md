# 💇‍♂️ Salon Management System

[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-v19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A premium MERN-stack monorepo application designed to streamline salon operations, stylist scheduling, and appointment bookings. It offers customers a luxury appointment-booking workflow with phone-based OTP verification, while providing comprehensive portals for admins and salon staff.

---

## 🌟 Features

### 👤 Customer Experience
* **Interactive Booking Flow**: Step-by-step stylist selection, service category filtering, and real-time slot picking.
* **OTP-based Verification**: Email/password authentication paired with phone number validation via OTP for heightened booking security.
* **Live Price Summary**: Real-time total calculation based on selected services.
* **Dynamic Animations**: Smooth interactive elements and luxury cursor effects powered by **GSAP** and custom CSS.
* **Responsive Booking Management**: Customers can easily view their historical and upcoming appointments.

### 🛡️ Admin & Staff Portals
* **Dedicated Dashboards**: Clean separation of routes and views for salon owners and service staff.
* **Management Controls**: Dedicated administrative actions to manage stylists, services, and salon parameters.
* **Authentication**: Private, secure logins for administrative staff.

### ⚙️ Technical Highlights
* **Workspaces Monorepo**: Managed cleanly using NPM workspaces for seamless unified development.
* **Resilient Data Strategy**: Phone-number matching database logic to prevent duplicate customer profiles.
* **Secure API Standards**: Protected with `Helmet` security headers, strict CORS controls, and token-based `JWT` authentication.

---

## 🛠️ Technologies Used

### Frontend
* **React 19** (Vite-powered build tooling)
* **React Router DOM v7** (Declarative routing)
* **GSAP** (Premium micro-animations)
* **Axios** (HTTP client)
* **React Toastify** (Elegant notification prompts)

### Backend & Database
* **Node.js** & **Express**
* **MongoDB Atlas** & **Mongoose** (ODM)
* **JWT** (Stateless authentication)
* **Morgan** & **Helmet** (Logging and security)

---

## 📂 Project Structure

```text
salon-management-system/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── api/            # API integration Layer
│   │   ├── components/     # Reusable UI components (Vouchers, cards, pickers, modals)
│   │   ├── config/         # Client config settings
│   │   ├── pages/          # Home, Auth, Booking Selection, Payment, Profiles
│   │   ├── services/       # Client utility services
│   │   └── styles/         # Global & layout styling (Vanilla CSS)
│   ├── package.json
│   └── vite.config.js
│
├── server/                 # Express Backend API
│   ├── config/             # DB & server configurations
│   ├── controllers/        # Route controllers (bookings, stylists, salons, etc.)
│   ├── middleware/         # Auth, validation, & error middleware
│   ├── models/             # Mongoose Schemas (User, Salon, Stylist, Booking, Slot)
│   ├── routes/             # RESTful API route definitions
│   ├── scripts/            # Database seed and migration scripts
│   ├── services/           # OTP & Demo accounts seeding logic
│   └── server.js           # Server startup script
│
├── package.json            # Monorepo workspaces setup
└── LICENSE                 # MIT License file
```

---

## 🚀 Installation & Setup

Follow these steps to spin up the project locally:

### 1. Prerequisites
Make sure you have **Node.js (v18+)** and **npm** installed on your system.

### 2. Clone the Repository
```bash
git clone https://github.com/smokei21/saloon-management-system.git
cd saloon-management-system
```

### 3. Install Dependencies
Run this command at the **root** of the workspace directory. It will install dependencies for both `client` and `server` automatically:
```bash
npm install
```

### 4. Environment Variables Configuration
Set up the environment files using the provided templates:

* **Backend Environment Configuration:**
  Copy `server/.env.example` to `server/.env` and update the values:
  ```bash
  # In the server/ folder:
  PORT=5001
  MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/saloonDB
  CLIENT_URL=http://localhost:5173
  JWT_SECRET=your-jwt-development-secret
  ```

* **Frontend Environment Configuration:**
  Copy `client/.env.example` to `client/.env` and update the base API URL:
  ```bash
  # In the client/ folder:
  VITE_API_BASE_URL=http://localhost:5001/api
  ```

### 5. Running the Application
To run both the server and client concurrently in development mode, execute:
```bash
npm run dev
```

* **Frontend Client**: Runs on [http://localhost:5173](http://localhost:5173)
* **Backend API Server**: Runs on [http://localhost:5001](http://localhost:5001)

---

## 🔑 Demo Access Accounts

For testing different roles, the server automatically seeds the following demo credentials in non-production environments:

* **Customer**: `customer.demo@saloon.local` | Password: `Customer@12345`
* **Staff**: `staff.demo@saloon.local` | Password: `Staff@12345`
* **Admin**: `admin.demo@saloon.local` | Password: `Admin@12345`

*Note: In development, OTP validation has a simulated log output console fallback so you don't need external SMS gateways configured to log in.*

---

## 🔌 API Reference

### Salons & Stylists
* `GET /api/salons` — Retrieves list of available salons.
* `GET /api/salons/:id` — Fetches specific salon details.
* `GET /api/salons/:id/stylists` — Lists stylists assigned to a salon.
* `GET /api/salons/:id/slots?date=YYYY-MM-DD` — Gets available slots for a given date.

### Bookings (Protected)
* `POST /api/bookings` — Creates a new appointment reservation.
* `GET /api/bookings/customer/:customerId` — Fetches all bookings belonging to a customer.

---

## 📈 Future Improvements

- [ ] **SMS Gateway Integration**: Hook up Twilio or AWS SNS for production-grade mobile OTP routing.
- [ ] **Interactive Stylist Calendar**: Real-time drag-and-drop staff schedules for salon admins.
- [ ] **Multi-language Support**: Add localized support for multi-city salon expansions.
- [ ] **Payment Processing Integration**: Add active Stripe/Razorpay checkouts to replace the simulation sandbox.

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
