# Nexa – Privacy‑First MERN Chat Application

Nexa is a full‑featured, real‑time chat application built using the **MERN stack**, designed with **privacy, security, transparency, and modern communication features** as the core principles. It provides a clean, responsive UI, fast messaging, and a smooth user experience comparable to commercial chat apps — but without data misuse.

---

## 🚀 Features

### 🔐 **Authentication & Security**

- Secure login/signup with **JWT**, **HTTP-only cookies**, and **OTP verification**
- Robust **password hashing** using bcrypt
- Full **session protection** and **CORS‑safe architecture**

### 💬 **Real-Time Messaging**

- One-on-one chats
- Group chats
- Live typing indicators
- Online/offline presence tracking (Socket.IO)

### 👤 **User Experience**

- Responsive UI using **Tailwind CSS v4** + **Shadcn/UI**
- Smooth animations with Framer Motion
- Clean modular frontend architecture
- Dark/light mode support (optional)

---

## 📁 Project Structure

### **Frontend (Vite + React + JSX)**

```
frontend/
 ├─ src/
 │   ├─ components/
 │   │   ├─ chat/
 │   │   │   ├─ ChatHeader.jsx
 │   │   │   ├─ ChatList.jsx
 │   │   │   ├─ ChatBody.jsx
 │   │   │   ├─ ChatFooter.jsx
 │   │   ├─ ui/
 │   ├─ hooks/
 │   ├─ context/
 │   ├─ routes/
 │   ├─ pages/
 │   ├─ utils/
 │   ├─ App.jsx
 │   └─ main.jsx
 ├─ public/
 └─ package.json
```

### **Backend (Node.js + Express + MongoDB)**

```
backend/
 ├─ src/
 │   ├─ config/
 │   ├─ controllers/
 │   ├─ middleware/
 │   ├─ models/
 │   ├─ routes/
 │   ├─ services/
 │   ├─ utils/
 │   └─ index.js
 ├─ .env
 └─ package.json
```

---

## 🔧 Tech Stack

### **Frontend**

- React + JSX
- Vite
- Tailwind CSS v4
- Shadcn/UI
- Zustand (optional)
- Axios

### **Backend**

- Node.js, Express
- MongoDB, Mongoose
- Cloudinary
- Socket.IO
- JWT
- Nodemailer (for OTP/email)

---

## ⚙️ Installation & Setup

### **1️⃣ Clone the Repository**

```
 git clone https://github.com/yourusername/nexa.git
```

### **2️⃣ Install Frontend Dependencies**

```
 cd frontend
 npm install
 npm run dev
```

### **3️⃣ Install Backend Dependencies**

```
 cd backend
 npm install
 npm start
```

### **4️⃣ Configure Environment Variables**

Create `.env` in backend:

```
PORT=5000
MONGO_URI=your_mongo_url
JWT_SECRET=your_secret
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret

```

---

## 🧪 Testing

- REST APIs tested using Postman
- Socket events tested using frontend + Postman socket client

---

## 🗂️ Database Schema Overview

- **User**: profile, status, contacts
- **Chat**: group/one-to-one metadata
- **Message**: sender, type, file URL

---

## 👨‍💻 Contributors

- **Nandini** – Frontend, UI/UX, client integration
- **Rahul Thapa** – Backend, authentication, real-time systems

---

## 📄 License

This project is licensed under the MIT License.

---
