# Product Catalog API (Starter)

## Project Description
A simple Node.js + Express Product Display API and a minimal frontend to fetch and display products.
Technologies: Node.js, Express, plain JavaScript, HTML.

## Project Structure
```
product-catalog-api-assistant/
├─ server.js
├─ package.json
├─ .gitignore
├─ README.md
└─ public/
   ├─ index.html
   └─ script.js
```

## API Documentation

1. **GET /products**
   - Returns all products (JSON array).
   - Sample Response:
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]
```

2. **GET /products/categories**
   - Returns unique product categories.
   - Sample Response:
```json
{
  "categories": ["Electronics","Furniture","Accessories"]
}
```

3. **GET /products/instock**
   - Returns products where `inStock` is `true`.
   - Sample Response:
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]
```

## Installation & Setup
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd product-catalog-api-assistant
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   npm start
   ```
   Server will start at: `http://localhost:3000`

4. Open the frontend:
   Visit `http://localhost:3000` in your browser.

## GitHub Repository Link
Replace this line with your repository URL after you create the repo.

## Author
Your Name Here
