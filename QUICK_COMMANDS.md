# 🚀 Quick Commands - MERN E-Commerce

## ⚡ Start the Application (3 Commands)

### 1️⃣ Seed Database (First Time Only)
```bash
cd backend
npm run seed
```
✅ Creates 18 sample products
✅ Creates admin user (admin@example.com / admin123)

### 2️⃣ Start Backend Server
```bash
cd backend
npm run dev
```
✅ Runs on http://localhost:5000
✅ Auto-reloads on file changes

### 3️⃣ Start Frontend Server
```bash
cd frontend
npm start
```
✅ Runs on http://localhost:3000
✅ Opens browser automatically

---

## 🧪 Test the Application

### Login Credentials
**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

### Test Features
1. ✅ Browse products at http://localhost:3000/products
2. ✅ Use filters (Category, Brand, Price, Rating, Stock)
3. ✅ Try search functionality
4. ✅ Test sorting options
5. ✅ Navigate pagination
6. ✅ Login as admin
7. ✅ Access Admin Dashboard at http://localhost:3000/admin
8. ✅ Create/Edit/Delete products

---

## 📦 Installation (First Time)

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

---

## 🔧 Environment Variables

**File:** `backend/.env`

```env
PORT=5000
MONGO_URI=mongodb+srv://yogeshlovewanshi584_db_user:BGmbqus6LFyb1hVh@cluster0.56xjf7b.mongodb.net/ecommerce?appName=Cluster0
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

✅ Already configured and ready to use!

---

## 📡 API Endpoints

### Authentication
```
POST http://localhost:5000/api/auth/register
POST http://localhost:5000/api/auth/login
```

### Products
```
GET    http://localhost:5000/api/products
GET    http://localhost:5000/api/products/:id
GET    http://localhost:5000/api/products/filters
POST   http://localhost:5000/api/products (Admin)
PUT    http://localhost:5000/api/products/:id (Admin)
DELETE http://localhost:5000/api/products/:id (Admin)
```

### Example: Get Products with Filters
```
GET http://localhost:5000/api/products?search=iphone&category=Electronics&brand=Apple&minPrice=500&maxPrice=2000&rating=4&inStock=true&sort=priceLowHigh&page=1&limit=12
```

---

## 🧪 Postman Testing

1. Import: `MERN_Ecommerce_API.postman_collection.json`
2. Test all endpoints with pre-configured requests
3. Includes authentication examples

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
# Update MONGO_URI in backend/.env if needed
```

### Port Already in Use
```bash
# Change PORT in backend/.env to 5001
```

### Module Not Found
```bash
cd backend
npm install

cd ../frontend
npm install
```

---

## 📁 Project Structure

```
mern-project/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/              # Business logic
│   │   ├── authController.js     # Register, Login
│   │   └── productController.js  # CRUD, Filters
│   ├── middleware/auth.js        # JWT verification
│   ├── models/                   # Mongoose schemas
│   │   ├── User.js               # User model
│   │   └── Product.js            # Product model
│   ├── routes/                   # API routes
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── .env                      # Environment variables
│   ├── seed.js                   # Database seeder
│   └── server.js                 # Express app
└── frontend/
    └── src/
        ├── components/           # UI components
        │   ├── Login.js
        │   ├── Register.js
        │   └── Navbar.js
        ├── features/             # Redux slices
        │   ├── authSlice.js
        │   └── productSlice.js
        ├── pages/                # Page components
        │   ├── ProductList.js
        │   └── AdminDashboard.js
        ├── store/store.js        # Redux store
        └── App.js                # Main app
```

---

## ✅ Features Implemented

### Authentication
- ✅ User Registration (admin/user roles)
- ✅ User Login with JWT
- ✅ Role-based access control
- ✅ Protected admin routes

### Product Management (Admin)
- ✅ Create products
- ✅ Update products
- ✅ Delete products
- ✅ View all products

### Product Listing
- ✅ Responsive grid layout
- ✅ Server-side pagination
- ✅ Real-time search
- ✅ Multi-select filters (Category, Brand)
- ✅ Price range filter (min/max)
- ✅ Rating filter (≥ selected)
- ✅ In-stock filter
- ✅ 4 sorting options

### Technical
- ✅ MongoDB indexing (text + compound)
- ✅ Proper query operators ($text, $in, $gte, $lte, $gt)
- ✅ Input validation (express-validator)
- ✅ Error handling
- ✅ Clean MVC architecture

---

## 📚 Documentation Files

- `README.md` - Complete documentation
- `QUICKSTART.md` - 5-minute setup guide
- `IMPLEMENTATION_STATUS.md` - Requirements checklist
- `DEPLOYMENT.md` - Production deployment
- `PROJECT_SUMMARY.md` - Technical overview
- `FEATURES.md` - Feature breakdown
- `VERIFICATION_CHECKLIST.md` - Testing guide
- `MERN_Ecommerce_API.postman_collection.json` - API tests

---

## 🎯 Quick Test Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Database seeded with 18 products
- [ ] Can login as admin
- [ ] Can view products
- [ ] Filters working (Category, Brand, Price, Rating, Stock)
- [ ] Search working
- [ ] Sorting working
- [ ] Pagination working
- [ ] Admin can create products
- [ ] Admin can edit products
- [ ] Admin can delete products

---

## 🚀 Deployment

### Backend (Railway/Render/Heroku)
1. Set environment variables
2. Deploy from GitHub
3. Update MONGO_URI to MongoDB Atlas

### Frontend (Vercel/Netlify)
1. Update API URL in Redux slices
2. Run `npm run build`
3. Deploy build folder

See `DEPLOYMENT.md` for detailed instructions.

---

## 📊 Sample Data

After running `npm run seed`, you'll have:
- 18 products across 3 categories
- Electronics (Apple, Samsung, Sony, Dell, Canon, etc.)
- Footwear (Nike, Adidas)
- Clothing (Levi's, The North Face)
- 1 admin user (admin@example.com / admin123)

---

## 🎉 You're Ready!

**Everything is set up and ready to run!**

Just execute these 3 commands:
```bash
# Terminal 1
cd backend && npm run seed && npm run dev

# Terminal 2
cd frontend && npm start
```

Then open http://localhost:3000 and start testing!

---

**Need Help?** Check the documentation files or the troubleshooting section above.
