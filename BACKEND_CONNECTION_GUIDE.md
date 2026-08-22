# Frontend Backend Connection Guide

This guide explains how to connect the VELORA frontend to the backend API.

## Step 1: Start the Backend

1. Navigate to the backend directory:
```bash
cd velora-skincare-backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/velora-skincare
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

4. Seed the database:
```bash
npm run seed
```

5. Start the backend server:
```bash
npm run dev
```

The backend will be running at `http://localhost:5000`

## Step 2: Configure Frontend

1. Navigate to the frontend directory:
```bash
cd velora-skincare-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Edit `.env` to point to your backend:
```env
VITE_API_URL=http://localhost:5000/api
```

**Important:** 
- If your backend is running on a different port or URL, update `VITE_API_URL` accordingly
- For production, use your deployed backend URL (e.g., `https://your-backend-api.com/api`)

## Step 3: Start Frontend

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Step 4: Test the Connection

1. Open `http://localhost:5173` in your browser
2. Navigate to the Shop page - products should load from the backend
3. Try registering a new account
4. Login with the seeded admin account:
   - Email: `admin@velora.com`
   - Password: `admin123`
5. Add products to cart
6. Complete the checkout process

## Troubleshooting

### Frontend can't connect to backend

**Check:**
- Backend is running on the correct port (default: 5000)
- `VITE_API_URL` in frontend `.env` matches backend URL
- No CORS errors in browser console
- Backend CORS is configured to allow frontend origin

**Solution:**
- Verify backend is running: `curl http://localhost:5000/api/products`
- Check browser console for CORS errors
- Ensure backend `.env` has correct `CLIENT_URL`

### Products not loading

**Check:**
- Database has been seeded with products
- Backend API is responding
- Frontend is making correct API calls

**Solution:**
- Re-run seed script: `npm run seed` (in backend directory)
- Check browser Network tab for failed requests
- Verify API endpoint URLs in `src/services/`

### Authentication not working

**Check:**
- JWT secret is set in backend `.env`
- Tokens are being stored in localStorage
- API requests include Authorization header

**Solution:**
- Check browser localStorage for token
- Verify token in Network tab request headers
- Ensure backend auth middleware is working

### CORS errors

**Symptom:** Browser console shows CORS-related errors

**Solution:**
- Update backend `.env` `CLIENT_URL` to match frontend URL
- Restart backend server after changing `.env`
- Check backend CORS configuration in `src/server.ts`

## Production Deployment

### Backend Deployment (Render/Railway)

1. Deploy backend to Render or Railway
2. Get the deployed backend URL (e.g., `https://velora-api.onrender.com`)
3. Update frontend `.env`:
```env
VITE_API_URL=https://velora-api.onrender.com/api
```
4. Deploy frontend to Vercel/Netlify
5. Update backend `.env` `CLIENT_URL` to deployed frontend URL

### MongoDB Atlas

For production, use MongoDB Atlas instead of local MongoDB:

1. Create MongoDB Atlas cluster
2. Get connection string
3. Update backend `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/velora-skincare?retryWrites=true&w=majority
```

## Environment Variables Reference

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/velora-skincare
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## Testing API Connection

Use curl or Postman to test backend endpoints:

```bash
# Test products endpoint
curl http://localhost:5000/api/products

# Test categories endpoint
curl http://localhost:5000/api/categories

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@velora.com","password":"admin123"}'
```

## Next Steps

Once connected:
1. Test all user flows (browse, cart, checkout, auth)
2. Verify admin functionality
3. Test responsive design on different devices
4. Deploy both frontend and backend to production
