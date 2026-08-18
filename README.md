# TNP Job Portal

A full-stack Job Portal application built with React, Node.js, Express, and PostgreSQL (via Prisma).

## Tech Stack

### Client
- React 19
- Vite
- Redux Toolkit (State Management)
- React Router DOM (Routing)
- Axios (HTTP Client)
- Lucide React (Icons)

### Server
- Node.js & Express
- Prisma ORM (with PostgreSQL)
- JSON Web Token (JWT) & bcryptjs (Authentication)
- Multer (File Uploads)

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [PostgreSQL](https://www.postgresql.org/) (running locally or via a cloud provider)

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/basil-hue/Tnp_Job_Portal.git
cd TNP
```

### 2. Server Setup

Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

#### Environment Variables
Create a `.env` file in the `server` directory and configure your environment variables. You will need a database connection string:

```env
# server/.env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/tnp_db?schema=public"
JWT_SECRET="your_super_secret_jwt_key"
```

#### Database Setup
Run Prisma migrations to set up the database schema and optionally seed the database:

```bash
npx prisma generate
npx prisma db push
# If you have seed data:
npm run seed
```

#### Start the Server
Start the development server:

```bash
npm run dev
```
The server will start on `http://localhost:5000` (or your configured port).

### 3. Client Setup

Open a new terminal window, navigate to the `client` directory, and install dependencies:

```bash
cd client
npm install
```

#### Environment Variables
Create a `.env` (or `.env.local`) file in the `client` directory to configure the backend API URL:

```env
# client/.env
VITE_API_URL=http://localhost:5000/api
```

#### Start the Client
Start the Vite development server:

```bash
npm run dev
```
The client will start on `http://localhost:5173`.

## Folder Structure

```
TNP/
├── client/          # Frontend React application
└── server/          # Backend Node.js/Express application
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.
