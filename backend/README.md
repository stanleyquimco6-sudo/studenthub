# StudentHub Backend - API Server

Laravel 13 REST API backend for StudentHub academic management platform. Provides comprehensive endpoints for user authentication, task management, grade tracking, study planning, and analytics.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database](#database)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Architecture](#architecture)
- [Environment Variables](#environment-variables)
- [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

- **PHP 8.3 or higher**
- **Composer** (dependency manager for PHP)
- **MySQL 8.0 or higher**
- **Git**
- **Node.js 18+** (optional, for frontend tasks)

### Install PHP & Composer

**Windows (using Chocolatey):**
```bash
choco install php composer mysql
```

**macOS (using Homebrew):**
```bash
brew install php composer mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install php php-mysql php-xml php-curl php-json composer mysql-server
```

Verify installation:
```bash
php --version
composer --version
mysql --version
```

## 📥 Installation

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/StudentHUBV1.git
cd StudentHUBV1/backend
```

### 2. Install PHP Dependencies
```bash
composer install
```

### 3. Create Environment File
```bash
cp .env.example .env
```

### 4. Generate Application Key
```bash
php artisan key:generate
```

### 5. Configure Database

**Step 1: Create MySQL Database**
```bash
mysql -u root -p
CREATE DATABASE studenthub;
EXIT;
```

**Step 2: Update .env file**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=studenthub
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 6. Run Migrations
```bash
php artisan migrate
```

If you have seeders:
```bash
php artisan migrate:seed
```

## ⚙️ Configuration

### Key Configuration Files

**config/app.php**
- Application name and timezone
- Service providers
- Aliases

**config/database.php**
- Database connections
- Migration repository

**config/cors.php**
- CORS configuration for mobile clients

**config/sanctum.php**
- API token authentication settings
- Token expiration (default: 1 year)

## 🗄️ Database

### Schema Overview

**users table**
```sql
- id (Primary Key)
- name (string)
- email (unique, string)
- password (hashed)
- student_id (string, nullable)
- course (string, nullable)
- year_section (string, nullable)
- remember_token
- timestamps
```

**tasks table**
```sql
- id (Primary Key)
- user_id (Foreign Key → users)
- title (string)
- description (text, nullable)
- status (enum: pending, completed)
- due_date (timestamp, nullable)
- priority (integer, default: 0)
- timestamps
```

**grades table**
```sql
- id (Primary Key)
- user_id (Foreign Key → users)
- course (string)
- grade (decimal: 1.0-5.0)
- date (timestamp)
- notes (text, nullable)
- timestamps
```

**notes table**
```sql
- id (Primary Key)
- user_id (Foreign Key → users)
- title (string)
- content (text)
- subject (string, nullable)
- timestamps
```

**study_plans table**
```sql
- id (Primary Key)
- user_id (Foreign Key → users)
- title (string)
- description (text, nullable)
- target_grade (decimal, nullable)
- start_date (timestamp)
- end_date (timestamp)
- timestamps
```

**study_sessions table**
```sql
- id (Primary Key)
- user_id (Foreign Key → users)
- study_plan_id (Foreign Key → study_plans)
- subject (string)
- topic (string)
- duration (integer: minutes)
- status (enum: planned, active, completed)
- start_time (timestamp, nullable)
- end_time (timestamp, nullable)
- notes (text, nullable)
- timestamps
```

**personal_access_tokens table**
- Sanctum API token storage

### Database Migrations

Located in `database/migrations/`

Run all migrations:
```bash
php artisan migrate
```

Rollback last migration:
```bash
php artisan migrate:rollback
```

Refresh all migrations:
```bash
php artisan migrate:refresh
```

## 🚀 Running the Server

### Local Development Server

```bash
php artisan serve
```

Default: `http://localhost:8000`

### For Remote/Emulator Access

**Allow all interfaces (required for Android Emulator):**
```bash
php artisan serve --host=0.0.0.0 --port=8000
```

This makes the API accessible at:
- `http://localhost:8000` (local)
- `http://192.168.x.x:8000` (network)
- `http://10.0.2.2:8000` (Android Emulator)

### Stop the Server
```bash
Ctrl + C
```

## 📡 API Endpoints

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}

Response (201):
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "1|your_api_token_here"
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "1|your_api_token_here"
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer {token}

Response (200):
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "student_id": "STU001",
  "course": "Computer Science",
  "year_section": "3rd Year - A"
}
```

#### Update Profile
```
POST /api/auth/update
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "student_id": "STU001",
  "course": "Computer Science",
  "year_section": "3rd Year - A"
}

Response (200):
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

#### Logout User
```
POST /api/auth/logout
Authorization: Bearer {token}

Response (200):
{
  "message": "Logged out successfully"
}
```

### Tasks

#### List All Tasks
```
GET /api/tasks
Authorization: Bearer {token}

Response (200):
[
  {
    "id": 1,
    "user_id": 1,
    "title": "Complete Project",
    "description": "Finish the project by Friday",
    "status": "pending",
    "due_date": "2026-12-24",
    "priority": 1,
    "created_at": "2026-12-16T10:00:00Z"
  }
]
```

#### Create Task
```
POST /api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Complete Project",
  "description": "Finish the project by Friday",
  "due_date": "2026-12-24",
  "priority": 1
}

Response (201):
{ ... task object ... }
```

#### Get Single Task
```
GET /api/tasks/{id}
Authorization: Bearer {token}

Response (200):
{ ... task object ... }
```

#### Update Task
```
PUT /api/tasks/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "status": "completed"
}

Response (200):
{ ... updated task object ... }
```

#### Delete Task
```
DELETE /api/tasks/{id}
Authorization: Bearer {token}

Response (204): No content
```

### Grades

#### List All Grades
```
GET /api/grades
Authorization: Bearer {token}

Response (200):
[
  {
    "id": 1,
    "user_id": 1,
    "course": "Database Management",
    "grade": 4.5,
    "date": "2026-12-16",
    "notes": "Excellent performance",
    "created_at": "2026-12-16T10:00:00Z"
  }
]
```

#### Create Grade
```
POST /api/grades
Authorization: Bearer {token}
Content-Type: application/json

{
  "course": "Database Management",
  "grade": 4.5,
  "date": "2026-12-16",
  "notes": "Excellent performance"
}

Response (201):
{ ... grade object ... }
```

#### Update Grade
```
PUT /api/grades/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "grade": 4.7,
  "notes": "Updated notes"
}

Response (200):
{ ... updated grade object ... }
```

#### Delete Grade
```
DELETE /api/grades/{id}
Authorization: Bearer {token}

Response (204): No content
```

### Notes

#### List All Notes
```
GET /api/notes
Authorization: Bearer {token}

Response (200):
[
  {
    "id": 1,
    "user_id": 1,
    "title": "Chapter 5 Summary",
    "content": "Key points about chapter 5...",
    "subject": "Biology",
    "created_at": "2026-12-16T10:00:00Z"
  }
]
```

#### Create Note
```
POST /api/notes
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Chapter 5 Summary",
  "content": "Key points about chapter 5...",
  "subject": "Biology"
}

Response (201):
{ ... note object ... }
```

#### Update Note
```
PUT /api/notes/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content..."
}

Response (200):
{ ... updated note object ... }
```

#### Delete Note
```
DELETE /api/notes/{id}
Authorization: Bearer {token}

Response (204): No content
```

### Study Plans

#### List All Study Plans
```
GET /api/study-plans
Authorization: Bearer {token}

Response (200):
[
  {
    "id": 1,
    "user_id": 1,
    "title": "Final Exam Prep",
    "description": "Prepare for final exams",
    "target_grade": 4.0,
    "start_date": "2026-12-16",
    "end_date": "2027-01-15",
    "created_at": "2026-12-16T10:00:00Z"
  }
]
```

#### Create Study Plan
```
POST /api/study-plans
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Final Exam Prep",
  "description": "Prepare for final exams",
  "target_grade": 4.0,
  "start_date": "2026-12-16",
  "end_date": "2027-01-15"
}

Response (201):
{ ... study plan object ... }
```

#### Update Study Plan
```
PUT /api/study-plans/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "target_grade": 4.5
}

Response (200):
{ ... updated study plan object ... }
```

#### Delete Study Plan
```
DELETE /api/study-plans/{id}
Authorization: Bearer {token}

Response (204): No content
```

### Study Sessions

#### List All Study Sessions
```
GET /api/study-sessions
Authorization: Bearer {token}

Response (200):
[
  {
    "id": 1,
    "user_id": 1,
    "study_plan_id": 1,
    "subject": "Mathematics",
    "topic": "Calculus Chapter 3",
    "duration": 60,
    "status": "completed",
    "start_time": "2026-12-16T14:00:00Z",
    "end_time": "2026-12-16T15:00:00Z",
    "notes": "Completed all exercises",
    "created_at": "2026-12-16T10:00:00Z"
  }
]
```

#### Create Study Session
```
POST /api/study-sessions
Authorization: Bearer {token}
Content-Type: application/json

{
  "study_plan_id": 1,
  "subject": "Mathematics",
  "topic": "Calculus Chapter 3",
  "duration": 60,
  "status": "planned"
}

Response (201):
{ ... study session object ... }
```

#### Update Study Session
```
PUT /api/study-sessions/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "completed",
  "end_time": "2026-12-16T15:00:00Z",
  "notes": "Completed all exercises"
}

Response (200):
{ ... updated study session object ... }
```

#### Delete Study Session
```
DELETE /api/study-sessions/{id}
Authorization: Bearer {token}

Response (204): No content
```

### Dashboard & Statistics

#### Get Dashboard Data
```
GET /api/dashboard
Authorization: Bearer {token}

Response (200):
{
  "total_tasks": 15,
  "completed_tasks": 10,
  "pending_tasks": 5,
  "total_notes": 8,
  "total_grades": 12,
  "average_grade": 4.2
}
```

#### Get Study Statistics
```
GET /api/study-stats
Authorization: Bearer {token}

Response (200):
{
  "total_study_hours": 48,
  "study_sessions_completed": 32,
  "total_subjects": 5,
  "average_session_duration": 90,
  "study_streak": 7
}
```

## 🔐 Authentication

### Authentication Method: Laravel Sanctum

StudentHub uses **Sanctum** for API token-based authentication. No session cookies are used.

### How Authentication Works

1. **User registers or logs in** → receives an API token
2. **Token is stored** on client side (mobile: SecureStore)
3. **Every API request** includes token in `Authorization: Bearer {token}` header
4. **Server validates token** and processes request if valid
5. **If token expires**, user must login again to get new token

### Token Expiration

Default: **1 year** (configured in `config/sanctum.php`)

### Headers Required

All protected endpoints require:
```
Authorization: Bearer YOUR_API_TOKEN_HERE
Content-Type: application/json
```

## 🏗️ Architecture

### Directory Structure

```
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── AuthController.php        # Authentication logic
│   │   │   ├── TaskController.php        # Task CRUD operations
│   │   │   ├── GradeController.php       # Grade CRUD operations
│   │   │   ├── NoteController.php        # Note CRUD operations
│   │   │   ├── StudyPlanController.php   # Study plan CRUD operations
│   │   │   ├── StudySessionController.php # Study session CRUD operations
│   │   │   ├── StudyStatsController.php  # Statistics endpoint
│   │   │   └── DashboardController.php   # Dashboard data endpoint
│   │   ├── Middleware/
│   │   │   └── ParseJsonRequest.php      # JSON parsing middleware
│   │   └── Requests/
│   │       └── StoreStudySessionRequest.php # Request validation
│   ├── Models/
│   │   ├── User.php              # User model with relationships
│   │   ├── Task.php              # Task model
│   │   ├── Grade.php             # Grade model
│   │   ├── Note.php              # Note model
│   │   ├── StudyPlan.php         # Study plan model
│   │   └── StudySession.php      # Study session model
│   ├── Services/
│   │   └── StudyStatsService.php # Statistics business logic
│   └── Providers/
│       └── AppServiceProvider.php # Service provider
├── database/
│   ├── migrations/               # Database migrations
│   ├── factories/                # Model factories for testing
│   └── seeders/                  # Database seeders
├── routes/
│   └── api.php                   # API route definitions
├── config/
│   ├── app.php                   # Application config
│   ├── database.php              # Database config
│   ├── cors.php                  # CORS config
│   ├── sanctum.php               # Authentication config
│   └── ...                       # Other configs
├── bootstrap/
│   └── app.php                   # Application bootstrap
├── .env.example                  # Environment template
├── composer.json                 # PHP dependencies
└── artisan                       # Command-line interface
```

### Key Controllers

**AuthController**
- Register users
- Login users
- Get current user
- Update profile
- Logout

**TaskController**
- List user's tasks
- Create new task
- Update task
- Delete task
- Mark task as completed

**GradeController**
- List user's grades
- Create new grade
- Update grade
- Delete grade
- Calculate average grade

**NoteController**
- List user's notes
- Create new note
- Update note
- Delete note

**StudyPlanController**
- List user's study plans
- Create study plan
- Update study plan
- Delete study plan

**StudySessionController**
- List study sessions
- Create study session
- Update study session
- Delete study session
- Track session duration

**DashboardController**
- Aggregate statistics
- Return dashboard summary

## 🌍 Environment Variables

### Core Settings
```env
APP_NAME=StudentHub
APP_ENV=local              # local, production
APP_DEBUG=true             # false in production
APP_URL=http://0.0.0.0:8000
APP_KEY=base64:...        # Generated by php artisan key:generate
```

### Database
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=studenthub
DB_USERNAME=root
DB_PASSWORD=your_password
```

### Session & Security
```env
SESSION_DRIVER=cookie
SESSION_LIFETIME=120
COOKIE_LIFETIME=1440
```

### Authentication
```env
SANCTUM_STATEFUL_DOMAINS=localhost
SANCTUM_TOKENS_EXPIRE_IN=525600  # Minutes (1 year)
```

### CORS
```env
CORS_ALLOWED_ORIGINS=*
```

## 🔧 Troubleshooting

### Common Issues

**Issue: "No application encryption key has been specified"**
```bash
php artisan key:generate
```

**Issue: "SQLSTATE[HY000]: General error"**
- Check database connection in .env
- Verify MySQL is running
- Ensure database exists

**Issue: "Class 'App\\Models\\...' not found"**
- Run `composer dump-autoload`
- Verify model files exist

**Issue: "Migrate command not found"**
- Ensure you're in the backend directory
- Verify Laravel is installed: `php artisan --version`

**Issue: Android Emulator can't connect to API**
- Use `http://10.0.2.2:8000` in mobile app
- Run backend with: `php artisan serve --host=0.0.0.0`
- Verify backend is running on port 8000
- Check firewall settings

**Issue: CORS errors**
- Verify `config/cors.php` allows mobile origin
- Check `APP_URL` in .env matches backend URL
- Clear browser/app cache

**Issue: "TokenMismatchException" or Auth Errors**
- Clear tokens: `php artisan tinker` → `token()->delete();`
- Logout and login again on mobile app
- Verify token is being sent in Authorization header

### Debug Tips

**Enable Laravel logs:**
```bash
tail -f storage/logs/laravel.log
```

**Test endpoint with Postman/Insomnia:**
1. Set method (GET/POST/PUT/DELETE)
2. Enter URL: `http://localhost:8000/api/tasks`
3. Add header: `Authorization: Bearer YOUR_TOKEN`
4. Set Content-Type: `application/json`
5. Add body (for POST/PUT)

**Check database directly:**
```bash
mysql -u root -p studenthub
SELECT * FROM users;
SELECT * FROM tasks;
```

## 📚 Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)
- [REST API Best Practices](https://restfulapi.net)
- [MySQL Documentation](https://dev.mysql.com/doc)

---

**Backend Documentation v1.0** - December 2026
