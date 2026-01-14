# Event Booking System – Backend

A backend API for an Event Booking System built using Node.js, Express, and MongoDB.  
It supports user authentication, role-based access, event management, and secure booking.

---

## Features

### Authentication & Authorization

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based access (Admin / User)

### Event Management

- Admin can create, update, and delete events
- Public event listing
- Date range filtering
- Pagination support
- Real-time seat availability tracking

### Booking

- Authenticated users can book events
- Atomic seat updates (prevents overbooking)

### Security

- Rate limiting on login & booking APIs
- Protected routes using JWT

### Documentation

- Swagger / OpenAPI documentation

---

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (Authentication)
- bcrypt (Password hashing)
- Swagger (API documentation)

---

## Project Structure

src/
├── config/
├── controllers/
├── docs/
├── middleware/
├── models/
├── routes/
├── app.js
└── server.js

---

## Environment Variables

Create a `.env` file in the root directory:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/event_booking
JWT_SECRET=your_secret_key

---

## Installation & Setup

1. Clone the repository

git clone <repo-url>
cd event-booking-system

2. Install dependencies

npm install

3. Start the server

npm run dev

4. API will run on
   http://localhost:5000

---

## API Documentation (Swagger)

Access Swagger UI at:

http://localhost:5000/api-docs

---

## API Overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Events

- `GET /api/events`
- `POST /api/events` (Admin)
- `PUT /api/events/:id` (Admin)
- `DELETE /api/events/:id` (Admin)

### Booking

- `POST /api/bookings/:eventId` (Authenticated User)

---

## Notes

- Admin role is required to manage events
- Seat availability is handled atomically to prevent overbooking
- Rate limiting is applied to sensitive routes

---

## Author

Govardhan Prajapati💖
