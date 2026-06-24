# Quick Start Guide - Plant Nursery Management System

## 🚀 Quick Setup (5 minutes)

### Step 1: Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas cloud service
# Update MONGODB_URI in backend/.env
```

### Step 2: Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```
✅ Backend running on http://localhost:5000

### Step 3: Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend running on http://localhost:5173

## 🔓 Test Accounts

### Super Admin Access
- **Email**: superadmin@example.com
- **Password**: password123
- **Access**: Super Admin Dashboard, All Users Management

### Admin Access
- **Email**: admin@example.com
- **Password**: password123
- **Access**: Admin Dashboard, Manage Plants, View Orders

### Customer Access
- **Email**: customer@example.com
- **Password**: password123
- **Access**: Browse Plants, Cart, Orders

## 📍 Navigation Guide

### Customer Flow
1. Home (http://localhost:5173)
2. Browse Plants (http://localhost:5173/plants)
3. View Plant Details (http://localhost:5173/plant/:id)
4. Shopping Cart (http://localhost:5173/cart)
5. Place Order
6. View Orders (http://localhost:5173/orders)

### Admin Flow
1. Admin Dashboard (http://localhost:5173/admin-dashboard)
2. Manage Plants (http://localhost:5173/admin/plants)
3. View Orders

### Super Admin Flow
1. Super Admin Dashboard (http://localhost:5173/super-admin-dashboard)
2. User Management
3. System Reports

## 🔧 Configuration

### Database
- Default: `mongodb://localhost:27017/plant_nursery`
- Update in `backend/.env` for different configuration

### JWT Secret
- Update `JWT_SECRET` in `backend/.env` for production

### CORS
- Frontend URL: `http://localhost:5173` (development)
- Update `FRONTEND_URL` in `backend/.env`

## 📦 Available Scripts

### Backend
```bash
npm run dev      # Start development server
npm run start    # Start production server
npm run seed     # Seed database with sample data
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend starts without errors
- [ ] Frontend loads without errors
- [ ] Can login with test accounts
- [ ] Can browse plants
- [ ] Can add items to cart
- [ ] Can place orders (as customer)
- [ ] Can manage plants (as admin)

## 🆘 Troubleshooting

### MongoDB Connection Error
```
Check if MongoDB is running:
- Mac/Linux: brew services list
- Windows: Services app
- Cloud: Check MongoDB Atlas connection string
```

### Port Already in Use
```
# Backend (Port 5000)
kill -9 $(lsof -t -i :5000)

# Frontend (Port 5173)
kill -9 $(lsof -t -i :5173)
```

### CORS Error
```
Check backend .env:
- FRONTEND_URL=http://localhost:5173
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📚 API Testing

Use tools like Postman or Insomnia to test API endpoints:

1. Register a user: `POST /api/auth/register`
2. Login: `POST /api/auth/login`
3. Get plants: `GET /api/plants`
4. Create order: `POST /api/orders`

## 🎯 Next Steps

1. ✅ Customize branding and colors
2. ✅ Add more plants to database
3. ✅ Configure email notifications
4. ✅ Set up payment gateway
5. ✅ Deploy to production

## 📞 Support

For issues or questions, check the main README.md or contact support@plantnursery.com

---

**You're all set! Happy coding! 🌱**
