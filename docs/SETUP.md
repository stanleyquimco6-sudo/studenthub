# Installation & Setup Guide

Complete step-by-step guide to set up StudentHub for development or deployment.

---

## 📋 Prerequisites

### Required Software
- **Node.js:** v18+ ([Download](https://nodejs.org/))
- **npm:** v9+ (comes with Node.js)
- **Git:** Latest version ([Download](https://git-scm.com/))
- **Expo CLI:** Latest (`npm install -g expo-cli`)

### For Backend
- **Laravel 10+** (PHP 8+, MySQL 5.7+)
- **Composer:** Dependency manager for Laravel
- **Backend URL:** http://192.168.0.170:8000/api (or your server)

### For Testing
- **Android Emulator** OR iOS Simulator OR **Expo Go** app on physical device

---

## 🚀 Frontend Setup (React Native)

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-org/studenthub.git
cd studenthub
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- React Native & Expo
- Axios for HTTP requests
- React Router for navigation
- TypeScript for type safety
- ESLint for code quality

### Step 3: Configure Backend URL
Edit `utils/api.ts` and set your backend base URL:

```typescript
// For local testing (same machine)
export const API_BASE_URL = 'http://127.0.0.1:8000/api';

// For emulator (Android on Windows)
export const API_BASE_URL = 'http://10.0.2.2:8000/api';

// For physical device or remote server
export const API_BASE_URL = 'http://192.168.0.170:8000/api';
```

**How to find your IP address:**
- **Windows:** Run `ipconfig` in Command Prompt, look for IPv4 Address
- **Mac/Linux:** Run `ifconfig`, look for inet address
- **Docker/Remote:** Use your server's public IP

### Step 4: Create `.env` File (Optional)
For environment-specific configuration:
```env
API_BASE_URL=http://192.168.0.170:8000/api
ENVIRONMENT=development
```

Then update `utils/api.ts` to use:
```typescript
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';
```

### Step 5: Start Development Server
```bash
npm run start
```

You'll see a QR code and menu:
```
Press a to run Android
Press i to run iOS
Press w to run web
Press r to reload
Press q to quit
```

### Step 6: Run on Your Device

#### **Android Emulator**
```bash
npm run start
# Press 'a'
```

#### **iOS Simulator** (macOS only)
```bash
npm run start
# Press 'i'
```

#### **Physical Device**
```bash
npm run start
# Install Expo Go app from Play Store or App Store
# Scan the QR code with Expo Go
```

#### **Web Browser** (Limited functionality)
```bash
npm run start
# Press 'w'
```

---

## 🔧 Backend Setup (Laravel)

### Step 1: Clone Backend Repository
```bash
git clone https://github.com/your-org/studenthub-backend.git
cd studenthub-backend
```

### Step 2: Install Dependencies
```bash
composer install
```

### Step 3: Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Configure `.env` file:
```env
APP_NAME=StudentHub
APP_ENV=local
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=studenthub
DB_USERNAME=root
DB_PASSWORD=

SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000,192.168.0.170:*

# For CORS - Allow requests from mobile app
```

### Step 4: Generate Application Key
```bash
php artisan key:generate
```

### Step 5: Create Database
```bash
# Using MySQL directly
mysql -u root -p
CREATE DATABASE studenthub;
EXIT;

# Or use Laravel's database commands
php artisan migrate --seed
```

### Step 6: Create Database Tables
```bash
php artisan migrate
```

This creates tables for:
- users
- tasks
- notes
- grades
- study_plans
- personal_access_tokens (for Sanctum)

### Step 7: Seed Test Data (Optional)
```bash
php artisan db:seed
```

This populates the database with sample users and data.

### Step 8: Start Laravel Development Server
```bash
php artisan serve --host=0.0.0.0 --port=8000
```

The backend will be available at:
- Local: `http://127.0.0.1:8000`
- Network: `http://192.168.0.170:8000` (or your IP)

### Step 9: Verify Backend is Working
Test a login endpoint:
```bash
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'
```

Expected response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "Test User",
      "email": "test@example.com",
      "created_at": "2024-01-01T00:00:00.000000Z",
      "updated_at": "2024-01-01T00:00:00.000000Z"
    },
    "token": "1|abcdefghijklmnopqrstuvwxyz..."
  }
}
```

---

## 🔗 Connect Frontend to Backend

### Step 1: Ensure Backend is Running
```bash
# Terminal 1: Backend (Laravel)
php artisan serve --host=0.0.0.0 --port=8000
```

### Step 2: Update Frontend API URL
In `utils/api.ts`, set the correct backend URL:
```typescript
export const API_BASE_URL = 'http://192.168.0.170:8000/api';
```

### Step 3: Start Frontend
```bash
# Terminal 2: Frontend (React Native)
npm run start
```

### Step 4: Run the App
- Press `a` for Android, `i` for iOS, or scan QR code with Expo Go

### Step 5: Test Login
1. Register a new account or use test credentials
2. App should fetch your user data from backend
3. Navigate to dashboard - data should load from backend

---

## ✅ Verification Checklist

### Frontend
- [ ] Node.js v18+ installed
- [ ] Dependencies installed (`npm install` successful)
- [ ] `utils/api.ts` configured with correct backend URL
- [ ] `npm run start` starts dev server successfully
- [ ] App runs on emulator/device without errors

### Backend
- [ ] Laravel installed (`composer install` successful)
- [ ] `.env` file configured
- [ ] Database created and migrated
- [ ] `php artisan serve` starts server successfully
- [ ] API endpoints respond to requests

### Connection
- [ ] Frontend can reach backend at configured URL
- [ ] Login endpoint works (`POST /api/login`)
- [ ] Token-based authentication working
- [ ] Dashboard loads data from backend

---

## 🧪 Quality Checks

### Before Committing Code

```bash
# Check code style
npm run lint

# TypeScript type checking
npx tsc --noEmit

# Full diagnostic
npx expo-doctor
```

Should output:
```
✅ ESLint passed (0 errors)
✅ TypeScript valid
✅ Expo diagnosed successfully
```

---

## 🚨 Common Issues & Solutions

### "Network error" on Login

**Problem:** App can't connect to backend

**Solution:**
1. Verify backend is running: `php artisan serve`
2. Check API_BASE_URL in `utils/api.ts` is correct
3. Ensure firewall allows port 8000
4. For physical device: Use device IP instead of localhost

```bash
# Check if backend is accessible
curl http://192.168.0.170:8000/api/login -X POST
```

### "Invalid Credentials" When Credentials are Correct

**Problem:** Database doesn't have seeded users

**Solution:**
```bash
# In Laravel backend directory
php artisan migrate:refresh --seed
```

Then try login with:
- Email: `test@example.com`
- Password: `password`

### "Module not found" or Missing Dependencies

**Problem:** Dependency installation incomplete

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# For Laravel
composer install
php artisan key:generate
```

### Emulator Can't Access Localhost

**Problem:** `http://127.0.0.1:8000` doesn't work in Android emulator

**Solution:** Use special IP for emulator:
```typescript
// Android emulator sees host machine at 10.0.2.2
export const API_BASE_URL = 'http://10.0.2.2:8000/api';
```

### CORS Error from Backend

**Problem:** "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution:** Configure Laravel CORS in `config/cors.php`:
```php
'allowed_origins' => ['http://127.0.0.1:19000', 'http://192.168.0.170:*'],
'supports_credentials' => true,
```

Then restart Laravel server.

### Token Not Persisting on Emulator

**Problem:** Token lost after app restart

**Note:** Expo Secure Store works best on physical devices. On emulator, use:
```bash
npm run start
# Select 'w' for web browser testing (supports localStorage)
```

---

## 📱 Testing on Physical Device

### iOS Device

1. Install Expo Go from App Store
2. Create Expo account: https://expo.dev
3. Run `npm run start`
4. Log in to same Expo account in Expo Go
5. App appears in "Recently in development" section
6. Tap to run app

### Android Device

1. Install Expo Go from Google Play Store
2. Connect to same WiFi as development machine
3. Run `npm run start`
4. Scan QR code with Expo Go app
5. App starts on device

### For Remote Testing

If testing from outside your network:

```bash
# Use Expo's tunnel (slower but works anywhere)
npx expo start --tunnel
```

---

## 🔐 Security Considerations

### Development
- API tokens stored in Expo Secure Store
- No sensitive data in source code
- Environment variables for configuration
- HTTPS not required for `localhost` testing

### Production
- Use HTTPS everywhere
- Secure authentication headers
- Rotate API tokens regularly
- Never commit `.env` file
- Use strong database passwords
- Enable CORS only for trusted origins

---

## 📊 Database Schema (Quick Reference)

### Users Table
```
id, name, email, password, created_at, updated_at
```

### Tasks Table
```
id, user_id, title, description, priority, status, due_date, created_at, updated_at
```

### Notes Table
```
id, user_id, title, content, created_at, updated_at
```

### Grades Table
```
id, user_id, subject, grade, remarks, created_at, updated_at
```

### Study Plans Table
```
id, user_id, subject, description, study_date, start_time, end_time, created_at, updated_at
```

---

## 🎯 Next Steps

After setup is complete:

1. **Test Authentication**: Log in to verify backend connection
2. **Create Test Data**: Add tasks, notes, grades through the app
3. **Review API Docs**: See [docs/API_REFERENCE.md](API_REFERENCE.md)
4. **Understand Architecture**: See [docs/ARCHITECTURE.md](ARCHITECTURE.md)
5. **Start Development**: Make changes and test immediately

---

## 📚 Additional Resources

- **React Native Docs**: https://reactnative.dev/
- **Expo Docs**: https://docs.expo.dev/
- **Laravel Docs**: https://laravel.com/docs/
- **REST API Best Practices**: https://restfulapi.net/

---

## 💬 Getting Help

If you encounter issues:

1. Check **Common Issues & Solutions** above
2. Review **[docs/TROUBLESHOOTING.md](TROUBLESHOOTING.md)**
3. Check **[docs/FAQ.md](FAQ.md)**
4. Review Laravel logs: `storage/logs/laravel.log`
5. Check React Native errors in Expo terminal

---

**Setup complete!** You're ready to run StudentHub. See **[README.md](../README.md)** for quick start.
