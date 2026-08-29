# 🏥 Health Sathi – Doctor Appointment & Patient Management System

Health Sathi is a full-stack healthcare appointment management web application that allows patients to book appointments with doctors, view their appointments, and communicate with their assigned doctors through real-time messaging.

The system also provides separate dashboards for patients, doctors, and administrators.

---

## 🚀 Features

### 👤 Patient

- User registration and login
- JWT-based authentication
- View available doctors
- Select a doctor and appointment date
- View available time slots
- Book appointments
- View personal appointments
- Cancel appointments
- View appointment status
- Chat with the assigned doctor in real time

### 👨‍⚕️ Doctor

- Doctor login
- Dedicated doctor dashboard
- View assigned appointments
- View patient details
- View appointment date and time
- View appointment status
- Chat with patients
- Mark appointments as completed

### 🛡️ Admin

- Dedicated admin dashboard
- View all registered users
- View doctors and patients
- View all appointments
- View appointment details and status

### 💬 Real-Time Messaging

- Patient ↔ Doctor messaging
- Chat is associated with a specific appointment
- Real-time communication using Socket.IO
- Messages are stored in MongoDB
- Chat history can be retrieved through the backend API

---

## 🏗️ Tech Stack

### Frontend

- React.js
- React Router
- Axios
- Socket.IO Client
- HTML / CSS / JavaScript

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Socket.IO
- CORS

---

                    ┌──────────────┐
                    │     Login    │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
              ▼            ▼            ▼
         👤 Patient    👨‍⚕️ Doctor    🛡️ Admin
              │            │            │
              ▼            ▼            ▼
        Patient        Doctor        Admin
        Dashboard      Dashboard     Dashboard
              │            │
              ▼            ▼
       Book Appointment   View
              │          Appointments
              ▼            │
       Appointment         │
       Created             │
              │            │
              └──────┬─────┘
                     ▼
                💬 Chat
             Patient ↔ Doctor
