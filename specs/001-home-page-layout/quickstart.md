# Quickstart: Home Page with Header and Footer

**Branch**: `001-home-page-layout`

---

## Prerequisites

- Node.js 18+
- npm 9+
- Git

---

## Setup

```bash
# 1. Clone and switch to the feature branch
git checkout 001-home-page-layout

# 2. Install frontend dependencies
cd client
npm install

# 3. Create the client environment file
cp .env.example .env
# No changes needed for this feature — no API calls involved
```

---

## Run Locally

```bash
# From the client/ directory
npm run dev
```

Open `http://localhost:5173` in your browser. You should see the home page with the Header and Footer rendered.

The backend (`server/`) is **not needed** for this feature — Header and Footer are fully static.

---

## Run Tests

```bash
# From the client/ directory
npm run test
```

Tests are located at:
- `src/components/Header/Header.test.jsx`
- `src/components/Footer/Footer.test.jsx`
- `src/components/Layout/Layout.test.jsx`

---

## Before You Start Coding — Asset Checklist

- [ ] Download the Game On logo from `https://www.thegameonbar.com/` and place it at `client/src/assets/images/logo/gameon-logo.png`
- [ ] Add Instagram, Facebook, and X SVG icons to `client/src/assets/images/icons/`
- [ ] Confirm social media profile URLs with the owner and update `client/src/data/footer.json`

---

## Key Files to Edit

| Task | File |
|---|---|
| Update nav links | `client/src/data/nav.json` |
| Update address, hours, phone, social | `client/src/data/footer.json` |
| Update brand colors | `client/src/styles/variables.css` |
| Update asset paths | `client/src/config/assets.js` |
| Add a new page | Create `client/src/pages/<Name>/<Name>.jsx`, add route in `client/src/App.jsx`, add entry in `nav.json` |

---

## Build for Production

```bash
# From the client/ directory
npm run build
# Output is in client/dist/
```
