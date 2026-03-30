
---
# 🏥 Medical Inventory API (CRUD)

This is a robust REST API designed for managing medical supplies and hospital supplies. Built with **Node.js**, **Express** and **TypeScript**, following a **layered architecture** to ensure scalability and maintainability.

## 🚀 Technologies Used
* **Backend:** Node.js & Express.
* **Language:** TypeScript (ES Modules).
* **Database:** PostgreSQL.
* **Testing:** Postman.
* **Architecture:** N-Tier (Routes -> Controllers -> Services).

---

## 🛠️ Environment Setup

### 1. Prerequisites
* Node.js (v18 or higher).
* PostgreSQL running locally.
* pgAdmin 4 (for data visualization).

### 2. Installation
Clone the project and install dependencies:
```bash
npm install
```

### 3. Environment Variables (`.env`)
Create a `.env` file in the root with the following structure:
```env
PORT=3000
DB_USER=your_user
DB_HOST=localhost
DB_NAME=inventory_db
DB_PASSWORD=your_password
DB_PORT=5432
```

### 4. Database
Run this script in your **Query Tool** of pgAdmin:
```sql
CREATE TABLE medical_supplies (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    quantity INTEGER DEFAULT 0,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🏗️ Project Architecture
The code is organized following separation of responsibilities:
* **Routes:** Define entry points (endpoints).
* **Controllers:** Manages HTTP communication (req/res).
* **Services:** Contains business logic and database queries.
* **Interfaces:** Define TypeScript data contracts.

---

## 📑 Endpoint Documentation

Base URL: `http://localhost:3000/api/inventory`

| Method | Endpoint | Description | Body (JSON) |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Gets all supplies. | N/A |
| **POST** | `/` | Registers a new supply. | `{name, category, quantity, price}` |
| **PATCH** | `/:id/stock` | Updates stock quantity. | `{"quantity": number}` |
| **DELETE** | `/:id` | Deletes a medical record. | N/A |

---

## 🧪 Testing Guide with Postman

Follow this flow to validate that your API works correctly from start to finish:

### 1. Supply Registration (POST)
* **URL:** `http://localhost:3000/api/inventory`
* **Body (raw JSON):**
    ```json
    {
      "name": "Littmann Stethoscope",
      "category": "Diagnosis",
      "quantity": 15,
      "price": 85.50
    }
    ```
* **Expected result:** Code `201 Created` and the object with its generated `id`.

### 2. List Verification (GET)
* **URL:** `http://localhost:3000/api/inventory`
* **Expected result:** A JSON array containing the stethoscope you just created.

### 3. Stock Update (PATCH)
* **URL:** `http://localhost:3000/api/inventory/1/stock` (Change 1 to the actual ID).
* **Body (raw JSON):**
    ```json
    { "quantity": 20 }
    ```
* **Expected result:** Code `200 OK` and the updated `quantity` field.

### 4. Error Handling (Robustness Test)
* Try to do a `PATCH` to a non-existent ID (e.g. `/999/stock`).
* **Expected result:** Code `404 Not Found` with a message: *"Supply not found in the database"*.

---

## 🛡️ Middleware Layer: Data Validation
Middleware is a function that executes **in the middle** of the request-response cycle. In this project, its main function is to act as a "quality filter".

### Why do we use Middlewares here?
* **Centralization:** We don't repeat validation logic in each controller.
* **Security:** We protect the database against incorrect data types (e.g. negative quantities or text in price fields).
* **Clean Code:** The controller stays focused only on giving responses, not validating formats.

---

## 📑 Endpoints and Data Contracts

### 1. Get Inventory
* **Method:** `GET`
* **URL:** `/api/inventory`
* **Flow:** `Request` -> `Controller` -> `Service` -> `Database`.

### 2. Create Medical Supply (With Middleware)
* **Method:** `POST`
* **URL:** `/api/inventory`
* **Validation:** Passes through the `validateSchema(createItemSchema)` middleware.
* **Required Body (JSON):**
```json
{
  "name": "External Defibrillator",
  "category": "Surgery",
  "quantity": 5,
  "price": 1200.50
}
```

### 3. Update Stock
* **Method:** `PATCH`
* **URL:** `/api/inventory/:id/stock`
* **Validation:** Only allows updating the `quantity` field (must be a positive integer).

---

## 🧪 Flow Tests (Postman)

### Scenario A: Success (Happy Path)
1. Send a `POST` with correct data.
2. **Response:** `201 Created`. The middleware allowed passage because the Joi schema was valid.

### Scenario B: Middleware Block (Validation Error)
1. Send a `POST` with `"price": -10`.
2. **Response:** `400 Bad Request`.
3. **Detail:** The middleware detects that the price is negative and stops the request **before** it touches the controller or database.

---

## 🛠️ Development Commands
* **Run in development:** `npm run dev`
* **Compile to JS:** `npx tsc`
* **Required variables:** Make sure you have the `.env` file configured with your PostgreSQL credentials.

---

