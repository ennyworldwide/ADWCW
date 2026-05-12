# 🎓 Student Course Hub

A full-stack university programme marketing web application built with **Deno** and **Oak**, following the **MVC (Model-View-Controller)** pattern. Built as part of the CTEC3705 Advanced Web Development module at De Montfort University.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the App](#running-the-app)
- [Admin Access](#admin-access)
- [Security](#security)
- [Database](#database)
- [Pages & Routes](#pages--routes)
- [Accessibility](#accessibility)

---

## Overview

The Student Course Hub allows a university to market its undergraduate and postgraduate degree programmes to prospective students. Prospective students can browse programmes, view modules and staff, and register their interest. Administrators can manage programmes, modules, staff, and view/export mailing lists of interested students.

---

## Features

### Student-Facing
- Browse all published undergraduate and postgraduate programmes
- Filter programmes by level (UG / PG)
- View detailed programme pages including modules per year and staff
- Register interest in a programme (name + email)
- Withdraw interest from a programme
- About and Contact pages
- Fully responsive — mobile friendly
- WCAG2 accessible — keyboard navigable, semantic HTML, skip links

### Admin
- Secure login with session-based authentication
- Dashboard with stats (programmes, published, modules, registrations)
- Create, edit, delete, publish/unpublish programmes
- View prospective student registrations per programme
- Export mailing lists as CSV
- Remove invalid or duplicate registrations
- Role-based access control (admin only routes)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | [Deno](https://deno.com) v2.x |
| Web Framework | [Oak](https://jsr.io/@oak/oak) |
| Database | SQLite via [@db/sqlite](https://jsr.io/@db/sqlite) |
| Password Hashing | [bcryptjs](https://www.npmjs.com/package/bcryptjs) |
| Templating | Server-side HTML via JS template literals |
| Styling | Vanilla CSS (custom properties, sub-grid, container queries) |
| Client-side | Vanilla JavaScript (Fetch API, DOM manipulation) |
| Architecture | MVC (Model-View-Controller) |

---

## Project Structure

```
/
├── main.js                        # App entry point
├── router.js                      # All route definitions
├── course_hub.db                  # SQLite database (auto-created)
│
├── db/
│   ├── database.js                # DB connection + schema creation
│   └── seed.js                    # Seed data (programmes, modules, staff, admin user)
│
├── models/
│   ├── programme.js               # Programme queries
│   ├── module.js                  # Module queries
│   ├── staff.js                   # Staff queries
│   ├── user.js                    # User queries
│   ├── interest.js                # Interest registration queries
│   └── session.js                 # Session management
│
├── controllers/
│   ├── publicController.js        # Public-facing pages
│   ├── interestController.js      # Interest registration/withdrawal
│   └── adminController.js        # Admin CRUD + auth
│
├── views/
│   ├── layout.js                  # Shared HTML layout (header, footer)
│   ├── home.js                    # Home page
│   ├── programmes.js              # Programmes listing page
│   ├── programme.js               # Individual programme page
│   ├── about.js                   # About page
│   ├── contact.js                 # Contact page
│   └── admin/
│       ├── login.js               # Admin login page
│       ├── dashboard.js           # Admin dashboard
│       ├── programmes.js          # Admin programme management
│       └── students.js            # Student registrations page
│
├── middleware/
│   ├── auth.js                    # Session + auth middleware
│   └── security.js                # XSS protection, validation helpers, security headers
│
└── static/
    ├── style.css                  # Global styles
    └── client.js                  # Client-side JS (fetch, DOM updates)
```

---

## Getting Started

### Prerequisites

- [Deno](https://deno.com) v2.x installed

Install Deno on **Windows**:
```powershell
irm https://deno.land/install.ps1 | iex
```

Install Deno on **Mac/Linux**:
```bash
curl -fsSL https://deno.land/install.sh | sh
```

Verify installation:
```bash
deno --version
```

### Clone / Download

Download or clone the project into a local folder, then open a terminal in that folder.

---

## Running the App

### 1. Seed the database

This creates the SQLite database and populates it with sample programmes, modules, staff, and an admin user:

```bash
deno run --allow-net --allow-read --allow-write --allow-env db/seed.js
```

You should see:
```
Seeding database...
Admin user created (username: admin, password: admin123)
Staff seeded
Programmes seeded
Modules seeded
Programme-module links seeded
Interest registrations seeded
Database seeding complete!
```

### 2. Start the server

```bash
deno run --allow-net --allow-read --allow-write --allow-env main.js
```

### 3. Open in browser

```
http://localhost:8000
```

---

## Admin Access

| Field | Value |
|---|---|
| URL | `http://localhost:8000/admin/login` |
| Username | `admin` |
| Password | `admin123` |

> ⚠️ Change the admin password after first login in a production environment.

---

## Security

The application implements several security measures:

- **SQL Injection prevention** — all database queries use prepared statements with parameterised inputs
- **XSS prevention** — all user-generated content is escaped via `escapeHtml()` before being rendered in HTML
- **Session-based authentication** — sessions stored in the database with expiry timestamps
- **HTTP-only cookies** — session cookies are inaccessible to JavaScript
- **Security headers** — every response includes:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `X-XSS-Protection: 1; mode=block`
  - `Content-Security-Policy`
  - `Referrer-Policy`
- **Role-based access control** — admin routes are protected by `requireAuth` middleware
- **Input validation** — all form inputs are validated and sanitised server-side

---

## Database

The SQLite database (`course_hub.db`) is auto-created on first run. It contains the following tables:

| Table | Description |
|---|---|
| `users` | Admin accounts with hashed passwords |
| `sessions` | Active login sessions with expiry |
| `staff` | Staff members (programme/module leaders) |
| `programmes` | Degree programmes (UG/PG, published flag) |
| `modules` | Individual modules with year of study |
| `programme_modules` | Many-to-many join between programmes and modules |
| `interest_registrations` | Prospective student contact details |

---

## Pages & Routes

### Public Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Home page |
| GET | `/programmes` | Browse all programmes |
| GET | `/programmes/:slug` | Individual programme detail |
| GET | `/about` | About page |
| GET | `/contact` | Contact page |
| POST | `/contact` | Contact form submission |

### Interest Routes

| Method | Route | Description |
|---|---|---|
| POST | `/interest/register` | Register interest in a programme |
| POST | `/interest/withdraw` | Withdraw interest |
| GET | `/interest/check` | Check interest status (JSON API) |

### Admin Routes

| Method | Route | Description |
|---|---|---|
| GET | `/admin/login` | Login page |
| POST | `/admin/login` | Login form submission |
| GET | `/admin/logout` | Logout |
| GET | `/admin` | Dashboard |
| GET | `/admin/programmes` | Manage programmes |
| GET | `/admin/programmes/new` | New programme form |
| POST | `/admin/programmes` | Create programme |
| GET | `/admin/programmes/:id/edit` | Edit programme form |
| POST | `/admin/programmes/:id` | Update programme |
| POST | `/admin/programmes/:id/toggle` | Publish/unpublish |
| POST | `/admin/programmes/:id/delete` | Delete programme |
| GET | `/admin/students` | View registrations |
| POST | `/admin/students/:id/delete` | Remove registration |
| GET | `/admin/students/export` | Export CSV mailing list |

---

## Accessibility

The application is built with accessibility as a priority:

- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<article>`)
- Skip-to-content link for keyboard users
- All images have descriptive `alt` attributes
- ARIA labels and roles where needed
- Sufficient colour contrast (WCAG AA compliant)
- Visible focus states on all interactive elements
- Responsive layout — usable on all screen sizes
- Form labels properly associated with inputs

---

## Module Information

- **Module:** CTEC3705 Advanced Web Development
- **Assessment:** Web Project (60% of module mark)
- **Deadline:** 29/05/2026 at 12:00 noon
- **Institution:** De Montfort University