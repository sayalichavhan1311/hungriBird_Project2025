# 🎯 Final Setup Checklist

Use this checklist to ensure everything is working correctly!

---

## ✅ Pre-Setup Checklist

- [ ] PHP 8.2 or higher installed
  ```bash
  php --version
  ```

- [ ] Composer installed
  ```bash
  composer --version
  ```

- [ ] MySQL server is running
  ```bash
  mysql --version
  ```

- [ ] You know your MySQL root password

---

## 🚀 Setup Steps

### Step 1: Database Configuration

- [ ] Open `backend-laravel/.env` file

- [ ] Update database credentials (line 11-16):
  ```env
  DB_CONNECTION=mysql
  DB_HOST=127.0.0.1
  DB_PORT=3306
  DB_DATABASE=career_connect
  DB_USERNAME=root
  DB_PASSWORD=YourActualPassword  ← UPDATE THIS!
  ```

- [ ] Save the file

### Step 2: Create Database

- [ ] Open MySQL command line or workbench

- [ ] Run this command:
  ```sql
  CREATE DATABASE career_connect;
  ```

- [ ] Verify database exists:
  ```sql
  SHOW DATABASES;
  ```
  (You should see `career_connect` in the list)

### Step 3: Install Dependencies (if needed)

- [ ] Navigate to backend folder:
  ```bash
  cd e:\job_portalNew\job_portalNew\backend-laravel
  ```

- [ ] Run composer install (if you haven't already):
  ```bash
  composer install
  ```

### Step 4: Run Migrations

- [ ] In the `backend-laravel` directory, run:
  ```bash
  php artisan migrate
  ```

- [ ] Verify you see:
  ```
  ✓ Migration table created successfully.
  ✓ Migrating: 0001_01_01_000000_create_users_table
  ✓ Migrating: 2025_11_22_*_create_jobs_career_table
  ✓ Migrating: 2025_11_22_*_create_applications_table
  ✓ Migrating: *_create_personal_access_tokens_table
  ```

### Step 5: Start Backend Server

- [ ] Start Laravel server:
  ```bash
  php artisan serve
  ```

- [ ] Verify you see:
  ```
  INFO  Server running on [http://127.0.0.1:8000]
  ```

- [ ] Keep this terminal window open!

---

## 🧪 Testing Steps

### Test 1: Backend Health Check

- [ ] Open a NEW terminal/browser

- [ ] Test health endpoint:
  ```bash
  curl http://localhost:8000/api/health
  ```
  
  OR open in browser: http://localhost:8000/api/health

- [ ] Verify you see:
  ```json
  {
    "status": "OK",
    "message": "Career Connect Laravel Backend is running!",
    "database": "Connected"
  }
  ```

### Test 2: Database Connection

- [ ] Check that you see `"database": "Connected"` in health check

- [ ] If database shows "Disconnected":
  - [ ] Verify MySQL is running
  - [ ] Check `.env` credentials are correct
  - [ ] Run: `php artisan config:clear`

### Test 3: API Routes

- [ ] Test jobs endpoint:
  ```bash
  curl http://localhost:8000/api/jobs
  ```

- [ ] Should return:
  ```json
  {
    "success": true,
    "jobs": [],
    "totalPages": 0,
    "currentPage": 1,
    "total": 0
  }
  ```

### Test 4: Frontend

- [ ] Open `Frontend/index.html` in browser
  - Double-click the file, OR
  - Use Live Server in VS Code, OR
  - Drag into browser

- [ ] Verify the page loads without errors

- [ ] Open browser console (F12) - check for errors

- [ ] Test user registration:
  - [ ] Click "Sign Up" button
  - [ ] Fill in the form
  - [ ] Click "Create Account"
  - [ ] Verify success message

- [ ] Test user login:
  - [ ] Click "Login" button
  - [ ] Enter credentials from registration
  - [ ] Click "Login"
  - [ ] Verify you're logged in (name shows in header)

- [ ] Test job browsing:
  - [ ] Click "Find Jobs" in navigation
  - [ ] Verify jobs page loads (even if empty)

### Test 5: Admin Features (Optional)

- [ ] Register an admin user:
  ```bash
  curl -X POST http://localhost:8000/api/auth/register \
    -H "Content-Type: application/json" \
    -d '{"name":"Admin","email":"admin@example.com","password":"admin123","role":"admin"}'
  ```

- [ ] Login as admin in the frontend

- [ ] Access admin dashboard features

---

## 🎉 Success Criteria

If all these work, your migration is successful! ✅

- [x] ✅ Laravel backend created
- [x] ✅ Old Node.js backend removed
- [x] ✅ Database configured
- [ ] ✅ Migrations run successfully
- [ ] ✅ Backend server starts
- [ ] ✅ Health check passes
- [ ] ✅ API endpoints respond
- [ ] ✅ Frontend loads
- [ ] ✅ User can register
- [ ] ✅ User can login
- [ ] ✅ Jobs page loads

---

## 🐛 Troubleshooting

### Problem: Can't connect to database

**Symptoms:**
```
SQLSTATE[HY000] [1045] Access denied for user 'root'@'localhost'
```

**Solution:**
1. [ ] Check MySQL password in `.env` file
2. [ ] Verify MySQL is running: `mysql --version`
3. [ ] Test connection manually:
   ```bash
   mysql -u root -p
   # Enter password
   USE career_connect;
   ```
4. [ ] Clear config cache:
   ```bash
   php artisan config:clear
   ```

---

### Problem: Migrations fail

**Symptoms:**
```
Base table or view not found
```

**Solution:**
1. [ ] Verify database exists:
   ```sql
   SHOW DATABASES;
   ```
2. [ ] Create if missing:
   ```sql
   CREATE DATABASE career_connect;
   ```
3. [ ] Run migrations again:
   ```bash
   php artisan migrate
   ```
4. [ ] If still failing, reset:
   ```bash
   php artisan migrate:fresh
   ```

---

### Problem: CORS errors in browser

**Symptoms:**
```
Access to fetch blocked by CORS policy
```

**Solution:**
1. [ ] Verify Laravel is running on port 8000
2. [ ] Check `backend-laravel/config/cors.php` exists
3. [ ] Clear config:
   ```bash
   php artisan config:clear
   ```
4. [ ] Restart Laravel server

---

### Problem: 404 errors on API calls

**Symptoms:**
```
GET http://localhost:8000/jobs 404 (Not Found)
```

**Solution:**
1. [ ] Always use `/api/` prefix:
   - ✅ `http://localhost:8000/api/jobs`
   - ❌ `http://localhost:8000/jobs`

2. [ ] Check routes exist:
   ```bash
   php artisan route:list
   ```

3. [ ] Clear route cache:
   ```bash
   php artisan route:clear
   ```

---

### Problem: Frontend not connecting to backend

**Symptoms:**
- Registration/login doesn't work
- Network errors in console

**Solution:**
1. [ ] Verify `api-service.js` has correct URL:
   ```javascript
   this.baseURL = 'http://localhost:8000/api';
   ```

2. [ ] Check Laravel is running:
   ```bash
   # Should see "Server running on [http://127.0.0.1:8000]"
   ```

3. [ ] Test backend directly:
   ```bash
   curl http://localhost:8000/api/health
   ```

4. [ ] Check browser console for specific errors

---

## 📋 Verification Commands

Run these to verify your setup:

```bash
# Check PHP version (need 8.2+)
php --version

# Check Composer installed
composer --version

# Check MySQL running
mysql --version

# Check Laravel version
cd backend-laravel
php artisan --version

# Check database connection
php artisan migrate:status

# List all API routes
php artisan route:list

# Check for errors in logs
cat storage/logs/laravel.log
```

---

## 🎓 Post-Setup Tasks

After everything works:

### Optional: Add Sample Data

1. [ ] Create seeder:
   ```bash
   php artisan make:seeder JobSeeder
   ```

2. [ ] Add sample jobs in `database/seeders/JobSeeder.php`

3. [ ] Run seeder:
   ```bash
   php artisan db:seed --class=JobSeeder
   ```

### Optional: Enable File Uploads

1. [ ] Create storage link:
   ```bash
   php artisan storage:link
   ```

2. [ ] Update upload configuration

### Optional: Add Tests

1. [ ] Create test:
   ```bash
   php artisan make:test JobTest
   ```

2. [ ] Write tests in `tests/Feature/JobTest.php`

3. [ ] Run tests:
   ```bash
   php artisan test
   ```

---

## ✨ All Done!

Once all checkboxes are checked, you're ready to use your new Laravel backend!

**Quick Reference:**

```bash
# Start backend
cd backend-laravel
php artisan serve

# Open frontend
# Double-click Frontend/index.html

# Check logs
tail -f backend-laravel/storage/logs/laravel.log

# Clear cache
php artisan config:clear
php artisan route:clear
php artisan cache:clear
```

---

## 📚 Documentation Reference

- `README.md` - Overview and quick start
- `SETUP_GUIDE.md` - Detailed setup instructions
- `MIGRATION_COMPARISON.md` - Node.js vs Laravel comparison
- `backend-laravel/README.md` - Laravel API documentation

---

**Need help?** Read the documentation files above! 📖

**Everything working?** Congratulations! 🎉🚀
