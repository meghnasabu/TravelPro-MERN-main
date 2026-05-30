# TravelPro

A full-stack travel management platform enabling users to explore, book, and review travel packages, while providing robust admin tools for content and booking management.

---

## 1. Project Overview

**TravelPro** is a comprehensive travel booking and management system. It solves the problem of fragmented travel planning by centralizing package discovery, booking, user management, and admin operations in a single platform.

### Key Features

- User registration, authentication, and profile management
- Browse, search, and book travel packages
- Admin dashboard for managing packages, locations, bookings, users, and complaints
- Gallery and activity management for each location/package
- Hidden spot submission and verification workflow
- Review and complaint system with admin replies
- Email notifications for bookings and payments

---

## 2. Architecture & Module Analysis

### Architecture

- **Monorepo**: Separate `Client` (React + Vite) and `Server` (Node.js + Express) folders
- **MVC Pattern** (Server): Models (Mongoose), Controllers (Express routes), Views (JSON API)
- **Component-based SPA** (Client): React with modular routing and layouts

### Modules & Responsibilities

#### Client

- **src/Routes/**: Centralized route definitions for Admin, User, Guest, and Basic flows
- **src/Admin/**: Admin dashboard, layouts, and management pages (packages, users, bookings, etc.)
- **src/Guest/**: Guest-facing pages (home, login, registration)
- **src/User/**: User dashboard, booking, profile, and review features
- **src/Basics/**: Shared or demo components (hooks, homepage)
- **public/styles/**: Global theming

#### Server

- **index.js**: Express app, API endpoints, MongoDB connection, file uploads, email notifications
- **public/uploads/**: Stores uploaded images (packages, locations, activities, etc.)

### Data & Control Flow

- **Frontend** interacts with the backend via RESTful APIs (CRUD for all entities)
- **Authentication**: Role-based (admin/user) via login endpoint
- **Admin** manages all resources; users interact with packages, bookings, reviews, and complaints
- **File uploads** handled via Multer, stored in `/public/uploads`
- **Email notifications** sent on booking/payment events

---

## 3. File Structure Explanation

<details>
<summary>Directory Tree</summary>

```
TravelPro/
├── Client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   └── styles/
│   │       └── Theme.css
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── Routes/
│       │   ├── AdminRoutes.jsx
│       │   ├── GuestRoutes.jsx
│       │   ├── MainRoutes.jsx
│       │   └── UserRoutes.jsx
│       ├── Admin/
│       │   ├── AdminLayout/
│       │   ├── Components/
│       │   └── Pages/
│       ├── Guest/
│       ├── User/
│       └── Basics/
├── Server/
│   ├── index.js
│   ├── package.json
│   └── public/
│       └── uploads/
```
</details>

### Important Files/Folders

- **Client/index.html**: SPA entry point
- **Client/src/main.jsx**: React root, router setup
- **Client/src/Routes/**: Route definitions for all user roles
- **Client/src/Admin/Pages/**: Admin management pages (Accomadation, City, Country, etc.)
- **Server/index.js**: Main Express server, all API endpoints
- **Server/public/uploads/**: Stores all uploaded images/files

### Entry Points

- **Frontend**: `Client/index.html` → `src/main.jsx`
- **Backend**: `Server/index.js`

---

## 4. Tech Stack

### Frontend

- **React** (^19.2.0)
- **Vite** (^7.2.4)
- **React Router** (^7.x)
- **MUI (Material UI)** (^7.3.7)
- **Axios** (^1.13.5)
- **Framer Motion** (^12.34.3)
- **ESLint** (^9.39.1)

### Backend

- **Node.js** (v18+ recommended)
- **Express** (^5.2.1)
- **Mongoose** (^9.1.3)
- **Multer** (^2.0.2) – file uploads
- **Nodemailer** (^8.0.2) – email notifications
- **CORS**

### Database

- **MongoDB Atlas** (cloud connection string in code)

---

## 5. Installation & Setup

### Prerequisites

- Node.js (v18+)
- npm
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the Repository

```sh
git clone <repo-url>
cd TravelPro
```

### 2. Setup Server

```sh
cd Server
npm install
```

- **Environment Variables**:  
  - Update MongoDB connection string in `index.js` if needed.
  - Update email credentials for Nodemailer.

### 3. Setup Client

```sh
cd ../Client
npm install
```

---

## 6. Running the Project

### Development Mode

**Start Backend:**

```sh
cd Server
npm run dev
```

**Start Frontend:**

```sh
cd Client
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173) (default Vite port)
- Backend: [http://localhost:5000](http://localhost:5000)

### Production Build

**Frontend:**

```sh
npm run build
npm run preview
```

**Backend:**  
Deploy `Server/index.js` to your Node.js host (Heroku, Render, etc.)

### Background Services

- MongoDB Atlas (cloud)
- No additional background services required

---

## 7. API Documentation

### Authentication

- `POST /Login`  
  - `{ email, password }`  
  - Returns: `{ role, id, name, message }`

### Admin APIs

- CRUD for `/admin`, `/country`, `/city`, `/location`, `/package`, `/accomadation`, `/activity`, `/gallery`, `/packageLocation`, `/user`, `/booking`, `/complaint`, `/review`, `/hiddenSpot`
- File uploads: Use `multipart/form-data` for endpoints accepting images

### Booking

- `POST /addBooking`  
  - `{ userId, packageId, toDate, count }`
- `PUT /booking/payment/:id`
- `PUT /booking/cancel/:id`
- `GET /myBooking/:userId`

### Review

- `POST /review`  
  - `{ reviewDescription, reviewCount, packageId?, hiddenspotId?, userId }`
- `GET /review/package/:packageId`
- `GET /review/hiddenspot/:hiddenspotId`

### Complaint

- `POST /complaint`
- `PUT /complaint/reply/:id`
- `GET /complaint/user/:id`

### Hidden Spot

- `POST /addHiddenSpot`
- `PUT /acceptHiddenSpot/:id`
- `PUT /rejectHiddenSpot/:id`
- `GET /hiddenSpotRadius?lat=...&lng=...&radius=...`

**Authentication:**  
- No JWT/session; role is determined at login and passed to the client.

---

## 8. Usage Guide

### User Flow

1. **Guest**: Register or login
2. **User**: Browse packages, view details, book, pay, review, submit complaints, suggest hidden spots
3. **Admin**: Manage all entities, approve/reject hidden spots, reply to complaints

### Screens/Features

- **Admin Dashboard**: Manage packages, users, bookings, complaints, hidden spots
- **User Dashboard**: View bookings, profile, reviews, submit complaints
- **Gallery**: View and upload images for locations/packages
- **Hidden Spots**: Users submit, admins verify
- **Booking**: Select package, dates, people, pay, receive email confirmation

---

## 9. Known Issues / Limitations

- **No JWT/session authentication**: Role is client-side, not secure for production
- **Sensitive credentials**: Email password and DB string are hardcoded
- **No input validation/sanitization**: Vulnerable to injection/XSS
- **No rate limiting or brute-force protection**
- **No HTTPS enforcement**
- **No test coverage**
- **Scalability**: Single server, no horizontal scaling
- **File uploads**: No cleanup or CDN integration

---

## 10. Improvements / Future Scope

- Implement JWT-based authentication and authorization
- Move secrets to environment variables (.env)
- Add input validation and error handling
- Integrate payment gateway (currently only mock payment)
- Add test coverage (unit/integration)
- Use cloud storage (S3, etc.) for uploads
- Add user roles and permissions
- Implement logging and monitoring
- Add pagination and search to listings
- Improve UI/UX and accessibility

---

## 11. Contribution Guidelines

- Fork the repo, create a feature branch, submit PRs
- Follow existing code style (ESLint enforced)
- Document new endpoints/components

---

## 12. License

**Suggested:** MIT License

---

Let me know if you want this saved as a README.md or need further customization!
