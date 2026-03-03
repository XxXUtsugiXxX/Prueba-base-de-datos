# Prueba-base-de-datos
MegaStore Global — REST API

Backend solution for MegaStore Global's data modernization project, built by LogiTech Solutions.
Migrates a legacy flat-file (Excel/CSV) system into a normalized relational database exposed through a RESTful API.



Tech Stack

 Layer | Technology 
 Runtime | Node.js 18+ (ESM) 
 Framework | Express.js 
 Database | PostgreSQL 
 Dev Server | Nodemon 
 HTTP Client (testing) Postman 

Architecture & Design Decisions

Why this layered structure?

The project follows a **3-layer architecture** (without a separate repository layer):


Request → Route → Controller → Service (+ SQL) → PostgreSQL → Response


 Layer Responsibility 
 **Route** | Maps HTTP method + URL to a controller function |
**Controller**  Reads `req`, calls service, writes `res`. Zero business logic 
 **Service**  Validates inputs, runs SQL queries via `pool`, throws typed errors 
 **Middleware**  Catches all thrown errors and formats them into consistent JSON 

This separation makes the codebase easy to read, test, and extend — each file has one clear job.

Database Design — Normalization (SQL)

Local Setup

Prerequisites
- Node.js 18 or higher
- Access to a PostgreSQL instance
- npm

1. Clone the repository
bash
git clone <repo-url>
cd megastore


2. Install dependencies
bash
npm install
npm init -y npm install express pg dotenv mongodb cors npm install multer csv-parse npm install --save-dev nodemon

3. Configure environment variables
bash
cp .env.example .env


Edit `.env` with your database credentials:
`env
APP_PORT=3000
DB_HOST=your_host
DB_PORT=5432
DB_NAME=your_database
DB_USER=your_user
DB_PWD=your_password
`

4. Start the development server
bash
npm run dev


You should see:

 Server running at http://localhost:3000




API Reference

Base URL

http://localhost:3000/api




Products — CRUD

Create a product

POST /api/productos

