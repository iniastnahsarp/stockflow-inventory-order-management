# StockFlow – Inventory & Order Management System

StockFlow is a beginner-friendly full-stack web application for managing products, monitoring inventory, and creating customer orders.

The application provides a React dashboard connected to a Spring Boot REST API and PostgreSQL database.

## Features

- Dashboard with inventory statistics
- Add and view products
- Product CRUD REST APIs
- Create customer orders
- Automatic order total calculation
- Automatic stock deduction when an order is placed
- Stock availability validation
- Low-stock monitoring
- PostgreSQL database integration

## Technology Stack

**Frontend**
- React
- JavaScript
- CSS
- Vite
- Axios

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- REST APIs
- Maven

**Database**
- PostgreSQL

**Tools**
- Git
- GitHub
- VS Code

## Project Architecture

```text
StockFlow/
├── backend/
│   └── src/main/java/com/stockflow/
│       ├── controller/
│       ├── entity/
│       ├── repository/
│       └── service/
├── frontend/
│   └── src/
│       ├── services/
│       ├── App.jsx
│       └── App.css
├── database/
├── docs/
└── README.md
```

## REST API Endpoints

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/{id}` | Update a product |
| DELETE | `/api/products/{id}` | Delete a product |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders` | Get all orders |
| POST | `/api/orders` | Create an order |

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check application status |

## Setup and Run

### Prerequisites

- Java 21
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/iniastnahsarp/stockflow-inventory-order-management.git
cd stockflow-inventory-order-management
```

### 2. Configure the database

Create a PostgreSQL database named:

```sql
CREATE DATABASE stockflow_db;
```

Configure the database connection in:

`backend/src/main/resources/application.properties`

Set your database password through the `DB_PASSWORD` environment variable.

### 3. Run the backend

```bash
cd backend
mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Project Status

Core product management, inventory tracking, and order creation features are implemented.

This project is being developed as a practical Java full-stack portfolio project.

## Author

Developed as a full-stack learning and portfolio project.
