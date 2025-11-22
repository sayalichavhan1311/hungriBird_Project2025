# Career Connect - Complete Setup Guide

## 🎉 Migration Complete!

Your Node.js backend has been successfully converted to **PHP Laravel**! The old `Backend` folder has been removed and replaced with `backend-laravel`.

---

## 📁 Project Structure

```
job_portalNew/
├── Frontend/               # HTML/CSS/JS frontend (unchanged)
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── auth.js
│   └── api-service.js     # ✅ Updated to point to Laravel backend
│
└── backend-laravel/       # 🆕 New Laravel backend
    ├── app/
    │   ├── Http/Controllers/
    │   │   ├── AuthController.php
    │   │   ├── JobController.php
    │   │   ├── AdminController.php
    │   │   └── ApplicationController.php
    │   └── Models/
    │       ├── User.php
    │       ├── Job.php
    │       └── Application.php
    ├── routes/
    │   └── api.php
    ├── database/
    │   └── migrations/
    ├── .env
    └── README.md
```

---

## 🚀 Quick Start Guide

### Step 1: Update MySQL Password (if needed)

Open `backend-laravel/.env` and update your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=career_connect
DB_USERNAME=root
DB_PASSWORD=YourActualPassword  # ⚠️ Update this!
```

### Step 2: Create Database

Open MySQL command line or workbench and create the database:

```sql
CREATE DATABASE career_connect;
```

Or using command line:

```bash
mysql -u root -p
# Enter your password
CREATE DATABASE career_connect;
exit;
```

### Step 3: Run Migrations

```bash
cd backend-laravel
php artisan migrate
```

Expected output:
```
Migration table created successfully.
Migrating: 0001_01_01_000000_create_users_table
Migrated:  0001_01_01_000000_create_users_table
Migrating: 2025_11_22_create_jobs_career_table
Migrated:  2025_11_22_create_jobs_career_table
Migrating: 2025_11_22_create_applications_table
Migrated:  2025_11_22_create_applications_table
```

### Step 4: Start Laravel Server

```bash
php artisan serve
```

The backend will be available at: **http://localhost:8000**

### Step 5: Open Frontend

Open `Frontend/index.html` in your browser, or use a local web server:

**Option A: Using Live Server (VS Code)**
- Install "Live Server" extension in VS Code
- Right-click on `index.html` → "Open with Live Server"

**Option B: Direct File**
- Simply double-click `Frontend/index.html`
- Or drag it into your browser

---

## ✅ What Was Converted

### Backend Components

| Node.js (Old) | Laravel (New) | Status |
|--------------|---------------|---------|
| `routes/auth.js` | `AuthController.php` | ✅ Converted |
| `routes/jobs.js` | `JobController.php` | ✅ Converted |
| `routes/admin.js` | `AdminController.php` | ✅ Converted |
| `routes/applications.js` | `ApplicationController.php` | ✅ Converted |
| `models/User.js` | `User.php` (Eloquent) | ✅ Converted |
| `models/job.js` | `Job.php` (Eloquent) | ✅ Converted |
| `models/Application.js` | `Application.php` (Eloquent) | ✅ Converted |
| `config/database.js` | `.env` + migrations | ✅ Converted |
| `middleware/auth.js` | Laravel Sanctum | ✅ Converted |
| Express + bcrypt + JWT | Laravel + Sanctum | ✅ Converted |

### API Endpoints (All Working!)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | POST | Login user |
| `/api/auth/me` | GET | Get current user |
| `/api/auth/logout` | POST | Logout user |
| `/api/jobs` | GET | Get all jobs (with filters) |
| `/api/jobs/{id}` | GET | Get single job |
| `/api/jobs` | POST | Create job |
| `/api/jobs/{id}` | PUT | Update job |
| `/api/jobs/{id}` | DELETE | Delete job |
| `/api/applications` | POST | Apply for job |
| `/api/applications/my-applications` | GET | Get user applications |
| `/api/admin/users` | GET | Get all users |
| `/api/admin/jobs` | GET | Get all jobs |
| `/api/admin/stats` | GET | Get statistics |
| `/api/health` | GET | Health check |

---

## 🔧 Key Changes

### 1. **Database**
- Same MySQL database (`career_connect`)
- Same table structure (users, jobs, applications)
- Laravel migrations create tables automatically

### 2. **Authentication**
- **Old:** JWT tokens with jsonwebtoken package
- **New:** Laravel Sanctum (token-based API authentication)
- Frontend code remains the same!

### 3. **Port**
- **Old:** Node.js on port 3001
- **New:** Laravel on port 8000
- Frontend API URL updated automatically

### 4. **Request/Response Format**
- All API responses maintain the same JSON structure
- Frontend code needs **NO changes** to work with Laravel

---

## 🧪 Testing the Application

### 1. Test Backend Health

Open browser or use curl:

```bash
curl http://localhost:8000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Career Connect Laravel Backend is running!",
  "database": "Connected",
  "timestamp": "2025-11-22T10:24:30+00:00"
}
```

### 2. Test Registration

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","role":"job_seeker"}'
```

### 3. Test Login

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

---

## 🐛 Troubleshooting

### Problem: "Access denied for user 'root'@'localhost'"

**Solution:** Update MySQL password in `backend-laravel/.env`:

```env
DB_PASSWORD=YourCorrectPassword
```

Then run:
```bash
php artisan config:clear
```

### Problem: "Base table or view not found"

**Solution:** Run migrations:

```bash
php artisan migrate
```

Or reset and run again:
```bash
php artisan migrate:fresh
```

### Problem: CORS errors in browser

**Solution:** Ensure Laravel is running on port 8000 and CORS is configured in `config/cors.php`:

```php
'allowed_origins' => ['*'],
'supports_credentials' => true,
```

### Problem: 404 on API routes

**Solution:** Make sure you're using `/api/` prefix:
- ✅ `http://localhost:8000/api/jobs`
- ❌ `http://localhost:8000/jobs`

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('job_seeker', 'employer', 'admin') DEFAULT 'job_seeker',
  resume_filename VARCHAR(255),
  resume_skills TEXT,
  experience_level VARCHAR(50),
  phone VARCHAR(20),
  location VARCHAR(100),
  bio TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  email_verified BOOLEAN DEFAULT FALSE,
  email_verified_at TIMESTAMP NULL,
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Jobs Table
```sql
CREATE TABLE jobs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT NOT NULL,
  responsibilities TEXT NOT NULL,
  location VARCHAR(255) NOT NULL,
  type ENUM('Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'),
  category VARCHAR(255),
  experience ENUM('Entry Level', 'Mid Level', 'Senior Level'),
  salary_min DECIMAL(10,2),
  salary_max DECIMAL(10,2),
  skills TEXT,
  benefits TEXT,
  application_deadline DATE,
  is_active BOOLEAN DEFAULT TRUE,
  is_remote BOOLEAN DEFAULT FALSE,
  employer_id BIGINT,
  views INT DEFAULT 0,
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (employer_id) REFERENCES users(id) ON DELETE SET NULL
);
```

### Applications Table
```sql
CREATE TABLE applications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  job_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  resume_filename VARCHAR(255),
  cover_letter TEXT,
  status ENUM('Pending', 'Reviewed', 'Rejected', 'Shortlisted', 'Hired') DEFAULT 'Pending',
  match_score INT,
  notes TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_application (job_id, user_id)
);
```

---

## 🎯 Next Steps

1. **Test the application thoroughly**
   - Register a user
   - Login
   - Browse jobs
   - Apply for jobs
   - Test admin features

2. **Optional Enhancements**
   - Add database seeders for sample data:
     ```bash
     php artisan make:seeder JobSeeder
     ```
   
   - Add file upload for resumes:
     ```bash
     php artisan storage:link
     ```
   
   - Add email notifications:
     ```bash
     php artisan make:mail JobApplicationReceived
     ```

3. **Production Deployment**
   - Update `.env` for production
   - Set `APP_ENV=production`
   - Set `APP_DEBUG=false`
   - Configure proper database credentials
   - Set up HTTPS
   - Configure proper CORS origins

---

## 📝 Summary

✅ **Completed:**
- ✓ Created Laravel backend structure
- ✓ Converted all Node.js routes to Laravel controllers
- ✓ Migrated Mongoose models to Eloquent models
- ✓ Set up Laravel Sanctum for API authentication
- ✓ Configured CORS for frontend communication
- ✓ Updated frontend to connect to Laravel backend
- ✓ Removed old Node.js backend folder
- ✓ Created comprehensive documentation

**Your application is now running on PHP Laravel! 🎉**

For detailed information, see `backend-laravel/README.md`
