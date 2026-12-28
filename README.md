
# Zerodha Clone

A stock trading platform clone built using the MERN Stack.

This project is inspired by Zerodha and developed as a learning project to understand full-stack web development.

It includes user authentication, a trading dashboard, stock holdings, positions, and buy/sell functionality.

**Live Demo:** https://zerodha-frontend-ualm.onrender.com

## Project Overview

This project is a stock trading platform clone developed using the MERN stack.

Users can create an account, log in securely, and access a trading dashboard. The dashboard allows users to view their stock holdings, positions, and order history. Users can also perform buy and sell operations.

The project helped me understand frontend and backend integration, REST APIs, database operations, and JWT-based authentication.




## Features

- User Registration and Login
- JWT-based Authentication
- Stock Trading Dashboard
- View Stock Holdings and Positions
- Buy and Sell Stocks
- View Order History
- MongoDB Database Integration
- Responsive User Interface


## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JSON Web Token (JWT)
- bcryptjs

### Deployment
- Render

### Tools
- Git
- GitHub
- VS Code


## Project Structure


Zerodha/
│
├── backend/
│   ├── middleware/
│   ├── model/
│   ├── package.json
│   └── index.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── dashboard/
│   ├── public/
│   ├── src/
│   └── package.json
│
└── README.md


## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Akshara2407/Zerodha.git
```

### 2. Navigate to the project folder

```bash
cd Zerodha
```

### 3. Install dependencies

Install dependencies separately in all three folders.

**Backend**
```bash
cd backend
npm install
```

**Frontend**
```bash
cd ../frontend
npm install
```

**Dashboard**
```bash
cd ../dashboard
npm install
```

### 4. Configure environment variables

Create `.env` files in the backend, frontend and dashboard folders.

Configure the required environment variables:

- Backend: `MONGO_URL`, `JWT_SECRET`, `CLIENT_URLS`
- Frontend: `REACT_APP_API_URL`, `REACT_APP_DASHBOARD_URL`
- Dashboard: `REACT_APP_API_URL`

Use your own MongoDB connection string and JWT secret.
Do not share or commit secret values.

### 5. Run the application

Open three separate terminals.

**Terminal 1 – Backend**
```bash
cd backend
npm start
```

**Terminal 2 – Frontend**
```bash
cd frontend
npm start
```

**Terminal 3 – Dashboard**
```bash
cd dashboard
npm start
```


## Live Demo

The project is deployed on Render.

**Live Website:** https://zerodha-frontend-ualm.onrender.com



## Screenshots

### Landing Page
![Landing Page](screenshots/landing.png)

### Login Page
![Login Page](screenshots/login.png)

### Signup Page
![Signup Page](screenshots/signup.png)

### Trading Dashboard
![Holdings](screenshots/holdings.png)

### Orders Page
![Orders](screenshots/orders.png)
