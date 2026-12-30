# Cerebral Heights — Official Institutional Website & CMS

Official full-stack digital platform for **Cerebral Heights** (Rasulpur R/A, Dhonia, Dhaka, Bangladesh), uniting **Academic Education** (Class 4–10, IGCSE, O Levels & A Levels) and **IT Training** (modern digital, technology, and creative skill development).

---

## 1. Brand & Design System

- **Strict Brand Palette**:
  - Black: `#000000`
  - White: `#FFFFFF`
  - Brand Mint: `#07ECC5`
  - Pure Achromatic Neutrals: `#0A0A0A` through `#F7F7F7` (zero blue-tinted greys)
- **Typography**: `Space Grotesk` (editorial headlines & navigation), `Inter` (body text), `JetBrains Mono` (tabular indices & metadata).
- **Brand Logo Assets**:
  - Light surface default: `frontend/public/brand/logo-on-light.svg`
  - Dark surface default: `frontend/public/brand/logo-on-dark.svg`
  - Replaceable anytime without code edits via **Django Admin → Site Configuration** (`logo_on_light` and `logo_on_dark`), preserving original aspect ratios and colors.
- **Content Integrity**:
  - Zero fabricated institutional statistics, teacher credentials, or fake student quotes.
  - IT Training courses default to `Proposed Track — Register Interest` (`availability_status="enquiring"`) until officially confirmed by the institution in Django Admin.

---

## 2. Technology Stack

- **Backend (`backend/`)**: Python 3.14, Django 5.2, Django REST Framework, PostgreSQL 18 (`cerebral_heights`), JWT Auth (`djangorestframework-simplejwt`), `django-filter`, `django-cors-headers`, `Pillow`.
- **Frontend (`frontend/`)**: React 18, Vite 6, TypeScript 5.7, Tailwind CSS 3.4, React Router 6, Framer Motion, Lucide React, Axios.

---

## 3. Running Locally

### Backend (Django + PostgreSQL)

```powershell
cd d:\Projects\CH\backend
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py seed_cerebral_heights
.\.venv\Scripts\python.exe manage.py runserver 8010
```

- **REST API Base**: `http://localhost:8010/api/v1/`
- **Django Admin CMS**: `http://localhost:8010/admin/`
  - Local development credentials (configurable via `DJANGO_ADMIN_USER` / `DJANGO_ADMIN_PASSWORD` env vars before running `seed_cerebral_heights`):
    - Username: `admin`
    - Password: `CerebralHeightsAdmin2026!`
- **Dynamic Sitemap & Robots**: `http://localhost:8010/sitemap.xml` and `http://localhost:8010/robots.txt`

### Frontend (React + Vite)

```powershell
cd d:\Projects\CH\frontend
npm.cmd run dev
```

- **Frontend URL**: `http://localhost:5173`

---

## 4. Key API Endpoints (`/api/v1/`)

| Endpoint | Method | Access | Purpose |
|---|---|---|---|
| `/api/v1/core/config/` | `GET` | Public | Global institution configuration, logos, contact & SEO |
| `/api/v1/content/home/` | `GET` | Public | Editable Homepage editorial copy, images & approach pillars |
| `/api/v1/content/about/` | `GET` | Public | Editable About page story, mission, vision & history |
| `/api/v1/academics/` | `GET` | Public | Academic division overview, programs & subjects |
| `/api/v1/academics/programs/<slug>/` | `GET` | Public | Individual academic program detail |
| `/api/v1/it-training/` | `GET` | Public | IT Training categories, editable courses & project briefs |
| `/api/v1/it-training/courses/<slug>/` | `GET` | Public | Individual IT Training track detail & modules |
| `/api/v1/faculty/` | `GET` | Public | Filterable faculty & trainers directory |
| `/api/v1/content/gallery/` | `GET` | Public | Photography & video gallery plates |
| `/api/v1/content/events/` | `GET` | Public | Campus seminars, events & workshops |
| `/api/v1/content/achievements/` | `GET` | Public | Verified achievements archive |
| `/api/v1/content/testimonials/` | `GET` | Public | Permitted community reflections |
| `/api/v1/admissions/enquiries/` | `POST` | Public (Write-Only) | Academic & IT Training admission enquiry (`GET` restricted to staff) |
| `/api/v1/contact/` | `POST` | Public (Write-Only) | Campus contact form submission (`GET` restricted to staff) |
