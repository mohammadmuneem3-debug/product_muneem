// server.js - Simple Product Display API using Express
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// In-memory product data
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Office Chair", category: "Furniture", price: 7000, inStock: false },
  { id: 4, name: "Wrist Watch", category: "Accessories", price: 3200, inStock: true },
  { id: 5, name: "Desk Lamp", category: "Furniture", price: 1500, inStock: false }
];

// Middleware to serve static files from 'public'
app.use(express.static(path.join(__dirname, 'public')));

// GET /products - return all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/categories - return unique categories
app.get('/products/categories', (req, res) => {
  const categories = Array.from(new Set(products.map(p => p.category)));
  res.json({ categories });
});

// GET /products/instock - return only products where inStock is true
app.get('/products/instock', (req, res) => {
  const instock = products.filter(p => p.inStock === true);
  res.json(instock);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
