# StudentHub - Academic Management Platform

A comprehensive mobile and web application designed to help students manage their academic journey with integrated task management, grade tracking, study planning, and progress analytics.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Recent Updates](#recent-updates)
- [Documentation](#documentation)
- [Contributing](#contributing)

## 🎯 Overview

StudentHub is a full-stack academic management platform built with modern technologies. It provides students with a centralized hub to:

- **Plan** their study sessions
- **Track** their academic progress
- **Manage** tasks and notes
- **Monitor** grades and performance
- **Analyze** study statistics

The application consists of:
- **Backend API**: Laravel 13 REST API with Sanctum authentication (live on Render)
- **Mobile App**: React Native with Expo for iOS and Android (connects to live API)
- **Database**: PostgreSQL with auto-migrations on deployment

## ✨ Features

### 📱 Mobile Application
- **User Authentication**: Secure login and registration
- **Dashboard**: Overview of tasks, grades, notes, and statistics
- **Task Management**: Create, edit, delete, and track tasks
- **Study Planner**: Plan study sessions with timer functionality
- **Grade Tracking**: Add and monitor grades across courses
- **Notes**: Create and organize study notes
- **Profile Management**: Edit student information
- **Dark Mode**: Support for light and dark themes
- **Real-time Statistics**: Live data from backend

### 🔧 Backend API
- **REST API**: Comprehensive endpoints for all features
- **Authentication**: Sanctum API token authentication
- **Authorization**: User data isolation and security
- **Validation**: Request validation and error handling
- **Database**: Structured schema with migrations
- **CORS**: Configured for mobile and web clients

## 🛠 Technology Stack

### Backend
- **Framework**: Laravel 13
- **Language**: PHP 8.3
- **Authentication**: Laravel Sanctum
- **Database**: PostgreSQL
- **Deployment**: Docker on Render
- **API**: RESTful JSON API
- **Testing**: PHPUnit

### Mobile Frontend
- **Framework**: React Native with Expo
- **Language**: TypeScript
- **State Management**: React Context API
- **Routing**: Expo Router
- **UI**: React Native components with custom styling
- **Icons**: Material Icons & Material Community Icons
- **Validation**: Client-side form validation
- **Storage**: Expo SecureStore for token storage

## 📁 Project Structure

```
StudentHUBV1-main/
├── backend/                  # Laravel Backend
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/ # API Controllers
│   │   │   ├── Middleware/
│   │   │   └── Requests/    # Form Validation
│   │   ├── Models/          # Database Models
│   │   └── Services/        # Business Logic
│   ├── database/
│   │   ├── migrations/      # Database Migrations
│   │   ├── factories/       # Model Factories
│   │   └── seeders/         # Database Seeders
│   ├── routes/
│   │   └── api.php          # API Routes
│   ├── config/              # Configuration Files
│   ├── .env.example         # Environment Template
│   └── composer.json        # PHP Dependencies
│
├── mobile/                   # React Native Frontend
│   ├── app/
│   │   ├── (app)/          # Protected Routes
│   │   │   ├── dashboard.tsx
│   │   │   ├── tasks.tsx
│   │   │   ├── grades.tsx
│   │   │   ├── notes.tsx
│   │   │   ├── profile.tsx
│   │   │   └── add-grade.tsx
│   │   ├── auth/           # Authentication Routes
│   │   │   ├── login.tsx
│   │   │   └── register.tsx
│   │   └── _layout.tsx     # Root Layout
│   ├── components/         # Reusable Components
│   ├── services/           # API Services
│   ├── context/            # React Context
│   ├── constants/          # App Constants & Theme
│   ├── utils/              # Utility Functions
│   ├── app.json           # Expo Configuration
│   ├── package.json       # Dependencies
│   └── tsconfig.json      # TypeScript Config
│
└── README.md              # Main Documentation
```

## 🚀 Getting Started

### Live Deployment

StudentHub backend is deployed and live:
- **API URL**: https://studenthubv1.onrender.com/api
- **Database**: PostgreSQL on Render
- **Platform**: Render Free Tier
- **Status**: Active and ready for testing

### Prerequisites (Local Development)

**Backend:**
- PHP 8.3+
- Composer
- PostgreSQL 12+
- Git
- Docker (optional, for containerized deployment)

**Mobile:**
- Node.js 18+
- npm or yarn
- Expo CLI
- EAS CLI (for building APK/IPA)
- iOS/Android emulator or physical device

### Backend Setup (Local)

See [backend/README.md](backend/README.md) for detailed backend setup instructions.

```bash
# 1. Install dependencies
cd backend
composer install

# 2. Configure environment
cp .env.example .env
php artisan key:generate

# 3. Setup database
php artisan migrate

# 4. Start the server
php artisan serve --host=0.0.0.0
```

### Mobile Setup (Local Development)

See [mobile/README.md](mobile/README.md) for detailed mobile setup instructions.

```bash
# 1. Install dependencies
cd mobile
npm install

# 2. Start Expo dev server
npm start

# 3. Run on emulator/device
# Press 'a' for Android, 'i' for iOS
```

### Mobile APK Build (Production)

To build a production-ready APK:

```bash
cd mobile
npx eas build --platform android --profile preview
```

This will:
1. Build the app in the cloud via EAS
2. Generate an APK file
3. Provide a download link when complete

Install on Android device:
- Download the APK from the link
- Enable "Unknown Sources" in device settings
- Tap the APK file to install
- Launch StudentHub and test the full workflow

## 📝 Recent Updates

### Production Deployment (Latest)
- ✅ Backend deployed to Render with PostgreSQL database
- ✅ Live API endpoint: https://studenthubv1.onrender.com/api
- ✅ Mobile app configured to connect to live API
- ✅ Docker containerization with auto-migrations on startup
- ✅ Removed sensitive logging (tokens, headers, request data) from API client
- ✅ Added StudentHub logo and app name to login screen
- ✅ Generalized study session subject placeholder text
- ✅ Security hardened: no classified data in logs

### UI/UX Improvements
- Student Hub logo displayed on login screen
- App name branding added below logo
- Optimized spacing for better visual hierarchy
- Cleaner, more professional login interface
- Improved user onboarding experience

### Security Enhancements
- Removed verbose console logging that exposed tokens
- API client now logs only essential error information
- Token management silent to prevent log exposure
- Production environment uses `APP_DEBUG=false`
- Secure token storage via Expo SecureStore

- **[Backend README](backend/README.md)** - Backend setup, API endpoints, and architecture
- **[Mobile README](mobile/README.md)** - Mobile app setup, features, and navigation

### API Documentation

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/update` - Update profile

#### Resources
- `/api/tasks` - Task management (CRUD)
- `/api/notes` - Notes management (CRUD)
- `/api/grades` - Grade tracking (CRUD)
- `/api/study-plans` - Study plan management (CRUD)
- `/api/study-sessions` - Study session tracking (CRUD)
- `/api/study-stats` - Statistics and analytics
- `/api/dashboard` - Dashboard data

## 🎨 Features Overview

### Dashboard
Real-time overview of:
- Total tasks, completed tasks, pending tasks
- Total notes and grades
- Average grade percentage
- Quick access buttons to main features
- Recent activity feed

### Task Management
- Create, read, update, delete tasks
- Mark tasks as completed
- Track task due dates
- Prioritize tasks
- Search and filter tasks

### Study Planner
- Schedule study sessions
- Set study duration
- Subject and topic tracking
- Timer functionality for active sessions
- Session completion tracking

### Grade Tracking
- Add grades per course
- Track grade scale (1.0-5.0)
- Calculate average grades
- Grade history
- Course management

### Profile Management
- Edit personal information
- Manage student ID, course, year/section
- View profile details
- Update email and name

## 🔐 Security Features

- **Authentication**: Sanctum API token-based auth with secure storage
- **Authorization**: Role-based access control
- **Data Privacy**: User data isolation
- **CORS**: Configured for secure API access
- **Input Validation**: Server and client-side validation
- **Secure Storage**: Token storage in encrypted device storage (Expo SecureStore)
- **Logging**: Sensitive data (tokens, headers, request bodies) excluded from logs
- **Environment**: Sensitive config stored in environment variables
- **Deployment**: Containerized Docker deployment with secure database credentials

## 📊 Database Schema

Main tables:
- `users` - Student accounts and profile data
- `tasks` - Task management
- `notes` - Study notes
- `grades` - Grade tracking
- `study_plans` - Study planning
- `study_sessions` - Study session records
- `personal_access_tokens` - API tokens

## 🔄 Development Workflow

### Environment Setup

**Backend (.env)**
```
APP_NAME=StudentHub
APP_ENV=production
APP_DEBUG=false
APP_URL=https://studenthubv1.onrender.com
DB_CONNECTION=pgsql
DB_HOST=<render-postgres-host>
DB_PORT=5432
DB_DATABASE=studenthub
DB_USERNAME=<postgres-user>
DB_PASSWORD=<secure-password>
```

**Mobile**
- API URL: `https://studenthubv1.onrender.com/api` (live)
- Token storage: Expo SecureStore (encrypted device storage)
- No sensitive data logged to console

### Docker Deployment

Backend is containerized and auto-deployed to Render:

```dockerfile
FROM php:8.3-cli

# Install dependencies...
RUN docker-php-ext-install pdo pdo_pgsql

WORKDIR /app
COPY backend/ /app/

# Run migrations and start server
CMD ["sh", "-c", "php artisan migrate --force && php -S 0.0.0.0:${PORT} -t public"]
```

Automatic deployment:
1. Push to main branch
2. Docker image builds on Render
3. PostgreSQL migrations run on startup
4. API available at https://studenthubv1.onrender.com/api

## 🧪 Testing

### Backend
```bash
cd backend
php artisan test
```

### Mobile
```bash
cd mobile
npx expo lint
npx tsc --noEmit
npx expo-doctor
```

### Full Workflow Testing

1. **Register** a new account via mobile app
2. **Login** with credentials
3. **Create** tasks, notes, grades, and study sessions
4. **Verify** data persists and syncs with backend
5. **Check** profile and dashboard statistics
6. **Test** logout and re-login

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👥 Authors

- **Development Team** - Full stack development
- **UI/UX** - Mobile interface design
- **Backend Architecture** - API design and database schema

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review API endpoint examples

## 🎓 Learning Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Native Documentation](https://reactnative.dev)
- [Expo Documentation](https://docs.expo.dev)
- [REST API Best Practices](https://restfulapi.net)

---

