# 🚀 BuddyScript

> A modern, full-stack social media application built with **Next.js**, **TypeScript**, and **Node.js**.

![BuddyScript Banner](https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop)

## 🛠️ Tech Stack

### **Frontend**
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI, Lucide React
- **State Management:** React Context API
- **Form Handling:** React Hook Form + Zod

### **Backend**
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Bcrypt for password hashing

---

## 📦 Installation & Setup

Follow these steps to get the project running locally.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/jubayer17/BuddyScript.git
cd BuddyScript
```

---

### 2️⃣ Backend Setup (Server)

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

**Environment Variables:**

Create a `.env` file in the `server` directory and add the following:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
```

**Start the Server:**

```bash
# Run in development mode (with hot reload)
npm run dev

# Build and run in production
npm run build
npm start
```

*The server will run on `http://localhost:5000`*

---

### 3️⃣ Frontend Setup (Client)

Open a new terminal, navigate to the client directory, and install dependencies:

```bash
cd client
npm install
```

**Start the Client:**

```bash
npm run dev
```

*The client will run on `http://localhost:3000`*

---

## ✨ Features

- **🔐 Authentication:** Secure Sign Up & Login with JWT.
- **🛡️ Protected Routes:** Pages accessible only to authenticated users.
- **📱 Responsive Design:** Fully optimized for mobile and desktop.
- **📝 Post Feed:** View posts with user avatars, timestamps, and content.
- **❤️ Interactions:** Like, comment, and share functionality (UI).
- **👤 User Profile:** Dynamic user initials and dropdown menu.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
