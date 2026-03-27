# PetStore Frontend Demo

A React + Tailwind CSS frontend application for the [Swagger PetStore API](https://petstore3.swagger.io/), complete with a mock server and Playwright functional tests.

---

## 📁 Project Structure

```
petstore-frontend-demo/
├── frontend/          # React + Vite + Tailwind CSS app
├── mock-server/       # Express.js mock PetStore API server
├── e2e/               # Playwright end-to-end tests
└── screenshots/       # Test screenshots (committed)
```

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
# Frontend
cd frontend && npm install

# Mock server
cd mock-server && npm install

# E2E tests
cd e2e && npm install && npx playwright install chromium
```

### 2. Start the mock server

```bash
cd mock-server
npm start
# → Running on http://localhost:3001
```

### 3. Start the frontend

```bash
cd frontend
npm run dev
# → Running on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🐾 Features

| Page | Route | Description |
|------|-------|-------------|
| Pets | `/` | Browse pets filtered by status (available / pending / sold) |
| Pet Detail | `/pet/:id` | View full details for a specific pet |
| Inventory | `/inventory` | View store inventory counts by status |

---

## 🖥️ Mock Server API

The Express mock server (`mock-server/server.js`) implements the core PetStore endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pet/findByStatus?status=<status>` | List pets by status |
| GET | `/pet/:petId` | Get a pet by ID |
| GET | `/store/inventory` | Get inventory counts |
| GET | `/store/order/:orderId` | Get an order by ID |
| GET | `/health` | Health check |

**Custom port:** `PORT=4000 node server.js`

---

## 🧪 Running Tests

The Playwright tests in `e2e/` automatically start both the mock server and the frontend dev server:

```bash
cd e2e
npm test
```

The tests cover:
- Pets page: default view, status filters, card display
- Pet detail page: navigation, data display, error state
- Inventory page: stats, counts, status items
- Navigation: navbar links, logo

### Test screenshots

Screenshots captured during test runs are saved in the [`screenshots/`](./screenshots/) directory.

| Screenshot | Description |
|------------|-------------|
| ![Pets Available](./screenshots/pets-page-available.png) | Pets page — available filter |
| ![Pets Pending](./screenshots/pets-page-pending.png) | Pets page — pending filter |
| ![Pets Sold](./screenshots/pets-page-sold.png) | Pets page — sold filter |
| ![Pet Detail](./screenshots/pet-detail-buddy.png) | Pet detail page |
| ![Inventory](./screenshots/inventory-page.png) | Inventory page |
| ![Navigation](./screenshots/navigation.png) | Navigation |

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, React Router v6, Axios
- **Mock Server:** Express.js, CORS
- **Tests:** Playwright