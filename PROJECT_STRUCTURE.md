# 🎨 Project Structure - Visual Guide

## 📁 Complete Directory Structure

```
job_portalNew/
│
├── 📄 README.md                      ← ⭐ START HERE - Main overview
├── 📄 SETUP_GUIDE.md                 ← 📘 Complete setup instructions
├── 📄 CHECKLIST.md                   ← ✅ Step-by-step checklist
├── 📄 MIGRATION_COMPARISON.md        ← 📊 Node.js vs Laravel comparison
│
├── 📁 Frontend/                      ← 🎨 Your HTML/CSS/JS Frontend
│   ├── 📄 index.html                 ← Main HTML file
│   ├── 📄 styles.css                 ← All styles
│   ├── 📄 script.js                  ← Main application logic
│   ├── 📄 auth.js                    ← Authentication logic
│   └── 📄 api-service.js             ← ✅ API calls (updated to Laravel)
│
└── 📁 backend-laravel/               ← 🆕 NEW Laravel Backend
    │
    ├── 📄 README.md                  ← Laravel documentation
    ├── 📄 .env                       ← ⚠️ Configuration (UPDATE DB PASSWORD!)
    ├── 📄 composer.json              ← PHP dependencies
    ├── 📄 artisan                    ← Laravel CLI tool
    │
    ├── 📁 app/
    │   ├── 📁 Http/
    │   │   ├── 📁 Controllers/
    │   │   │   ├── 📄 AuthController.php        ← Authentication
    │   │   │   ├── 📄 JobController.php         ← Job management
    │   │   │   ├── 📄 AdminController.php       ← Admin features
    │   │   │   └── 📄 ApplicationController.php ← Job applications
    │   │   │
    │   │   └── 📁 Middleware/        ← Request filtering
    │   │
    │   └── 📁 Models/
    │       ├── 📄 User.php           ← User model (Eloquent)
    │       ├── 📄 Job.php            ← Job model
    │       └── 📄 Application.php    ← Application model
    │
    ├── 📁 bootstrap/
    │   └── 📄 app.php                ← Application bootstrap
    │
    ├── 📁 config/
    │   ├── 📄 app.php                ← App configuration
    │   ├── 📄 database.php           ← Database configuration
    │   ├── 📄 cors.php               ← CORS settings
    │   └── 📄 sanctum.php            ← API authentication
    │
    ├── 📁 database/
    │   └── 📁 migrations/
    │       ├── 📄 0001_01_01_000000_create_users_table.php
    │       ├── 📄 2025_11_22_*_create_jobs_career_table.php
    │       ├── 📄 2025_11_22_*_create_applications_table.php
    │       └── 📄 *_create_personal_access_tokens_table.php
    │
    ├── 📁 routes/
    │   ├── 📄 api.php                ← API routes (your endpoints!)
    │   ├── 📄 web.php                ← Web routes
    │   └── 📄 console.php            ← CLI commands
    │
    ├── 📁 storage/
    │   └── 📁 logs/
    │       └── 📄 laravel.log        ← Error logs
    │
    └── 📁 public/
        └── 📄 index.php              ← Entry point
```

---

## 🗺️ File Purpose Guide

### Frontend Files

| File | Purpose | Changes Made |
|------|---------|--------------|
| `index.html` | Main HTML structure | ✅ No changes |
| `styles.css` | All CSS styles | ✅ No changes |
| `script.js` | App logic & UI | ✅ No changes |
| `auth.js` | Auth handling | ✅ No changes |
| `api-service.js` | API calls | ✅ Updated URL to port 8000 |

### Backend Files (Laravel)

| File | Purpose | Description |
|------|---------|-------------|
| `.env` | Configuration | ⚠️ **UPDATE DB PASSWORD HERE** |
| `composer.json` | Dependencies | PHP packages (like package.json) |
| `artisan` | CLI tool | Laravel command-line interface |

### Controllers (Business Logic)

| Controller | Routes | Purpose |
|-----------|---------|---------|
| `AuthController.php` | `/api/auth/*` | Register, Login, Logout, Get User |
| `JobController.php` | `/api/jobs/*` | CRUD for job listings |
| `AdminController.php` | `/api/admin/*` | Admin dashboard & stats |
| `ApplicationController.php` | `/api/applications/*` | Job applications |

### Models (Database)

| Model | Table | Purpose |
|-------|-------|---------|
| `User.php` | `users` | User accounts (seekers, employers, admins) |
| `Job.php` | `jobs` | Job listings |
| `Application.php` | `applications` | Job applications |

### Routes

| File | Purpose | Description |
|------|---------|-------------|
| `routes/api.php` | API endpoints | All `/api/*` routes defined here |
| `routes/web.php` | Web routes | For web pages (not used) |

### Migrations (Database Schema)

| Migration | Purpose |
|-----------|---------|
| `create_users_table.php` | Create users table |
| `create_jobs_career_table.php` | Create jobs table |
| `create_applications_table.php` | Create applications table |
| `create_personal_access_tokens_table.php` | API tokens (Sanctum) |

---

## 🔄 Data Flow Diagram

```
┌─────────────┐
│   Browser   │
│  (Frontend) │
│ index.html  │
└──────┬──────┘
       │
       │ HTTP Request
       │ (api-service.js)
       ↓
┌─────────────────────────────┐
│   Laravel Backend           │
│   (Port 8000)               │
│                             │
│   routes/api.php            │
│       ↓                     │
│   Controllers               │
│   (AuthController, etc.)    │
│       ↓                     │
│   Models                    │
│   (User, Job, Application)  │
│       ↓                     │
│   Database (MySQL)          │
│   (career_connect)          │
└─────────────────────────────┘
```

---

## 🎯 Request Flow Example

### User Registration Flow

```
1. User fills form in Frontend/index.html
   ↓
2. script.js calls auth.handleRegister()
   ↓
3. api-service.js sends POST to http://localhost:8000/api/auth/register
   ↓
4. Laravel routes/api.php routes to AuthController@register
   ↓
5. AuthController.php validates data
   ↓
6. User model creates new user in database
   ↓
7. Laravel Sanctum generates auth token
   ↓
8. Response sent back to frontend
   ↓
9. Frontend stores token & shows success message
```

---

## 📊 API Endpoints Map

```
http://localhost:8000/api/
│
├── /health                    GET    ← Health check
│
├── /auth/
│   ├── /register             POST   ← Register user
│   ├── /login                POST   ← Login user
│   ├── /me                   GET    ← Get current user (auth)
│   └── /logout               POST   ← Logout (auth)
│
├── /jobs/
│   ├── /                     GET    ← List all jobs
│   ├── /{id}                 GET    ← Get single job
│   ├── /                     POST   ← Create job (auth)
│   ├── /{id}                 PUT    ← Update job (auth)
│   └── /{id}                 DELETE ← Delete job (auth)
│
├── /applications/
│   ├── /                     POST   ← Apply for job (auth)
│   └── /my-applications      GET    ← Get user apps (auth)
│
└── /admin/
    ├── /users                GET    ← Get all users (auth)
    ├── /jobs                 GET    ← Get all jobs (auth)
    └── /stats                GET    ← Dashboard stats (auth)
```

---

## 🗄️ Database Schema

```
┌─────────────────────┐
│      users          │
├─────────────────────┤
│ id (PK)             │
│ name                │
│ email (unique)      │
│ password            │
│ role                │
│ resume_filename     │
│ experience_level    │
│ location            │
│ ...                 │
└──────┬──────────────┘
       │
       │ 1:N
       │
       ├──────────────────┐
       │                  │
       ↓                  ↓
┌─────────────────┐  ┌──────────────────┐
│     jobs        │  │  applications    │
├─────────────────┤  ├──────────────────┤
│ id (PK)         │  │ id (PK)          │
│ title           │←─┤ job_id (FK)      │
│ company         │  │ user_id (FK)     │─┐
│ description     │  │ resume_filename  │ │
│ location        │  │ cover_letter     │ │
│ type            │  │ status           │ │
│ salary_min      │  │ match_score      │ │
│ salary_max      │  └──────────────────┘ │
│ employer_id (FK)├─────────────────────────┘
│ ...             │
└─────────────────┘
```

---

## 📝 Configuration Files

### Important Configuration Files

| File | Purpose | What to Update |
|------|---------|----------------|
| `backend-laravel/.env` | Main config | ⚠️ **DB_PASSWORD** |
| `backend-laravel/config/database.php` | Database | Usually don't need to change |
| `backend-laravel/config/cors.php` | CORS | Already configured |
| `backend-laravel/config/sanctum.php` | Auth | Already configured |
| `Frontend/api-service.js` | API URL | Already updated to port 8000 |

---

## 🔧 Common Commands

### Laravel Commands (from `backend-laravel/`)

```bash
# Start server
php artisan serve

# Database
php artisan migrate              # Run migrations
php artisan migrate:fresh        # Reset & run migrations
php artisan migrate:status       # Check migration status

# Cache
php artisan config:clear         # Clear config cache
php artisan route:clear          # Clear route cache
php artisan cache:clear          # Clear app cache

# Info
php artisan route:list           # List all routes
php artisan --version            # Laravel version
php artisan list                 # All commands

# Create new stuff
php artisan make:controller ControllerName
php artisan make:model ModelName
php artisan make:migration migration_name
php artisan make:seeder SeederName
```

---

## 🎓 Learning Resources

### Laravel Basics
- **Routes:** `backend-laravel/routes/api.php`
- **Controllers:** `backend-laravel/app/Http/Controllers/`
- **Models:** `backend-laravel/app/Models/`
- **Migrations:** `backend-laravel/database/migrations/`

### Key Concepts

1. **Eloquent ORM** - Database queries using models
   ```php
   $jobs = Job::where('is_active', true)->get();
   ```

2. **Middleware** - Request filtering (authentication)
   ```php
   Route::middleware('auth:sanctum')->group(function() {
       // Protected routes
   });
   ```

3. **Validation** - Data validation
   ```php
   $validator = Validator::make($request->all(), [
       'email' => 'required|email',
   ]);
   ```

4. **Migrations** - Database version control
   ```bash
   php artisan migrate
   ```

---

## ✨ Quick Reference Card

```
┌─────────────────────────────────────────┐
│  Career Connect - Quick Reference       │
├─────────────────────────────────────────┤
│                                         │
│  📁 Project Root:                       │
│     e:\job_portalNew\job_portalNew     │
│                                         │
│  🚀 Start Backend:                      │
│     cd backend-laravel                  │
│     php artisan serve                   │
│                                         │
│  🌐 Backend URL:                        │
│     http://localhost:8000               │
│                                         │
│  🎨 Frontend:                           │
│     Frontend/index.html                 │
│                                         │
│  ⚙️ Config File:                        │
│     backend-laravel/.env                │
│                                         │
│  📊 Database:                           │
│     Name: career_connect                │
│     User: root                          │
│     Pass: (update in .env)              │
│                                         │
│  📚 Documentation:                      │
│     - README.md                         │
│     - SETUP_GUIDE.md                    │
│     - CHECKLIST.md                      │
│                                         │
│  🔧 Common Commands:                    │
│     php artisan migrate                 │
│     php artisan config:clear            │
│     php artisan route:list              │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🎊 You're All Set!

This visual guide shows you exactly where everything is and how it all connects!

**Next Steps:**
1. 📖 Read `README.md` for overview
2. ✅ Follow `CHECKLIST.md` to set up
3. 📘 See `SETUP_GUIDE.md` for details

**Happy coding! 🚀**
