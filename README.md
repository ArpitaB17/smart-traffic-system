# Smart Traffic Violation & E-Challan Management System

A web-based application designed to manage traffic violations and simplify the electronic challan management process. The system helps administrators, traffic police, and vehicle owners manage vehicle information, record traffic violations, and track challan details.

## Features

- User authentication and role-based access.
- Vehicle registration and management.
- Traffic violation recording.
- Electronic challan generation and management.
- Dashboard for monitoring traffic violation records.
- Search and filter functionality.

## Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

## Project Structure

```text
smart-traffic-system/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ArpitaB17/smart-traffic-system.git
cd smart-traffic-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder and configure your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## Running the Application

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Security

- Keep environment variables and credentials private.
- Never commit `.env` files to GitHub.
- Use your own MongoDB connection string and secret keys.

## Future Enhancements

- Online challan payment integration.
- SMS and email notifications.
- Advanced traffic violation analytics.
- Integration with automated vehicle number plate recognition.

## Author

**Arpita Belsare**

GitHub: [ArpitaB17](https://github.com/ArpitaB17)