# Real Estate Backend (MERN)

A lightweight, reusable, production-ready backend for a Bangladeshi Real Estate / Property Agency website template. This is **not** a website builder — the frontend is a static template; this backend only manages dynamic business data behind it.

## Tech Stack

Node.js · Express.js · MongoDB · Mongoose · JWT · bcrypt · Multer · Nodemailer · Zod

## Architecture

Feature-based modular architecture. Every module follows the same five-file pattern:

```
src/
  modules/
    auth/          model.js  controller.js  service.js  route.js  validation.js
    dashboard/                controller.js  service.js  route.js   (no model — aggregates other modules)
    property/      model.js  controller.js  service.js  route.js  validation.js  upload.js
    lead/           ...
    agent/          ...
    testimonial/    ...
    faq/            ...
    newsletter/     ...
    settings/       ...
    media/          ...        (Media Library — Phase 9)
  shared/
    config/        env.js
    database/      connect.js
    middlewares/   auth, validate, error, rateLimiter, upload
    uploads/       (uploaded files live here, served at /uploads/*)
    utils/         ApiError, ApiResponse, catchAsync, generateTokens, sendEmail, slugify, queryBuilder, imageProcessor
  scripts/         seedAdmin.js
  app.js
  server.js
```

Request flow is always `route → validate (Zod) → controller → service → model`. Controllers stay thin (parse request, call service, shape response); all business logic lives in services.

**One addition beyond the original spec:** a `media` module was added to implement Phase 9 (Media Library) as real, callable endpoints — the original module list didn't include it, but the phase's requirements (upload, delete, rename, folders, search, compression) need a backing model and routes to exist.

## Setup (target: under 30 minutes for a new client)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment** — copy `.env.example` to `.env` and fill in your values (MongoDB URI, JWT secrets, SMTP credentials, admin seed credentials).
   ```bash
   cp .env.example .env
   ```

3. **Create the admin account** — there is no registration endpoint by design (single admin role, per spec). Run the seed script once:
   ```bash
   npm run seed:admin
   ```

4. **Run it**
   ```bash
   npm run dev     # nodemon, local development
   npm start        # production
   ```

5. **Deploy** — push to any Node host (Railway, Render, a VPS, etc.), point `MONGODB_URI` at Atlas or a managed Mongo instance, set `CLIENT_URL`/`BASE_URL` to your real domains, and run `npm run seed:admin` once against production.

For a new client: clone this repo, repeat steps 1–4 with their `.env` values, import their property listings via the property API, done.

## Authentication

JWT access + refresh tokens. `POST /api/v1/auth/login` returns both; send the access token as `Authorization: Bearer <token>` on protected routes. When it expires, hit `POST /api/v1/auth/refresh-token` with the refresh token to get a new access token without forcing a re-login. Refresh tokens are invalidated server-side on logout, password reset, or password change.

## API Overview

All routes are prefixed with `/api/v1`. Public routes need no token; protected routes require `Authorization: Bearer <accessToken>`.

| Module | Public | Protected (admin) |
|---|---|---|
| **auth** | POST /auth/login, /auth/refresh-token, /auth/forgot-password, /auth/reset-password/:token | POST /auth/logout, /auth/change-password · GET /auth/me |
| **dashboard** | — | GET /dashboard, /dashboard/stats, /dashboard/recent-leads, /dashboard/recent-inquiries |
| **properties** | GET /properties, /properties/featured, /properties/slug/:slug | GET /properties/:id · POST/PUT /properties(/:id) · DELETE /properties/:id |
| **leads** | POST /leads | GET /leads, /leads/:id · PATCH /leads/:id/status · DELETE /leads/:id |
| **agents** | GET /agents, /agents/:id | POST/PUT /agents(/:id) · DELETE /agents/:id |
| **testimonials** | GET /testimonials, /testimonials/:id | POST/PUT /testimonials(/:id) · DELETE /testimonials/:id |
| **faqs** | GET /faqs, /faqs/:id | POST/PUT /faqs(/:id) · DELETE /faqs/:id |
| **newsletter** | POST /newsletter/subscribe | GET /newsletter, /newsletter/export (CSV) · DELETE /newsletter/:id |
| **settings** | GET /settings | PUT /settings |
| **media** | — | GET /media, /media/folders · POST /media/upload · PATCH /media/:id/rename, /media/:id/move · DELETE /media/:id |

All list endpoints support `?page=&limit=&sort=&search=` plus field-specific filters (e.g. `?propertyType=Apartment&city=Dhaka&priceMin=1000000&isFeatured=true` on `/properties`). Every response follows the same envelope:

```json
{ "success": true, "statusCode": 200, "message": "...", "data": ..., "meta": { "page": 1, "limit": 10, "total": 42, "totalPages": 5 } }
```

### Property uploads

`POST`/`PUT /properties` accept `multipart/form-data` with file fields `mainImage` (1), `gallery` (up to 15), `floorPlans` (up to 10), `brochure` (1 PDF), `floorPlanPdf` (1 PDF), alongside the regular text fields. Nested fields (`amenities`, `googleMapCoordinates`, `videos`) should be sent as JSON strings, e.g. `amenities: '{"lift":true,"parking":true}'`.

## Security & API Features Implemented

- Helmet, CORS (locked to `CLIENT_URL`), gzip compression, request logging (morgan)
- `express-mongo-sanitize` strips NoSQL-injection operators from input
- Rate limiting: general API limiter + a stricter limiter on auth endpoints
- Zod validation on every mutating route; consistent error shape from a single global error handler
- Passwords hashed with bcrypt (cost 12); JWT access/refresh token pair; reset tokens are hashed before storage and expire after 30 minutes
- Multer file-type and size limits enforced per upload field (images vs PDFs)
- Image compression on upload via sharp (Media Library)
- Soft-delete on properties (`isActive: false`) so lead history referencing a property isn't orphaned

## Database Collections

Admin, Property, Lead, Agent, Testimonial, Faq, NewsletterSubscriber, SiteSettings, **Media** (added to back Phase 9).

## Notes on a Few Design Choices

- **Property "videos"** are stored as an array of URLs (YouTube/Vimeo/hosted), not uploaded video files — keeps the backend lightweight and avoids large binary uploads, matching the "lightweight, reusable" objective.
- **Lead "budget"** is a free-text field rather than a fixed enum, since agencies define their own budget bands.
- **SiteSettings** is a singleton (one document, fixed key) rather than a list, since a site has exactly one set of settings.

## What's Not Included (per spec, listed as future paid add-ons)

Property booking system, online payments (bKash/Nagad/Rocket/SSLCommerz), CRM integration, property comparison, saved properties, user accounts, property reviews, blog module, multi-language, multiple admin roles.
