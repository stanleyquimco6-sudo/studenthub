# StudentHub Laravel REST API Backend

A complete Laravel REST API backend for the StudentHub React Native (Expo) mobile application. This backend provides comprehensive functionality for managing tasks, notes, study plans, grades, and study sessions with detailed analytics and tracking using token-based authentication via Laravel Sanctum.

## 📊 Features

- ✅ **Task Management** - Create, read, update, delete tasks with priority and status tracking
- ✅ **Notes** - Organize and manage study notes by subject
- ✅ **Study Plans** - Plan study sessions with time and subject organization
- ✅ **Grades** - Track academic grades and performance
- ✅ **Study Sessions** - Log study sessions with duration tracking
- ✅ **Study Analytics** - Get statistics on study hours, streaks, top subjects, and more
- ✅ **Dashboard** - Overview of all data at a glance
- ✅ **Token Authentication** - Secure API access with Laravel Sanctum
- ✅ **Data Privacy** - Users can only access their own data

## 🚀 Technologies Used

- **Laravel 13** - Latest stable version
- **PHP 8.3+** - Server-side language
- **MySQL 8.0+** - Relational database
- **Laravel Sanctum** - Token-based authentication
- **Eloquent ORM** - Database abstraction layer
- **RESTful API** - Standardized API design
- **JSON Responses** - API data format

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- PHP 8.3 or higher
- Composer 2.0 or higher
- MySQL 8.0 or higher
- XAMPP (recommended for Windows users)

Verify installation:

```bash
php -v
composer -V
mysql --version
```

## 🔧 Installation & Setup

### 1. XAMPP Configuration (Windows)

1. Open **XAMPP Control Panel**
2. Start **Apache** (optional, only needed if serving on Apache)
3. Start **MySQL** - wait for it to show "Running on port 3306"
4. The database will be created automatically on first migration

### 2. Create Database

Open **phpMyAdmin** at `http://localhost/phpmyadmin` and create a new database named `studenthub_db`, or use MySQL command line:

```sql
CREATE DATABASE studenthub_db;
```

### 3. Environment Configuration

The `.env` file is pre-configured for MySQL. Verify the database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=studenthub_db
DB_USERNAME=root
DB_PASSWORD=
```

Adjust `DB_PASSWORD` if your MySQL root has a password.

### 4. Install Dependencies

Navigate to the project directory and install PHP dependencies:

```bash
cd C:\Users\Gaming\Desktop\studenthub\studenthub\api
composer install
```

### 5. Generate Application Key

```bash
php artisan key:generate
```

### 6. Run Migrations

Create all database tables:

```bash
php artisan migrate
```

You should see output confirming the creation of these tables:
- users
- cache
- jobs
- personal_access_tokens
- tasks
- study_plans
- notes
- grades

### 7. Start Laravel Development Server

```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

By default, it runs on port 8000. To use a different port:

```bash
php artisan serve --port=8001
```

## 📚 Database Structure

### Users Table
- `id` - Primary key
- `name` - User's full name
- `email` - User's email (unique)
- `password` - Hashed password
- `created_at` / `updated_at` - Timestamps

### Tasks Table
- `id` - Primary key
- `user_id` - Foreign key (belongs to User)
- `title` - Task title (required)
- `description` - Task description (optional)
- `due_date` - Task due date (optional)
- `priority` - Task priority: `low`, `medium`, `high`
- `status` - Task status: `pending`, `in_progress`, `completed`
- `created_at` / `updated_at` - Timestamps

### Notes Table
- `id` - Primary key
- `user_id` - Foreign key (belongs to User)
- `title` - Note title (required)
- `content` - Note content (required)
- `created_at` / `updated_at` - Timestamps

### Study Plans Table
- `id` - Primary key
- `user_id` - Foreign key (belongs to User)
- `subject` - Study subject (required)
- `description` - Study plan description (optional)
- `study_date` - Date of the study session (required)
- `start_time` - Study session start time (optional, format: HH:MM)
- `end_time` - Study session end time (optional, format: HH:MM)
- `created_at` / `updated_at` - Timestamps

### Grades Table
- `id` - Primary key
- `user_id` - Foreign key (belongs to User)
- `subject` - Subject name (required)
- `grade` - Grade value (required)
- `remarks` - Additional remarks (optional)
- `created_at` / `updated_at` - Timestamps

### Study Sessions Table
- `id` - Primary key
- `user_id` - Foreign key (belongs to User)
- `study_plan_id` - Foreign key (belongs to Study Plan, nullable)
- `subject` - Subject studied (required, max 255 characters)
- `duration_minutes` - Duration in minutes (required, 1-480 minutes)
- `notes` - Session notes (optional, max 1000 characters)
- `created_at` / `updated_at` - Timestamps

## 🔐 Authentication – Laravel Sanctum

The API uses **token-based authentication** via Laravel Sanctum. All protected endpoints require an Authorization header with a bearer token.

### Authentication Flow

1. **Register** - Create a new user account
2. **Login** - Receive an authentication token
3. **Use Token** - Include token in API requests
4. **Logout** - Revoke the current token

### Mobile Client Setup

Include the token in every request:

```
Authorization: Bearer YOUR_TOKEN_HERE
```

Example with Axios (React Native):

```javascript
const token = await AsyncStorage.getItem('authToken');
const response = await axios.get('http://localhost:8000/api/tasks', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## 📡 API Endpoints

### Authentication Endpoints

#### Register User
```
POST /api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2026-12-13T10:00:00.000000Z",
      "updated_at": "2026-12-13T10:00:00.000000Z"
    },
    "token": "1|abcdefghijklmnop..."
  }
}
```

#### Login User
```
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2026-12-13T10:00:00.000000Z",
      "updated_at": "2026-12-13T10:00:00.000000Z"
    },
    "token": "2|abcdefghijklmnop..."
  }
}
```

#### Get Authenticated User
```
GET /api/user
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User retrieved successfully.",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2026-12-13T10:00:00.000000Z",
    "updated_at": "2026-12-13T10:00:00.000000Z"
  }
}
```

#### Logout User
```
POST /api/logout
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logout successful."
}
```

---

### Task Management Endpoints

#### Get All Tasks
```
GET /api/tasks
Authorization: Bearer YOUR_TOKEN
```

**Optional Query Parameters:**
- `status=pending` - Filter by status
- `priority=high` - Filter by priority

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Tasks retrieved successfully.",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "title": "Complete Assignment",
      "description": "Finish math assignment",
      "due_date": "2026-12-20",
      "priority": "high",
      "status": "in_progress",
      "created_at": "2026-12-13T10:00:00.000000Z",
      "updated_at": "2026-12-13T10:00:00.000000Z"
    }
  ]
}
```

#### Create Task
```
POST /api/tasks
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "title": "Complete Assignment",
  "description": "Finish math assignment",
  "due_date": "2026-12-20",
  "priority": "high",
  "status": "pending"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Task created successfully.",
  "data": {
    "id": 1,
    "user_id": 1,
    "title": "Complete Assignment",
    "description": "Finish math assignment",
    "due_date": "2026-12-20",
    "priority": "high",
    "status": "pending",
    "created_at": "2026-12-13T10:00:00.000000Z",
    "updated_at": "2026-12-13T10:00:00.000000Z"
  }
}
```

#### Get Specific Task
```
GET /api/tasks/{id}
Authorization: Bearer YOUR_TOKEN
```

#### Update Task
```
PUT /api/tasks/{id}
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "title": "Complete Assignment",
  "status": "completed"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Task updated successfully.",
  "data": { ... }
}
```

#### Delete Task
```
DELETE /api/tasks/{id}
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Task deleted successfully."
}
```

---

### Notes Endpoints

#### Get All Notes
```
GET /api/notes
Authorization: Bearer YOUR_TOKEN
```

#### Create Note
```
POST /api/notes
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "title": "Biology Notes",
  "content": "Chapter 5: Cell Structure and Function..."
}
```

#### Get Specific Note
```
GET /api/notes/{id}
Authorization: Bearer YOUR_TOKEN
```

#### Update Note
```
PUT /api/notes/{id}
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "title": "Biology Notes - Updated",
  "content": "Updated content..."
}
```

#### Delete Note
```
DELETE /api/notes/{id}
Authorization: Bearer YOUR_TOKEN
```

---

### Study Plans Endpoints

#### Get All Study Plans
```
GET /api/study-plans
Authorization: Bearer YOUR_TOKEN
```

#### Create Study Plan
```
POST /api/study-plans
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "subject": "Mathematics",
  "description": "Studying calculus",
  "study_date": "2026-12-15",
  "start_time": "14:00",
  "end_time": "16:00"
}
```

#### Get Specific Study Plan
```
GET /api/study-plans/{id}
Authorization: Bearer YOUR_TOKEN
```

#### Update Study Plan
```
PUT /api/study-plans/{id}
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "subject": "Mathematics",
  "study_date": "2026-12-16"
}
```

#### Delete Study Plan
```
DELETE /api/study-plans/{id}
Authorization: Bearer YOUR_TOKEN
```

---

### Grades Endpoints

#### Get All Grades
```
GET /api/grades
Authorization: Bearer YOUR_TOKEN
```

#### Create Grade
```
POST /api/grades
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "subject": "Physics",
  "grade": "A",
  "remarks": "Excellent performance"
}
```

#### Get Specific Grade
```
GET /api/grades/{id}
Authorization: Bearer YOUR_TOKEN
```

#### Update Grade
```
PUT /api/grades/{id}
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "grade": "A+",
  "remarks": "Outstanding"
}
```

#### Delete Grade
```
DELETE /api/grades/{id}
Authorization: Bearer YOUR_TOKEN
```

---

### Study Sessions Endpoints

#### Get All Study Sessions
```
GET /api/study-sessions
Authorization: Bearer YOUR_TOKEN
```

**Optional Query Parameters:**
- `subject=Mathematics` - Filter by subject
- `page=1` - Pagination (50 items per page)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Study sessions retrieved successfully.",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "study_plan_id": null,
      "subject": "Mathematics",
      "duration_minutes": 120,
      "notes": "Covered calculus and integration",
      "created_at": "2026-12-13T10:00:00.000000Z",
      "updated_at": "2026-12-13T10:00:00.000000Z"
    }
  ],
  "pagination": {
    "current_page": 1,
    "per_page": 50,
    "total": 5,
    "last_page": 1
  }
}
```

#### Create Study Session
```
POST /api/study-sessions
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "subject": "Mathematics",
  "duration_minutes": 120,
  "study_plan_id": null,
  "notes": "Covered calculus and integration"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Study session recorded successfully.",
  "data": {
    "id": 1,
    "user_id": 1,
    "study_plan_id": null,
    "subject": "Mathematics",
    "duration_minutes": 120,
    "notes": "Covered calculus and integration",
    "created_at": "2026-12-13T10:00:00.000000Z",
    "updated_at": "2026-12-13T10:00:00.000000Z"
  }
}
```

#### Delete Study Session
```
DELETE /api/study-sessions/{id}
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Study session deleted successfully."
}
```

---

### Study Statistics Endpoint

#### Get Study Statistics
```
GET /api/study-stats
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Study statistics retrieved successfully.",
  "data": {
    "total_hours": 25.5,
    "total_sessions": 12,
    "average_session_minutes": 127,
    "weekly_hours": 8.75,
    "monthly_hours": 25.5,
    "current_streak_days": 5,
    "top_subjects": [
      {
        "subject": "Mathematics",
        "hours": 10.5,
        "session_count": 5
      },
      {
        "subject": "Physics",
        "hours": 8.25,
        "session_count": 4
      },
      {
        "subject": "Chemistry",
        "hours": 6.75,
        "session_count": 3
      }
    ]
  }
}
```

---

### Dashboard Endpoint

#### Get Dashboard Data
```
GET /api/dashboard
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Dashboard data retrieved successfully.",
  "data": {
    "tasks": {
      "total": 5,
      "completed": 2,
      "pending": 2,
      "in_progress": 1
    },
    "notes": {
      "total": 8
    },
    "study_plans": {
      "total": 3,
      "upcoming": [...]
    },
    "grades": {
      "total": 12
    }
  }
}
```

## 📧 API Response Format

All responses follow a consistent JSON structure:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

**Validation Error Response:**
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": {
    "email": ["The email has already been taken."],
    "password": ["The password must be at least 8 characters."]
  }
}
```

**Unauthorized Response:**
```json
{
  "success": false,
  "message": "Unauthenticated."
}
```

**Not Found Response:**
```json
{
  "success": false,
  "message": "Not found."
}
```

## 🧪 Testing with Postman

### 1. Import Collection

Create a new Postman collection with the following requests.

### 2. Environment Variables

Create a Postman environment variable:
- `base_url` = `http://localhost:8000/api`
- `token` = (will be populated after login)

### Test Sequence

#### 1. Register User

```
POST {{base_url}}/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

Copy the token from the response and set it in the environment variable.

#### 2. Login

```
POST {{base_url}}/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

#### 3. Get Authenticated User

```
GET {{base_url}}/user
Authorization: Bearer {{token}}
```

#### 4. Create Task

```
POST {{base_url}}/tasks
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "title": "Study for Exam",
  "description": "Prepare for final exam",
  "due_date": "2026-12-20",
  "priority": "high",
  "status": "pending"
}
```

#### 5. Get All Tasks

```
GET {{base_url}}/tasks
Authorization: Bearer {{token}}
```

#### 6. Update Task

```
PUT {{base_url}}/tasks/1
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "status": "in_progress"
}
```

#### 7. Create Note

```
POST {{base_url}}/notes
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "title": "Chemistry Notes",
  "content": "Atomic structure and bonding..."
}
```

#### 8. Get All Notes

```
GET {{base_url}}/notes
Authorization: Bearer {{token}}
```

#### 9. Create Study Plan

```
POST {{base_url}}/study-plans
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "subject": "History",
  "description": "Review World War II",
  "study_date": "2026-12-15",
  "start_time": "10:00",
  "end_time": "12:00"
}
```

#### 10. Get All Study Plans

```
GET {{base_url}}/study-plans
Authorization: Bearer {{token}}
```

#### 11. Create Grade

```
POST {{base_url}}/grades
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "subject": "English",
  "grade": "A",
  "remarks": "Great writing skills"
}
```

#### 12. Get All Grades

```
GET {{base_url}}/grades
Authorization: Bearer {{token}}
```

#### 13. Get Dashboard

```
GET {{base_url}}/dashboard
Authorization: Bearer {{token}}
```

#### 14. Test Unauthorized Access

```
GET {{base_url}}/tasks
(Do NOT include Authorization header)
```

Expected response: 401 Unauthorized

#### 15. Test Accessing Another User's Data

After creating a second user account, try to access the first user's task with the second user's token. Should return 403 Forbidden.

#### 16. Logout

```
POST {{base_url}}/logout
Authorization: Bearer {{token}}
```

After logout, the token becomes invalid.

---

## 🔒 Security Features

✅ **Token-Based Authentication** - Via Laravel Sanctum
✅ **Password Hashing** - Using bcrypt
✅ **SQL Injection Protection** - Via Eloquent ORM
✅ **User Ownership Verification** - Users can only access their own data
✅ **Input Validation** - All user inputs are validated
✅ **CORS Configuration** - Allows requests from Expo client
✅ **HTTP Status Codes** - Proper status codes for all responses

## 🛠️ Artisan Commands

```bash
# Start development server
php artisan serve

# Create new migration
php artisan make:migration migration_name

# Run migrations
php artisan migrate

# Rollback migrations
php artisan migrate:rollback

# Reset all migrations
php artisan migrate:reset

# View all routes
php artisan route:list

# Clear application cache
php artisan cache:clear

# Interactive shell
php artisan tinker
```

## 📱 Integration with Expo

When connecting from your React Native Expo application:

1. **API Base URL** - Set to `http://10.0.2.2:8000/api` (Android emulator) or `http://localhost:8000/api` (iOS simulator)
2. **Token Storage** - Store token in AsyncStorage
3. **Request Headers** - Always include `Authorization: Bearer {token}`
4. **Handle Errors** - Check status codes and error messages

Example Expo Integration:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_BASE_URL = 'http://10.0.2.2:8000/api'; // Android
// or 'http://localhost:8000/api' for iOS simulator

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Login
const login = async (email, password) => {
  const response = await api.post('/login', { email, password });
  await AsyncStorage.setItem('authToken', response.data.data.token);
  return response.data.data;
};

// Get tasks
const getTasks = async () => {
  const response = await api.get('/tasks');
  return response.data.data;
};
```

## 📧 Support & Documentation

For more information on Laravel, visit: https://laravel.com/docs
For Sanctum authentication: https://laravel.com/docs/sanctum
For Eloquent ORM: https://laravel.com/docs/eloquent

## 📄 License

This project is open source and available under the MIT License.

---

**Last Updated:** December 13, 2026
**Version:** 1.0.0
**Status:** ✅ Production Ready
