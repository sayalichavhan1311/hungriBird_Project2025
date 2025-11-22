# Career Connect - Laravel Backend

This is the Laravel backend for the Career Connect job portal application.

## Requirements

- PHP >= 8.2
- Composer
- MySQL Database
- Laravel 12.x

## Installation Steps

### 1. Install Dependencies

```bash
cd backend-laravel
composer install
```

### 2. Configure Environment

The `.env` file has been pre-configured with the following database settings:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=career_connect
DB_USERNAME=root
DB_PASSWORD=Root
```

**Important:** Update the database credentials if they are different on your system.

### 3. Generate Application Key

```bash
php artisan key:generate
```

### 4. Create Database

Create a MySQL database named `career_connect`:

```sql
CREATE DATABASE career_connect;
```

Or use MySQL command line:

```bash
mysql -u root -p
CREATE DATABASE career_connect;
exit;
```

### 5. Run Migrations

```bash
php artisan migrate
```

This will create all the necessary tables:
- `users` - User accounts (job seekers, employers, admins)
- `jobs` - Job listings
- `applications` - Job applications
- `personal_access_tokens` - API authentication tokens

### 6. Start the Development Server

```bash
php artisan serve
```

The Laravel backend will be available at: `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires authentication)
- `POST /api/auth/logout` - Logout user (requires authentication)

### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/{id}` - Get single job
- `POST /api/jobs` - Create job (requires authentication)
- `PUT /api/jobs/{id}` - Update job (requires authentication)
- `DELETE /api/jobs/{id}` - Delete job (requires authentication)

### Applications
- `POST /api/applications` - Apply for job (requires authentication)
- `GET /api/applications/my-applications` - Get user applications (requires authentication)
- `PUT /api/applications/{id}/status` - Update application status (requires authentication)

### Admin
- `GET /api/admin/users` - Get all users (requires authentication)
- `GET /api/admin/jobs` - Get all jobs (requires authentication)
- `GET /api/admin/stats` - Get dashboard statistics (requires authentication)

### Health Check
- `GET /api/health` - Check backend status

## Database Schema

### Users Table
- `id` - Primary key
- `name` - User's full name
- `email` - Email (unique)
- `password` - Hashed password
- `role` - Enum: 'job_seeker', 'employer', 'admin'
- `resume_filename` - Uploaded resume filename
- `resume_skills` - Text field for skills
- `experience_level` - Experience level
- `phone` - Phone number
- `location` - User location
- `bio` - User biography
- `is_active` - Boolean flag
- `email_verified` - Boolean flag
- `last_login` - Timestamp
- `created_at`, `updated_at` - Timestamps

### Jobs Table
- `id` - Primary key
- `title` - Job title
- `company` - Company name
- `description` - Job description
- `requirements` - Job requirements
- `responsibilities` - Job responsibilities
- `location` - Job location
- `type` - Enum: 'Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'
- `category` - Job category
- `experience` - Enum: 'Entry Level', 'Mid Level', 'Senior Level'
- `salary_min`, `salary_max` - Salary range
- `skills` - Required skills
- `benefits` - Job benefits
- `application_deadline` - Application deadline date
- `is_active` - Boolean flag
- `is_remote` - Boolean flag
- `employer_id` - Foreign key to users table
- `views` - View count
- `created_at`, `updated_at` - Timestamps

### Applications Table
- `id` - Primary key
- `job_id` - Foreign key to jobs table
- `user_id` - Foreign key to users table
- `resume_filename` - Application resume
- `cover_letter` - Cover letter text
- `status` - Enum: 'Pending', 'Reviewed', 'Rejected', 'Shortlisted', 'Hired'
- `match_score` - Match score (nullable)
- `notes` - Additional notes
- `created_at`, `updated_at` - Timestamps

## Frontend Configuration

The frontend is configured to connect to the Laravel backend at `http://localhost:8000/api`

Update `Frontend/api-service.js` if you need to change the backend URL:

```javascript
this.baseURL = 'http://localhost:8000/api';
```

## Running the Full Application

1. Start the Laravel backend:
   ```bash
   cd backend-laravel
   php artisan serve
   ```

2. Open the frontend in a browser:
   - Open `Frontend/index.html` in your browser, or
   - Use a local web server like Live Server (VS Code extension)

## Troubleshooting

### Database Connection Issues

If you get database connection errors:

1. Check MySQL is running
2. Verify database credentials in `.env`
3. Ensure the `career_connect` database exists
4. Try running: `php artisan config:clear`

### CORS Issues

If you experience CORS errors:

1. Ensure `config/cors.php` allows your frontend origin
2. Clear config cache: `php artisan config:clear`
3. Restart the Laravel server

### Migration Errors

If migrations fail:

1. Drop all tables: `php artisan migrate:fresh`
2. Or reset database: `php artisan migrate:reset` then `php artisan migrate`

## Notes

- The Laravel backend replaces the Node.js backend completely
- All API endpoints maintain compatibility with the original frontend
- Authentication uses Laravel Sanctum for token-based API authentication
- The database schema matches the original MySQL structure from the Node.js backend

## Next Steps

After confirming everything works:

1. ✅ Remove the old Node.js backend folder (`Backend/`)
2. ✅ Update any documentation references
3. ✅ Consider adding seeder data for testing
4. ✅ Add validation middleware for admin routes
5. ✅ Implement file upload for resumes


<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework. You can also check out [Laravel Learn](https://laravel.com/learn), where you will be guided through building a modern Laravel application.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the [Laravel Partners program](https://partners.laravel.com).

### Premium Partners

- **[Vehikl](https://vehikl.com)**
- **[Tighten Co.](https://tighten.co)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel)**
- **[DevSquad](https://devsquad.com/hire-laravel-developers)**
- **[Redberry](https://redberry.international/laravel-development)**
- **[Active Logic](https://activelogic.com)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
