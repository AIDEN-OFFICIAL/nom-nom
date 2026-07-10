<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
>>>>>>> main
# 🍽️ Nom Nom

> **Crafted with Code. Served with Love.**

Nom Nom is a modern full-stack food ordering platform inspired by applications like Swiggy and Zomato. Built with scalability, clean architecture, and modern web technologies in mind, it delivers a seamless experience for customers while providing a robust admin dashboard for managing products, users, and orders.

This project is being developed as a production-ready portfolio application, focusing on performance, maintainability, security, and best development practices.

---

## ✨ Features

### 👤 Customer

* Secure Authentication (Email & Google OAuth)
* Browse food categories
* View product details
* Search & filter products
* Responsive shopping experience
* Add to Cart *(Upcoming)*
* Wishlist *(Upcoming)*
* Checkout *(Upcoming)*
* Order History *(Upcoming)*

### 🛠️ Admin

* Secure Admin Authentication
* Dashboard Overview *(Upcoming)*
* Product Management
* Category Management
* User Management *(Upcoming)*
* Order Management *(Upcoming)*
* Analytics *(Upcoming)*

---

# 🏗️ Tech Stack

## Frontend

* Next.js 15 (App Router)
* React 19
* TypeScript
* Tailwind CSS
* shadcn/ui

## Backend

* Next.js Route Handlers
* Prisma ORM
* Neon PostgreSQL
* NextAuth v5

## Authentication

* Credentials Authentication
* Google OAuth
* JWT Sessions

## Testing

* Vitest
* React Testing Library

## Developer Tools

* ESLint
* Prettier
* Git & GitHub

---

# 📁 Project Structure

```
src
│
├── app/
│   ├── (auth)
│   ├── (customer)
│   ├── admin
│   └── api
│
├── components/
│   ├── ui
│   ├── layout
│   └── shared
│
├── lib/
│   ├── auth
│   ├── prisma
│   └── utils
│
├── hooks/
│
├── types/
│
└── tests/
```

---

# 🚀 Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/nom-nom.git

cd nom-nom
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Configure Environment Variables

Create a `.env` file in the root directory.

Example:

```env
DATABASE_URL=

AUTH_SECRET=

AUTH_GOOGLE_ID=

AUTH_GOOGLE_SECRET=
```

---

## 4. Run Prisma

Generate the Prisma Client

```bash
npx prisma generate
```

Push the schema to your database

```bash
npx prisma db push
```

---

## 5. Start the Development Server

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

# 🧪 Running Tests

Run all unit tests

```bash
npm test
```

Run Vitest in watch mode

```bash
npm run test:watch
```

Generate coverage

```bash
npm run test:coverage
```

---

# 📌 Development Principles

This project follows modern software engineering practices:

* Clean Component Architecture
* Reusable UI Components
* Separation of Business Logic
* Type Safety with TypeScript
* Responsive First Design
* Authentication Best Practices
* Unit Testing
* Production Ready Folder Structure

---

# 🚧 Roadmap

* Authentication ✅
* Landing Page
* Product Listing
* Product Details
* Search & Filters
* Shopping Cart
* Wishlist
* Checkout
* Payment Integration
* Orders
* User Profile
* Admin Dashboard
* Analytics
* Email Notifications
* Deployment

---

# 🤝 Contributing

Contributions, ideas, and suggestions are always welcome.

If you'd like to contribute:

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Open a Pull Request

---

# 📜 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Aiden**

BCA Graduate • MERN & Next.js Developer • Passionate about building scalable web applications

If you like this project, consider giving it a ⭐ on GitHub!
>>>>>>> 561c6732c736294c77dd3b8e184a020ee08e49fb
