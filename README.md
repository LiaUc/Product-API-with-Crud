# Product CRUD API

This is a simple RESTful API built with **Node.js** and **Express.js** for managing a product catalog.

## Features
* **Create** a new product with Name, Price, and Size.
* **Read** all products or a specific product by ID.
* **Update** product details.
* **Delete** products from the list.
* Uses **In-Memory storage** (data resets on server restart).

## How to Run
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Start the server using `npm run dev`.
4. The server will be running at `http://localhost:3000`.

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/products` | Add a new product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get a single product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |
