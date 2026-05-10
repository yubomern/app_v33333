# Petfood Lido - Backend & Frontend Setup

## 🚀 Quick Start

### Backend Setup

1. **Install dependencies:**
   ```bash
   cd Backend_Fev_2026
   npm install
   ```

2. **Configure MongoDB:**
   - Copy `.env.example` to `.env`
   - **Option A: Local MongoDB**
     - Install MongoDB Community Edition: https://www.mongodb.com/try/download/community
     - Start MongoDB service: `mongod`
     - Use the default URI: `mongodb://localhost:27017/petfood_lido`
   
   - **Option B: MongoDB Atlas (Cloud - Recommended)**
     - Create free account: https://www.mongodb.com/cloud/atlas
     - Create a cluster and database user
     - Get connection string (looks like):
       ```
       mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/petfood_lido?retryWrites=true&w=majority
       ```
     - Update `.env`: `MONGODB_URI=<your_connection_string>`

3. **Start backend:**
   ```bash
   npm run dev
   ```
   Server runs on: `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend-lido
   npm install
   ```

2. **Start frontend:**
   ```bash
   npm start
   ```
   App runs on: `http://localhost:3000`

## 🔐 Default Credentials

### Admin
- Email: `admin@lido.tn`
- Password: `admin123`

### User
- Email: `client@lido.tn`
- Password: `client123`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (protected)
- `PUT /api/auth/profile` - Update profile (protected)

### Products (Admin: create/update/delete)
- `GET /api/products` - List all products
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders (User: own orders, Admin: all orders)
- `GET /api/orders` - List orders (protected)
- `POST /api/orders` - Create order (protected)
- `PUT /api/orders/:id/pay` - Pay order (protected)

### Reviews
- `GET /api/reviews` - List all reviews
- `POST /api/reviews` - Add review (protected)

### Complaints (User: own, Admin: all)
- `GET /api/complaints` - List complaints (protected)
- `POST /api/complaints` - Create complaint (protected)

### Admin Only
- `GET /api/stats` - Dashboard statistics (admin)
- `GET /api/users` - List all users (admin)

## 📊 Features

### Admin Dashboard
- ✅ Product Management (CRUD)
- ✅ Order Management
- ✅ User Management
- ✅ Statistics & Analytics
- ✅ Reviews Management
- ✅ Complaints Management

### User Features
- ✅ Product Browsing
- ✅ Shopping Cart
- ✅ Order Placement
- ✅ Order Payment
- ✅ Product Reviews
- ✅ File Complaints
- ✅ Profile Management

## 🗄️ Database Models

### User
- prenom, nom, email, telephone, password, role (admin/user)

### Product
- name, price, icon, description, stock

### Order
- userId, items[], total, status, paid, createdAt

### Review
- userId, productId, rating (1-5), comment

### Complaint
- userId, subject, message, status (open/in-progress/closed)

## 🔧 Troubleshooting

### MongoDB Connection Issues
- Check MONGODB_URI in `.env`
- Verify MongoDB service is running (local) or cluster is accessible (Atlas)
- Check firewall/network settings
- Backend falls back to memory storage if DB unavailable

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

## 📝 Notes
- All endpoints (except register/login/products/reviews) require JWT token
- Token should be passed as: `Authorization: Bearer <token>`
- Frontend proxy configured to `http://localhost:5000`
- Data persists in MongoDB when connected, otherwise in memory

