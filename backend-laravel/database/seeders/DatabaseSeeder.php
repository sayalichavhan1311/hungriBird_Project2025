<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create test users
        User::create([
            'name' => 'John Seeker',
            'email' => 'seeker@example.com',
            'password' => bcrypt('password123'),
            'role' => 'job_seeker',
            'experience_level' => 'Mid Level',
            'location' => 'New York',
            'phone' => '555-0101',
            'bio' => 'Experienced software developer looking for new opportunities',
            'is_active' => true
        ]);

        User::create([
            'name' => 'Jane Employer',
            'email' => 'employer@example.com',
            'password' => bcrypt('password123'),
            'role' => 'employer',
            'location' => 'San Francisco',
            'phone' => '555-0102',
            'bio' => 'Tech company recruiter',
            'is_active' => true
        ]);

        User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
            'is_active' => true
        ]);

        // Create sample jobs
        \App\Models\Job::create([
            'title' => 'Senior Laravel Developer',
            'company' => 'TechCorp Inc',
            'description' => 'We are looking for an experienced Laravel developer to join our team.',
            'requirements' => 'PHP, Laravel, MySQL, 5+ years experience',
            'responsibilities' => 'Develop and maintain web applications, code reviews, mentoring',
            'location' => 'New York, NY',
            'type' => 'Full-time',
            'category' => 'Technology',
            'experience' => 'Senior Level',
            'salary_min' => 90000,
            'salary_max' => 130000,
            'skills' => 'PHP, Laravel, MySQL, Vue.js, Redis',
            'benefits' => 'Health insurance, 401k, Remote work, Flexible hours',
            'is_active' => true,
            'is_remote' => false,
            'views' => 0
        ]);

        \App\Models\Job::create([
            'title' => 'Frontend React Developer',
            'company' => 'StartupXYZ',
            'description' => 'Join our dynamic team as a React developer.',
            'requirements' => 'React, JavaScript, TypeScript, 3+ years experience',
            'responsibilities' => 'Build responsive UIs, collaborate with designers, optimize performance',
            'location' => 'San Francisco, CA',
            'type' => 'Full-time',
            'category' => 'Technology',
            'experience' => 'Mid Level',
            'salary_min' => 80000,
            'salary_max' => 110000,
            'skills' => 'React, TypeScript, Redux, CSS3, REST APIs',
            'benefits' => 'Equity, Health insurance, Learning budget',
            'is_active' => true,
            'is_remote' => true,
            'views' => 0
        ]);

        \App\Models\Job::create([
            'title' => 'Junior Web Developer',
            'company' => 'WebAgency',
            'description' => 'Great opportunity for entry-level developers to learn and grow.',
            'requirements' => 'HTML, CSS, JavaScript, Basic PHP knowledge',
            'responsibilities' => 'Develop websites, fix bugs, learn new technologies',
            'location' => 'Remote',
            'type' => 'Remote',
            'category' => 'Technology',
            'experience' => 'Entry Level',
            'salary_min' => 50000,
            'salary_max' => 70000,
            'skills' => 'HTML, CSS, JavaScript, Git',
            'benefits' => 'Remote work, Mentorship program, Training',
            'is_active' => true,
            'is_remote' => true,
            'views' => 0
        ]);

        \App\Models\Job::create([
            'title' => 'Full Stack Engineer',
            'company' => 'InnovateTech',
            'description' => 'Looking for a versatile full-stack engineer.',
            'requirements' => 'Node.js, React, MongoDB, AWS experience',
            'responsibilities' => 'Build features end-to-end, deploy applications, optimize database',
            'location' => 'Austin, TX',
            'type' => 'Full-time',
            'category' => 'Technology',
            'experience' => 'Mid Level',
            'salary_min' => 85000,
            'salary_max' => 120000,
            'skills' => 'Node.js, React, MongoDB, Docker, AWS',
            'benefits' => 'Stock options, Unlimited PTO, Health insurance',
            'is_active' => true,
            'is_remote' => false,
            'views' => 0
        ]);

        \App\Models\Job::create([
            'title' => 'DevOps Engineer',
            'company' => 'CloudSystems',
            'description' => 'Manage our cloud infrastructure and CI/CD pipelines.',
            'requirements' => 'AWS, Docker, Kubernetes, 4+ years experience',
            'responsibilities' => 'Maintain infrastructure, automate deployments, monitor systems',
            'location' => 'Seattle, WA',
            'type' => 'Full-time',
            'category' => 'Technology',
            'experience' => 'Senior Level',
            'salary_min' => 95000,
            'salary_max' => 140000,
            'skills' => 'AWS, Docker, Kubernetes, Terraform, Jenkins',
            'benefits' => 'Competitive salary, 401k, Health benefits, Remote option',
            'is_active' => true,
            'is_remote' => false,
            'views' => 0
        ]);
    }
}
