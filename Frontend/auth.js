// Enhanced Authentication with File Management
class Auth {
    constructor() {
        this.currentUser = null;
        this.isAdmin = false;
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.jobs = JSON.parse(localStorage.getItem('jobs')) || [];
        this.applications = JSON.parse(localStorage.getItem('applications')) || [];
        this.resumes = JSON.parse(localStorage.getItem('resumes')) || [];
        
        // Initialize with sample data if empty
        if (this.users.length === 0) {
            this.initializeSampleData();
        }
        
        // Load current user from session storage
        this.loadCurrentUser();
    }

    loadCurrentUser() {
        const storedUser = sessionStorage.getItem('currentUser');
        if (storedUser) {
            this.currentUser = JSON.parse(storedUser);
            this.isAdmin = sessionStorage.getItem('isAdmin') === 'true';
        }
    }

    initializeSampleData() {
        // Sample users
        this.users = [
            {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                role: 'job_seeker',
                status: 'active',
                createdAt: '2023-11-15'
            },
            {
                id: 2,
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'password123',
                role: 'employer',
                status: 'active',
                company: 'Tech Solutions Inc.',
                createdAt: '2023-11-10'
            },
            {
                id: 3,
                name: 'Admin User',
                email: 'admin@careerconnect.com',
                password: 'admin123',
                role: 'admin',
                status: 'active',
                createdAt: '2023-11-01'
            },
            {
                id: 4,
                name: 'Mike Johnson',
                email: 'mike@example.com',
                password: 'password123',
                role: 'employer',
                status: 'active',
                company: 'Creative Designs LLC',
                createdAt: '2023-11-12'
            }
        ];

        // Sample jobs with categories and status
        this.jobs = [
            {
                id: 1,
                title: 'Frontend Developer',
                company: 'Tech Solutions Inc.',
                location: 'San Francisco, CA',
                description: 'We are looking for a skilled Frontend Developer with experience in React, JavaScript, and modern web technologies to join our growing team. The ideal candidate will have 3+ years of experience and a strong portfolio of web applications.',
                requirements: '3+ years of React experience, JavaScript ES6+, HTML5, CSS3, Git',
                salary: '$80,000 - $120,000',
                type: 'Full-time',
                category: 'Technology',
                status: 'active',
                postedDate: '2023-11-15',
                employerId: 2,
                applications: 5
            },
            {
                id: 2,
                title: 'UX/UI Designer',
                company: 'Creative Designs LLC',
                location: 'New York, NY',
                description: 'Join our design team to create beautiful and intuitive user experiences for our clients across various digital platforms. You will work closely with product managers and developers to deliver exceptional design solutions.',
                requirements: '2+ years of UX/UI design, Figma, Adobe Creative Suite, portfolio required',
                salary: '$70,000 - $100,000',
                type: 'Full-time',
                category: 'Design',
                status: 'active',
                postedDate: '2023-11-18',
                employerId: 4,
                applications: 3
            },
            {
                id: 3,
                title: 'Data Analyst',
                company: 'Analytics Pro',
                location: 'Remote',
                description: 'Seeking a detail-oriented Data Analyst to interpret complex data sets and provide actionable insights to drive business decisions. You will work with SQL, Python, and data visualization tools.',
                requirements: 'SQL, Python, Excel, data visualization, 2+ years experience',
                salary: '$65,000 - $95,000',
                type: 'Remote',
                category: 'Technology',
                status: 'active',
                postedDate: '2023-11-20',
                employerId: 2,
                applications: 8
            },
            {
                id: 4,
                title: 'Marketing Manager',
                company: 'Growth Marketing Co.',
                location: 'Chicago, IL',
                description: 'We are looking for an experienced Marketing Manager to lead our marketing efforts and drive brand awareness. You will develop and execute marketing strategies across multiple channels.',
                requirements: '5+ years marketing experience, digital marketing, team leadership',
                salary: '$85,000 - $110,000',
                type: 'Full-time',
                category: 'Marketing',
                status: 'inactive',
                postedDate: '2023-11-05',
                employerId: 4,
                applications: 2
            }
        ];

        // Sample applications
        this.applications = [
            {
                id: 1,
                jobId: 1,
                userId: 1,
                coverLetter: 'I am excited to apply for the Frontend Developer position. I have 4 years of experience with React and modern JavaScript.',
                resumeId: 1,
                status: 'pending',
                appliedDate: '2023-11-16'
            },
            {
                id: 2,
                jobId: 2,
                userId: 1,
                coverLetter: 'As a passionate designer, I believe my skills align perfectly with your UX/UI Designer requirements.',
                resumeId: 1,
                status: 'reviewed',
                appliedDate: '2023-11-19'
            }
        ];

        // Sample resumes (in real app, these would be file references)
        this.resumes = [
            {
                id: 1,
                userId: 1,
                fileName: 'john_doe_resume.pdf',
                fileSize: '245 KB',
                uploadDate: '2023-11-15',
                content: ['react', 'javascript', 'html', 'css']
            }
        ];

        this.saveToLocalStorage();
    }

    saveToLocalStorage() {
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('jobs', JSON.stringify(this.jobs));
        localStorage.setItem('applications', JSON.stringify(this.applications));
        localStorage.setItem('resumes', JSON.stringify(this.resumes));
    }

    // Enhanced user registration
    register(userData) {
        const existingUser = this.users.find(user => user.email === userData.email);
        if (existingUser) {
            return { success: false, message: 'User already exists with this email' };
        }

        const newUser = {
            id: this.users.length + 1,
            ...userData,
            role: userData.role || 'job_seeker',
            status: 'active',
            createdAt: new Date().toISOString().split('T')[0]
        };

        this.users.push(newUser);
        this.saveToLocalStorage();
        
        return { success: true, message: 'Registration successful', user: newUser };
    }

    // Enhanced job management
    createJob(jobData) {
        const newJob = {
            id: this.jobs.length + 1,
            ...jobData,
            status: 'active',
            applications: 0,
            postedDate: new Date().toISOString().split('T')[0],
            employerId: this.currentUser.id
        };

        this.jobs.push(newJob);
        this.saveToLocalStorage();
        return { success: true, job: newJob };
    }

    updateJob(jobId, jobData) {
        const jobIndex = this.jobs.findIndex(job => job.id === jobId);
        if (jobIndex === -1) {
            return { success: false, message: 'Job not found' };
        }

        // Check permissions
        if (!this.isAdmin && this.jobs[jobIndex].employerId !== this.currentUser.id) {
            return { success: false, message: 'Unauthorized to edit this job' };
        }

        this.jobs[jobIndex] = { ...this.jobs[jobIndex], ...jobData };
        this.saveToLocalStorage();
        return { success: true, job: this.jobs[jobIndex] };
    }

    deleteJob(jobId) {
        const jobIndex = this.jobs.findIndex(job => job.id === jobId);
        if (jobIndex === -1) {
            return { success: false, message: 'Job not found' };
        }

        // Check permissions
        if (!this.isAdmin && this.jobs[jobIndex].employerId !== this.currentUser.id) {
            return { success: false, message: 'Unauthorized to delete this job' };
        }

        // Remove associated applications
        this.applications = this.applications.filter(app => app.jobId !== jobId);
        
        this.jobs.splice(jobIndex, 1);
        this.saveToLocalStorage();
        return { success: true, message: 'Job deleted successfully' };
    }

    // Enhanced job application with file upload simulation
    applyForJob(jobId, applicationData) {
        if (!this.currentUser) {
            return { success: false, message: 'Please login to apply for jobs' };
        }

        const existingApplication = this.applications.find(
            app => app.jobId === jobId && app.userId === this.currentUser.id
        );

        if (existingApplication) {
            return { success: false, message: 'You have already applied for this job' };
        }

        // Handle resume upload simulation
        let resumeId = null;
        if (applicationData.resumeFile) {
            const newResume = {
                id: this.resumes.length + 1,
                userId: this.currentUser.id,
                fileName: applicationData.resumeFile.name,
                fileSize: this.formatFileSize(applicationData.resumeFile.size),
                uploadDate: new Date().toISOString().split('T')[0]
            };
            this.resumes.push(newResume);
            resumeId = newResume.id;
        }

        const newApplication = {
            id: this.applications.length + 1,
            jobId: jobId,
            userId: this.currentUser.id,
            coverLetter: applicationData.coverLetter || '',
            resumeId: resumeId,
            status: 'pending',
            appliedDate: new Date().toISOString().split('T')[0]
        };

        // Update job application count
        const jobIndex = this.jobs.findIndex(job => job.id === jobId);
        if (jobIndex !== -1) {
            this.jobs[jobIndex].applications = (this.jobs[jobIndex].applications || 0) + 1;
        }

        this.applications.push(newApplication);
        this.saveToLocalStorage();
        
        return { success: true, message: 'Application submitted successfully', application: newApplication };
    }

    // File size formatting helper
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Get jobs with filtering
    getJobs(filters = {}) {
        let filteredJobs = [...this.jobs];

        if (filters.type) {
            filteredJobs = filteredJobs.filter(job => job.type === filters.type);
        }

        if (filters.category) {
            filteredJobs = filteredJobs.filter(job => job.category === filters.category);
        }

        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredJobs = filteredJobs.filter(job => 
                job.title.toLowerCase().includes(searchTerm) ||
                job.company.toLowerCase().includes(searchTerm) ||
                job.description.toLowerCase().includes(searchTerm)
            );
        }

        if (filters.status) {
            filteredJobs = filteredJobs.filter(job => job.status === filters.status);
        }

        // Employers only see their own jobs
        if (this.currentUser && this.currentUser.role === 'employer' && !filters.all) {
            filteredJobs = filteredJobs.filter(job => job.employerId === this.currentUser.id);
        }

        return filteredJobs;
    }

    // Get employer's jobs
    getEmployerJobs() {
        if (!this.currentUser || this.currentUser.role !== 'employer') {
            return [];
        }
        return this.jobs.filter(job => job.employerId === this.currentUser.id);
    }

    // Get applications for a specific job
    getJobApplications(jobId) {
        if (!this.isAdmin && !this.isJobOwner(jobId)) {
            return [];
        }
        
        return this.applications
            .filter(app => app.jobId === jobId)
            .map(app => {
                const user = this.users.find(u => u.id === app.userId);
                const resume = this.resumes.find(r => r.id === app.resumeId);
                return { ...app, user, resume };
            });
    }

    // Check if current user owns the job
    isJobOwner(jobId) {
        const job = this.jobs.find(j => j.id === jobId);
        return job && job.employerId === this.currentUser.id;
    }

    // Update application status
    updateApplicationStatus(applicationId, status) {
        const applicationIndex = this.applications.findIndex(app => app.id === applicationId);
        if (applicationIndex === -1) {
            return { success: false, message: 'Application not found' };
        }

        const application = this.applications[applicationIndex];
        
        // Check permissions
        if (!this.isAdmin && !this.isJobOwner(application.jobId)) {
            return { success: false, message: 'Unauthorized to update this application' };
        }

        this.applications[applicationIndex].status = status;
        this.saveToLocalStorage();
        return { success: true, message: 'Application status updated' };
    }

    // Get user's resumes
    getUserResumes() {
        if (!this.currentUser) return [];
        return this.resumes.filter(resume => resume.userId === this.currentUser.id);
    }

    // Enhanced dashboard stats
    getDashboardStats() {
        const totalUsers = this.users.filter(user => user.role !== 'admin').length;
        const totalJobs = this.jobs.length;
        const totalApplications = this.applications.length;
        
        const today = new Date().toISOString().split('T')[0];
        const activeToday = this.users.filter(user => 
            user.createdAt === today
        ).length;

        return {
            totalUsers,
            totalJobs,
            totalApplications,
            activeToday
        };
    }

    // Keep existing methods from previous implementation
    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (!user) {
            return { success: false, message: 'Invalid email or password' };
        }

        if (user.status !== 'active') {
            return { success: false, message: 'Account is not active' };
        }

        this.currentUser = user;
        this.isAdmin = user.role === 'admin';
        
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        sessionStorage.setItem('isAdmin', this.isAdmin);
        
        return { success: true, message: 'Login successful', user };
    }

    adminLogin(username, password) {
        const adminUser = this.users.find(u => 
            u.role === 'admin' && 
            (u.email === username || u.name.toLowerCase() === username.toLowerCase()) && 
            u.password === password
        );

        if (!adminUser) {
            return { success: false, message: 'Invalid admin credentials' };
        }

        this.currentUser = adminUser;
        this.isAdmin = true;
        
        sessionStorage.setItem('currentUser', JSON.stringify(adminUser));
        sessionStorage.setItem('isAdmin', true);
        
        return { success: true, message: 'Admin login successful', user: adminUser };
    }

    logout() {
        this.currentUser = null;
        this.isAdmin = false;
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('isAdmin');
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isUserAdmin() {
        return this.isAdmin;
    }

    getAllUsers() {
        if (!this.isAdmin) {
            return [];
        }
        return this.users.filter(user => user.role !== 'admin');
    }

    getUserApplications() {
        if (!this.currentUser) return [];
        
        return this.applications
            .filter(app => app.userId === this.currentUser.id)
            .map(app => {
                const job = this.jobs.find(j => j.id === app.jobId);
                const resume = this.resumes.find(r => r.id === app.resumeId);
                return { ...app, job, resume };
            });
    }
}

// Create global auth instance
const auth = new Auth();