# ProductStore.CRUD

A full-stack CRUD (Create, Read, Update, Delete) application for managing product inventory, built with React on the frontend and ASP.NET Core Web API on the backend.

## Tech Stack

**Backend**
- ASP.NET Core Web API (.NET 10)
- Entity Framework Core (Code-First)
- SQL Server
- Swagger / OpenAPI for API documentation and testing

**Frontend**
- React (Vite)
- Axios for HTTP requests
- CSS (custom styling, no framework)

## Features

- Add new products with name, price, quantity, and category
- View all products in a clean, tabular UI
- Edit existing product details
- Delete products with confirmation
- RESTful API design with proper HTTP methods (GET, POST, PUT, DELETE)
- CORS configured for frontend-backend communication

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/product` | Get all products |
| GET | `/api/product/{id}` | Get a single product by ID |
| POST | `/api/product` | Create a new product |
| PUT | `/api/product/{id}` | Update an existing product |
| DELETE | `/api/product/{id}` | Delete a product |

## Project Structure

## Getting Started

### Prerequisites
- .NET SDK
- Node.js
- SQL Server (Express or higher)

### Backend Setup
```bash
cd Backend/CrudApi
dotnet restore
dotnet ef database update
dotnet run
```

### Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```

The backend runs on `http://localhost:5211` and the frontend on `http://localhost:5173`.

## Author

**Khuda Bux**
- GitHub: [@devkhudabux](https://github.com/devkhudabux)
- LinkedIn: [Khuda Bux](https://linkedin.com/in/khuda-bux-745141280)