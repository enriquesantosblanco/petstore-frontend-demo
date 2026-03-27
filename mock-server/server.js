/**
 * PetStore Mock Server
 *
 * Implements the core PetStore API endpoints used by the frontend.
 * Swagger reference: https://petstore3.swagger.io/
 *
 * Start with: node server.js  (default port 3001)
 * Custom port: PORT=4000 node server.js
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ──────────────────────────────────────────────
// Seed data
// ──────────────────────────────────────────────
const PETS = [
  {
    id: 1,
    name: 'Buddy',
    status: 'available',
    category: { id: 1, name: 'Dogs' },
    photoUrls: ['https://placedog.net/400/300?id=1'],
    tags: [{ id: 1, name: 'friendly' }, { id: 2, name: 'trained' }],
  },
  {
    id: 2,
    name: 'Whiskers',
    status: 'available',
    category: { id: 2, name: 'Cats' },
    photoUrls: ['https://placekitten.com/400/300'],
    tags: [{ id: 3, name: 'indoor' }],
  },
  {
    id: 3,
    name: 'Goldie',
    status: 'pending',
    category: { id: 3, name: 'Fish' },
    photoUrls: [],
    tags: [{ id: 4, name: 'aquatic' }],
  },
  {
    id: 4,
    name: 'Rex',
    status: 'sold',
    category: { id: 1, name: 'Dogs' },
    photoUrls: ['https://placedog.net/400/300?id=4'],
    tags: [{ id: 1, name: 'friendly' }],
  },
  {
    id: 5,
    name: 'Mittens',
    status: 'available',
    category: { id: 2, name: 'Cats' },
    photoUrls: ['https://placekitten.com/401/300'],
    tags: [{ id: 5, name: 'playful' }, { id: 3, name: 'indoor' }],
  },
  {
    id: 6,
    name: 'Tweety',
    status: 'pending',
    category: { id: 4, name: 'Birds' },
    photoUrls: [],
    tags: [{ id: 6, name: 'singing' }],
  },
  {
    id: 7,
    name: 'Max',
    status: 'available',
    category: { id: 1, name: 'Dogs' },
    photoUrls: ['https://placedog.net/400/300?id=7'],
    tags: [{ id: 2, name: 'trained' }, { id: 7, name: 'large' }],
  },
  {
    id: 8,
    name: 'Luna',
    status: 'sold',
    category: { id: 2, name: 'Cats' },
    photoUrls: ['https://placekitten.com/402/300'],
    tags: [{ id: 3, name: 'indoor' }, { id: 5, name: 'playful' }],
  },
  {
    id: 9,
    name: 'Nemo',
    status: 'available',
    category: { id: 3, name: 'Fish' },
    photoUrls: [],
    tags: [{ id: 4, name: 'aquatic' }],
  },
  {
    id: 10,
    name: 'Coco',
    status: 'available',
    category: { id: 4, name: 'Birds' },
    photoUrls: [],
    tags: [{ id: 6, name: 'singing' }, { id: 8, name: 'colorful' }],
  },
];

const ORDERS = [
  {
    id: 1,
    petId: 4,
    quantity: 1,
    shipDate: '2024-01-15T10:00:00.000Z',
    status: 'delivered',
    complete: true,
  },
  {
    id: 2,
    petId: 8,
    quantity: 1,
    shipDate: '2024-02-20T14:00:00.000Z',
    status: 'delivered',
    complete: true,
  },
  {
    id: 3,
    petId: 3,
    quantity: 1,
    shipDate: '2024-03-01T09:00:00.000Z',
    status: 'placed',
    complete: false,
  },
];

// ──────────────────────────────────────────────
// Pet endpoints
// ──────────────────────────────────────────────

/** GET /pet/findByStatus?status=available */
app.get('/pet/findByStatus', (req, res) => {
  const { status } = req.query;
  const validStatuses = ['available', 'pending', 'sold'];
  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ code: 400, type: 'error', message: 'Invalid status value' });
  }
  const result = PETS.filter((p) => p.status === status);
  res.json(result);
});

/** GET /pet/:petId */
app.get('/pet/:petId', (req, res) => {
  const petId = parseInt(req.params.petId, 10);
  if (isNaN(petId)) {
    return res.status(400).json({ code: 400, type: 'error', message: 'Invalid pet ID' });
  }
  const pet = PETS.find((p) => p.id === petId);
  if (!pet) {
    return res.status(404).json({ code: 404, type: 'error', message: 'Pet not found' });
  }
  res.json(pet);
});

// ──────────────────────────────────────────────
// Store endpoints
// ──────────────────────────────────────────────

/** GET /store/inventory */
app.get('/store/inventory', (_req, res) => {
  const inventory = PETS.reduce((acc, pet) => {
    acc[pet.status] = (acc[pet.status] || 0) + 1;
    return acc;
  }, {});
  res.json(inventory);
});

/** GET /store/order/:orderId */
app.get('/store/order/:orderId', (req, res) => {
  const orderId = parseInt(req.params.orderId, 10);
  if (isNaN(orderId)) {
    return res.status(400).json({ code: 400, type: 'error', message: 'Invalid order ID' });
  }
  const order = ORDERS.find((o) => o.id === orderId);
  if (!order) {
    return res.status(404).json({ code: 404, type: 'error', message: 'Order not found' });
  }
  res.json(order);
});

// ──────────────────────────────────────────────
// Health check
// ──────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ──────────────────────────────────────────────
// Start
// ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`PetStore mock server running on http://localhost:${PORT}`);
});

module.exports = app;
