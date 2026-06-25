# Product Browser App

A scalable full-stack product browsing application built to efficiently handle large datasets using **Cursor-Based Pagination with Snapshot Consistency**. The backend is designed to serve over **200,000 products** while maintaining consistent pagination even when new products are inserted or existing products are updated.

---

# Live Demo

### Frontend

> **Frontend URL:** `https://snapshot-cursor-pagination.vercel.app/`

### Backend API

> **Backend URL:** `https://snapshot-cursor-pagination.onrender.com`

---

# Project Overview

This project demonstrates how to build a scalable backend capable of browsing large product datasets efficiently.

The application allows users to:

* Browse products sorted by newest first.
* Filter products by category.
* Paginate efficiently using cursor-based pagination.
* Add new products.
* Update existing products.
* Maintain a consistent browsing experience even while data changes in the background.

The frontend provides a simple interface to interact with the backend APIs and visualize the pagination flow.

---

# Tech Stack

## Frontend

* React
* Vite
* Tailwind CSS
* Axios
* React Hot Toast

## Backend

* Node.js
* Express.js
* Prisma ORM

## Database

* PostgreSQL

## Deployment

* Frontend: Vercel
* Backend: Render
* Database: Neon PostgreSQL

---

# Database Design

Each product contains the following fields:

```text
id (UUID)
name
category
price
createdAt
updatedAt
```

Products are always ordered using:

```sql
ORDER BY updated_at DESC, id DESC
```

Using both `updated_at` and `id` guarantees deterministic ordering, even when multiple products share the same timestamp.

---

# Pagination Strategy

This project implements **Cursor-Based Pagination with Snapshot Consistency**.

Traditional OFFSET pagination becomes unreliable when new rows are inserted or updated while a user is browsing because record positions continuously shift. This can lead to duplicated or skipped records.

To solve this, the backend uses **cursor pagination** combined with a **snapshot timestamp**.

Each browsing session is assigned a `snapshotTime` during the first request. All subsequent requests are restricted to products that existed before that snapshot.

The pagination query follows this logic:

```sql
WHERE updated_at <= snapshotTime
AND (
    updated_at < cursorUpdatedAt
    OR (
        updated_at = cursorUpdatedAt
        AND id < cursorId
    )
)
ORDER BY updated_at DESC, id DESC
LIMIT :limit;
```

Each response returns:

* `snapshotTime`
* `cursorUpdatedAt`
* `cursorId`

These values are used by the client to request the next page while maintaining a consistent snapshot of the dataset.

This approach provides:

* No duplicate records
* No skipped records
* Stable browsing sessions
* Efficient pagination on large datasets

---

# API Endpoints

| Method | Endpoint        | Description                             |
| ------ | --------------- | --------------------------------------- |
| GET    | `/products`     | Browse products using cursor pagination |
| POST   | `/products`     | Add a new product                       |
| PATCH  | `/products/:id` | Update an existing product              |
| GET    | `/health`       | Check server and database health        |

---

# Running the Project Locally

## 1. Clone the repository

```bash
git clone https://github.com/rohit220604/snapshot-cursor-pagination

cd product-browser-app
```

---

## 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
DATABASE_URL=your_neon_database_url
PORT=5000
```

Run Prisma migrations:

```bash
npx prisma migrate deploy
```

(Optional) Seed the database:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

---

## 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The application will now be available locally.

---

# Project Structure

```text
product-browser-app
│
├── backend
│   ├── prisma
│   ├── src
│   │   ├── controllers
│   │   ├── services
│   │   ├── routes
│   │   ├── middleware
│   │   ├── validators
│   │   ├── config
│   │   └── utils
│   └── package.json
│
└── frontend
    ├── src
    │   ├── api
    │   ├── components
    │   ├── hooks
    │   └── App.jsx
    └── package.json
```

---

# Contributing

Contributions are always welcome.

1. Fork this repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "Add your feature"
```

4. Push your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request describing your changes.

Please ensure that your code follows the existing project structure and coding style.

---

# Future Improvements

With additional time, the following improvements could be added:

* Authentication and authorization
* Search functionality
* Advanced filtering and sorting
* Product deletion
* API rate limiting
* Redis caching
* Docker support
* Unit and integration testing
* CI/CD pipeline

---

# Contact

**Rohit Jaliminchi**

📧 Email: **rjrohit2264@gmail.com**

💼 LinkedIn: **https://www.linkedin.com/in/rohit-jaliminchi-98555224b**

If you have any questions, suggestions, or feedback, feel free to reach out.
