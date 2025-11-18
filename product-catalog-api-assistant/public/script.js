// script.js - frontend logic to fetch and display products
const productsDiv = document.getElementById('products');
const categoriesDiv = document.getElementById('categories');
const loadBtn = document.getElementById('loadBtn');
const loadInBtn = document.getElementById('loadInBtn');
const loadCatBtn = document.getElementById('loadCatBtn');

function renderProducts(items) {
  productsDiv.innerHTML = '';
  if (!items || items.length === 0) {
    productsDiv.innerHTML = '<p>No products to show.</p>';
    return;
  }
  items.forEach(p => {
    const el = document.createElement('div');
    el.className = 'product';
    el.innerHTML = `
      <strong>${p.name}</strong><br/>
      Category: ${p.category} <br/>
      Price: ₹${p.price} <br/>
      Stock: <span class="${p.inStock ? 'in' : 'out'}">${p.inStock ? 'In stock' : 'Out of stock'}</span>
    `;
    productsDiv.appendChild(el);
  });
}

async function loadAll() {
  try {
    const res = await fetch('/products');
    const data = await res.json();
    renderProducts(data);
  } catch (err) {
    productsDiv.innerHTML = '<p>Error fetching products.</p>';
    console.error(err);
  }
}

async function loadInStock() {
  try {
    const res = await fetch('/products/instock');
    const data = await res.json();
    renderProducts(data);
  } catch (err) {
    productsDiv.innerHTML = '<p>Error fetching in-stock products.</p>';
    console.error(err);
  }
}

async function loadCategories() {
  try {
    const res = await fetch('/products/categories');
    const data = await res.json();
    categoriesDiv.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
  } catch (err) {
    categoriesDiv.innerHTML = '<p>Error fetching categories.</p>';
    console.error(err);
  }
}

loadBtn.addEventListener('click', loadAll);
loadInBtn.addEventListener('click', loadInStock);
loadCatBtn.addEventListener('click', loadCategories);
