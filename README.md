# ⭐ Store Rating Platform

A full-stack Store Rating Platform built using **React.js**, **Node.js**, **Express.js**, **PostgreSQL**, **Prisma ORM**, **JWT Authentication**, and **Tailwind CSS**.

## 🚀 Features

### 👨‍💼 Admin

* Create Users, Admins, and Store Owners
* Create Stores
* View Dashboard Statistics
* View All Users
* View All Stores
* Search & Filter Users
* View User Details
* View Store Owner Ratings
* Sort Tables
* Change Password

### 👤 User

* Register & Login
* Search Stores by Name & Address
* Submit Ratings (1-5)
* Update Ratings
* View Overall Ratings
* View Personal Ratings
* Change Password

### 🏪 Store Owner

* Login
* View Average Store Rating
* View Users Who Rated Store
* Sort Rating Records
* Change Password

---

## 🛠 Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* Vite

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* PostgreSQL
* Prisma ORM

---

## 📂 Project Structure

```bash
store-rating-app/
│
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── config/
│   │
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── routes/
│   │   └── api/
│   │
│   └── vite.config.js
│
└── README.md
```
## 📸 Screenshots

### Login Page

![Login Page](./images/login-page.png)

### Register Page

![Register Page](./images/register-page.png)

### Admin Dashboard

![Admin Dashboard](./images/admin-dashboard.png)

### User Dashboard

![User Dashboard](./images/user-dashboard.png)

### Store Owner Dashboard

![Store Owner Dashboard](./images/owner-dashboard.png)

### User Details

![User Details](./images/user-details-page.png)

![User Details](./images/user-details-page2.png)

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/imtushrpwar/store-rating-app.git

cd store-rating-app
```

### Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/store_rating_db"

JWT_SECRET=your_secret_key

PORT=5000
```

Run Prisma Migration

```bash
npx prisma migrate dev

npx prisma generate
```

Start Backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔑 Environment Variables

```env
DATABASE_URL=

JWT_SECRET=

PORT=
```

---

## 📌 API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Admin

```http
GET    /api/admin/dashboard
GET    /api/admin/users
GET    /api/admin/users/:id
GET    /api/admin/stores

POST   /api/admin/users
POST   /api/admin/stores
```

### Stores

```http
GET    /api/stores
GET    /api/stores/search
```

### Ratings

```http
POST   /api/ratings
PUT    /api/ratings
```

### Store Owner

```http
GET    /api/owner/dashboard
```

---

## ✅ Validation Rules

### Name

* Minimum 10 characters
* Maximum 50 characters

### Email

* Valid email format

### Password

* 8–16 characters
* At least one uppercase letter
* At least one special character

### Address

* Maximum 400 characters

### Rating

* Between 1 and 5

---

## 🔒 Security Features

* JWT Authentication
* Role-Based Authorization
* Protected Routes
* Password Hashing with bcryptjs
* One Rating Per User Per Store

---

## 📸 Screenshots

Add screenshots of:

* Admin Dashboard
* User Dashboard
* Store Owner Dashboard
* Login Page

---

## 👨‍💻 Author

**Tushar Pawar**

B.E. Information Technology

React.js | Node.js | Express.js | PostgreSQL | Prisma ORM
