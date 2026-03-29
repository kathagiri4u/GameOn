# GameOn Sports Bar

Website for GameOn Sports Bar, Austin, Texas. React.js frontend (Vite) with a Node.js/Express backend that proxies ESPN API calls.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Routing | React Router v6 |
| Styling | CSS Modules |
| Backend | Node.js, Express |
| Data | ESPN API (server-proxied) |

---

## Project Structure

```
GameOn/
├── client/                               # React frontend (Vite)
│   ├── index.html                        # Vite HTML entry point
│   ├── vite.config.js                    # Vite config
│   ├── .env                              # Client env vars (VITE_ prefix)
│   └── src/
│       ├── main.jsx                      # React entry point
│       ├── App.jsx                       # Route definitions
│       ├── config/
│       │   └── assets.js                 # Centralized image/asset path resolver
│       ├── services/
│       │   └── espn.js                   # ESPN API abstraction (calls Node proxy)
│       ├── data/
│       │   ├── menu/
│       │   │   ├── food.json             # Food menu items
│       │   │   ├── drinks.json           # Drinks menu items
│       │   │   └── specials.json         # Daily/weekly specials
│       │   ├── nav.json                  # Navigation links
│       │   └── footer.json               # Footer data (address, hours, social, legal)
│       ├── components/
│       │   ├── Layout/
│       │   │   ├── Layout.jsx            # Wraps all pages with Header + Footer
│       │   │   └── Layout.module.css
│       │   ├── Header/
│       │   │   ├── Header.jsx            # Logo, nav links, "Reserve a Table" CTA
│       │   │   └── Header.module.css
│       │   ├── Footer/
│       │   │   ├── Footer.jsx            # Address, hours, social links, copyright
│       │   │   └── Footer.module.css
│       │   ├── MenuCard/
│       │   │   ├── MenuCard.jsx          # Reusable menu item card
│       │   │   └── MenuCard.module.css
│       │   └── GameCard/
│       │       ├── GameCard.jsx          # ESPN game/event card
│       │       └── GameCard.module.css
│       ├── pages/
│       │   ├── Home/
│       │   │   └── Home.jsx
│       │   ├── Menu/
│       │   │   └── Menu.jsx
│       │   ├── Events/
│       │   │   └── Events.jsx            # ESPN-powered sports calendar
│       │   ├── Gallery/
│       │   │   └── Gallery.jsx
│       │   ├── About/
│       │   │   └── About.jsx
│       │   └── Contact/
│       │       └── Contact.jsx
│       ├── assets/
│       │   ├── images/
│       │   │   ├── logo/                 # Site logo
│       │   │   ├── hero/                 # Hero/banner images
│       │   │   ├── gallery/              # Bar/event photos
│       │   │   ├── menu/                 # Food & drink photos
│       │   │   └── icons/                # UI and sport icons (SVG)
│       │   └── fonts/                    # Self-hosted web fonts
│       └── styles/
│           ├── global.css               # Resets, typography, CSS custom properties
│           └── variables.css            # Brand colors, spacing scale
│
└── server/                               # Node.js + Express backend
    ├── index.js                          # Express app entry point
    ├── .env                              # Server env vars (ESPN_API_KEY, etc.)
    ├── package.json
    └── routes/
        └── espn.js                       # /api/espn proxy routes
```

---

## Getting Started

### Install dependencies
```bash
# Frontend
cd client && npm install

# Backend
cd server && npm install
```

### Environment variables

**client/.env**
```
VITE_API_BASE_URL=http://localhost:3001
```

**server/.env**
```
ESPN_API_BASE_URL=
ESPN_API_KEY=
PORT=3001
```

Never commit either `.env` file to version control.

### Run locally
```bash
# Start backend (from /server)
npm run dev

# Start frontend (from /client)
npm run dev
```

---

## Content Management

All routine updates are made to data files only — no component changes needed.

### Update the menu
Edit the relevant file in `client/src/data/menu/`:
- `food.json` — food items
- `drinks.json` — drink items
- `specials.json` — daily or weekly specials

### Update navigation links
Edit `client/src/data/nav.json`. `<Header />` reads from it automatically.

### Update footer info (address, hours, phone, social links)
Edit `client/src/data/footer.json` only.

### Add a new page
1. Create `client/src/pages/<PageName>/<PageName>.jsx`
2. Register the route in `client/src/App.jsx`
3. Add the nav entry to `client/src/data/nav.json`

### Add or replace images
Place images in the correct `client/src/assets/images/<category>/` subfolder:

| Category | Folder |
|---|---|
| Site logo | `assets/images/logo/` |
| Hero / banner | `assets/images/hero/` |
| Gallery photos | `assets/images/gallery/` |
| Food & drink photos | `assets/images/menu/` |
| Icons (SVG) | `assets/images/icons/` |

Reference images through `src/config/assets.js` — never hard-code paths in components.

---

## Specs

- [specs/components.md](specs/components.md) — Header, Footer, and Layout component contracts
- [specs/espn-service.md](specs/espn-service.md) — ESPN service function signatures
