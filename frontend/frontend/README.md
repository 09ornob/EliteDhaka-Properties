# EliteDhaka Properties — React Frontend

A full React frontend for the EliteDhaka Properties luxury real estate MERN website, converted from Google Stitch HTML templates.

## Tech Stack

- **React 18** with Vite
- **React Router DOM v6** for client-side routing
- **Tailwind CSS v3** for styling
- **Material Symbols Outlined** (Google) for icons
- **Playfair Display** + **Inter** from Google Fonts

---

## Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Home.jsx` | Hero, search widget, featured properties, CTA |
| `/properties` | `Properties.jsx` | Filterable property listings (grid + list view) |
| `/properties/:id` | `PropertyDetails.jsx` | Gallery, specs, amenities, inquiry form |
| `/about` | `About.jsx` | Company story, timeline, values |
| `/agents` | `Agents.jsx` | Agent cards with stats |
| `/contact` | `Contact.jsx` | Contact form + office info |

---

## Quick Start

```bash
cd elitedhaka-frontend
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

---

## Connecting to MERN Backend

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`.

Replace mock data in `src/data.js` with API calls:

### Example: Fetch properties from Express/MongoDB API

```js
// src/api/properties.js
export const fetchProperties = async () => {
  const res = await fetch('/api/properties');
  return res.json();
};
```

### Suggested Express API endpoints

```
GET    /api/properties          - List all properties (with filter query params)
GET    /api/properties/:id      - Get property by ID
POST   /api/properties          - Create property (admin)
PUT    /api/properties/:id      - Update property (admin)
DELETE /api/properties/:id      - Delete property (admin)

GET    /api/agents              - List all agents
GET    /api/agents/:id          - Get agent by ID

POST   /api/inquiries           - Submit contact/viewing inquiry
POST   /api/auth/login          - Admin login
```

---

## Features

- **Dark/Light mode toggle** with persistent UI state
- **Property search** with location, type, budget, bedroom filters
- **Grid/List view** switch on properties page
- **Property gallery** with thumbnail navigation
- **Inquiry form** on property detail page
- **Contact form** with success feedback
- **Fully responsive** mobile layout with slide-in sidebar nav
- **Smooth transitions** and hover microinteractions throughout

---

## Customization

### Colors (tailwind.config.js)
- Gold accent: `#f2ca50`
- Dark surface: `#0d141d`
- Update in `tailwind.config.js` → `theme.extend.colors`

### Adding real images
Replace placeholder Unsplash URLs in `src/data.js` with your Cloudinary or S3 URLs.

### Connecting real map
Replace the map placeholder in `Contact.jsx` with a Google Maps or Leaflet embed.
