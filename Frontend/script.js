// Main Application Controller
class CareerConnectApp {
    constructor() {
        this.auth = auth;
        this.currentPage = 'home';
        this.init();
    }

    init() {
        this.initializeAuth();
        this.initializeNavigation();
        this.initializeModals();
        this.initializeEventListeners();
        this.initializeResumeUpload();
        this.loadPageContent('home');
    }

    initializeAuth() {
        if (this.auth.isLoggedIn()) {
            this.updateUIForLoggedInUser();
        } else {
            this.updateUIForLoggedOutUser();
        }
    }

    initializeNavigation() {
        // Navigation click handlers
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.switchToPage(page);
            });
        });

        // Footer navigation
        document.querySelectorAll('.footer-section a[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                this.switchToPage(targetPage);
            });
        });

        // Auth button handlers
        document.getElementById('loginBtn').addEventListener('click', () => {
            this.showModal('loginModal');
        });

        document.getElementById('registerBtn').addEventListener('click', () => {
            this.showModal('registerModal');
        });

        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Smooth scroll to top when clicking logo
        document.querySelector('.logo').addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Mobile menu
        this.initializeMobileMenu();
    }

    initializeMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-container')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }

    initializeModals() {
        // Modal close handlers
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.hideModal(modal.id);
            });
        });

        // Modal switch handlers
        document.getElementById('showRegister').addEventListener('click', (e) => {
            e.preventDefault();
            this.hideModal('loginModal');
            this.showModal('registerModal');
        });

        document.getElementById('showLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.hideModal('registerModal');
            this.showModal('loginModal');
        });

        // Form submission handlers
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideModal(e.target.id);
            }
        });
    }

    initializeEventListeners() {
        // Jobs page filters
        document.getElementById('applyFilters').addEventListener('click', () => {
            this.applyJobFilters();
        });

        document.getElementById('resetFilters').addEventListener('click', () => {
            this.resetJobFilters();
        });
    }

    initializeResumeUpload() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('resumeUpload');
        const browseBtn = document.getElementById('browseFilesBtn');
        const editBtn = document.getElementById('editResumeBtn');
        const deleteBtn = document.getElementById('deleteResumeBtn');

        // Click event for upload area
        uploadArea.addEventListener('click', (e) => {
            if (this.auth.isLoggedIn()) {
                fileInput.click();
            } else {
                this.showModal('loginModal');
            }
        });

        // Browse button click
        browseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.auth.isLoggedIn()) {
                fileInput.click();
            } else {
                this.showModal('loginModal');
            }
        });

        // File input change event
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0 && this.auth.isLoggedIn()) {
                this.handleResumeUpload(e.target.files[0]);
            }
        });

        // Drag and drop events
        this.initializeDragAndDrop(uploadArea);

        // Edit and delete button events
        editBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.editResume();
        });

        deleteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.deleteResume();
        });

        // Initial update
        this.updateResumeSection();
    }

    initializeDragAndDrop(uploadArea) {
        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, this.preventDefaults, false);
        });

        // Highlight drop area when item is dragged over it
        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => {
                if (this.auth.isLoggedIn()) {
                    uploadArea.classList.add('dragover');
                }
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => {
                uploadArea.classList.remove('dragover');
            }, false);
        });

        // Handle dropped files
        uploadArea.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;

            if (files.length > 0) {
                if (this.auth.isLoggedIn()) {
                    this.handleResumeUpload(files[0]);
                } else {
                    this.showModal('loginModal');
                }
            }
        }, false);
    }

    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    handleResumeUpload(file) {
        if (!this.auth.isLoggedIn()) {
            this.showNotification('Please login to upload resume', 'error');
            return;
        }

        // Validation
        const validation = this.validateResumeFile(file);
        if (!validation.isValid) {
            this.showFileValidation(validation.message, 'error');
            return;
        }

        // Show upload progress
        this.showUploadProgress();

        // Simulate upload process
        setTimeout(() => {
            // Create new resume entry
            const newResume = {
                id: Date.now(),
                userId: this.auth.currentUser.id,
                fileName: file.name,
                fileSize: this.formatFileSize(file.size),
                uploadDate: new Date().toLocaleDateString(),
                lastModified: new Date().toISOString(),
                content: this.extractKeywordsFromFileName(file.name)
            };

            // Remove existing resume for this user
            this.auth.resumes = this.auth.resumes.filter(r => r.userId !== this.auth.currentUser.id);
            
            // Add new resume
            this.auth.resumes.push(newResume);
            this.auth.saveToLocalStorage();

            // Hide progress and show success
            this.hideUploadProgress();
            this.showFileValidation('Resume uploaded successfully!', 'success');
            this.updateResumeSection();
            
            // Show success notification
            this.showNotification('Resume uploaded successfully!', 'success');
            
            // Generate job recommendations based on resume
            this.generateJobRecommendations(newResume);
            
            // Clear file input
            document.getElementById('resumeUpload').value = '';

        }, 2000);
    }

    validateResumeFile(file) {
        const maxSize = 5 * 1024 * 1024; // 5MB in bytes
        const allowedExtensions = ['.pdf', '.doc', '.docx'];

        // Check if file exists
        if (!file) {
            return { isValid: false, message: 'Please select a file' };
        }

        // Check file type
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (!allowedExtensions.includes(fileExtension)) {
            return { 
                isValid: false, 
                message: 'Invalid file type. Please upload PDF, DOC, or DOCX files only.' 
            };
        }

        // Check file size
        if (file.size > maxSize) {
            return { 
                isValid: false, 
                message: 'File size too large. Maximum size is 5MB.' 
            };
        }

        return { isValid: true, message: 'File is valid' };
    }

    extractKeywordsFromFileName(fileName) {
        // Simple keyword extraction from filename
        const skills = ['react', 'javascript', 'python', 'java', 'node', 'html', 'css', 'sql', 'mongodb', 'express', 'developer', 'designer', 'manager', 'analyst'];
        const fileNameLower = fileName.toLowerCase();
        
        const foundKeywords = skills.filter(skill => 
            fileNameLower.includes(skill)
        );
        
        return foundKeywords.length > 0 ? foundKeywords : ['general'];
    }

    generateJobRecommendations(resume) {
        const recommendations = this.getRecommendedJobs(resume);
        
        // Store recommendations for the user
        if (!this.auth.currentUser.recommendations) {
            this.auth.currentUser.recommendations = [];
        }
        
        this.auth.currentUser.recommendations = recommendations.map(job => job.id);
        
        // Update user in storage
        const userIndex = this.auth.users.findIndex(u => u.id === this.auth.currentUser.id);
        if (userIndex !== -1) {
            this.auth.users[userIndex] = this.auth.currentUser;
            this.auth.saveToLocalStorage();
        }
        
        this.showNotification(`Found ${recommendations.length} job recommendations based on your resume!`, 'success');
    }

    getRecommendedJobs(resume) {
        const allJobs = this.auth.getJobs();
        const userKeywords = resume.content || [];
        
        // Score jobs based on keyword matching
        const scoredJobs = allJobs.map(job => {
            let score = 0;
            const jobText = (job.title + ' ' + job.description + ' ' + job.requirements).toLowerCase();
            
            userKeywords.forEach(keyword => {
                if (jobText.includes(keyword.toLowerCase())) {
                    score += 2;
                }
            });
            
            return { ...job, score };
        });
        
        // Filter and sort by score
        const recommendedJobs = scoredJobs
            .filter(job => job.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
        
        return recommendedJobs;
    }

    showFileValidation(message, type) {
        // Remove existing validation message
        const existingValidation = document.getElementById('fileValidation');
        if (existingValidation) {
            existingValidation.remove();
        }

        const validationElement = document.createElement('div');
        validationElement.id = 'fileValidation';
        validationElement.className = `file-validation ${type}`;
        validationElement.textContent = message;
        
        const uploadArea = document.querySelector('.resume-upload-area');
        uploadArea.appendChild(validationElement);
    }

    showUploadProgress() {
        // Remove existing progress bar
        const existingProgress = document.getElementById('uploadProgress');
        if (existingProgress) {
            existingProgress.remove();
        }

        const progressContainer = document.createElement('div');
        progressContainer.id = 'uploadProgress';
        progressContainer.className = 'upload-progress';
        progressContainer.innerHTML = '<div class="progress-bar"></div>';
        
        const uploadArea = document.querySelector('.resume-upload-area');
        uploadArea.appendChild(progressContainer);
        
        progressContainer.style.display = 'block';
        const progressBar = progressContainer.querySelector('.progress-bar');
        progressBar.style.width = '0%';

        // Animate progress
        let width = 0;
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
            } else {
                width += Math.random() * 15;
                progressBar.style.width = Math.min(width, 100) + '%';
            }
        }, 100);
    }

    hideUploadProgress() {
        const progressContainer = document.getElementById('uploadProgress');
        if (progressContainer) {
            setTimeout(() => {
                progressContainer.style.display = 'none';
            }, 500);
        }
    }

    updateResumeSection() {
        const resumeStatus = document.getElementById('resumeStatus');
        const uploadArea = document.getElementById('uploadArea');
        const editBtn = document.getElementById('editResumeBtn');
        const deleteBtn = document.getElementById('deleteResumeBtn');
        
        // Clear any existing validation messages
        const fileValidation = document.getElementById('fileValidation');
        if (fileValidation) {
            fileValidation.remove();
        }

        if (this.auth.isLoggedIn()) {
            const resumes = this.auth.getUserResumes();
            if (resumes.length > 0) {
                const resume = resumes[0];
                resumeStatus.innerHTML = `
                    <div class="resume-uploaded">
                        <i class="fas fa-check-circle"></i>
                        <h4>Resume Uploaded Successfully!</h4>
                        <div class="resume-preview">
                            <div class="preview-header">
                                <div class="preview-icon">
                                    <i class="fas fa-file-pdf"></i>
                                </div>
                                <div class="preview-info">
                                    <h4>${resume.fileName}</h4>
                                    <p>${resume.fileSize} • Uploaded on ${resume.uploadDate}</p>
                                    ${resume.content ? `<span class="keywords">Skills: ${resume.content.join(', ')}</span>` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                uploadArea.style.display = 'none';
                editBtn.disabled = false;
                deleteBtn.disabled = false;
                
            } else {
                resumeStatus.innerHTML = `
                    <div class="no-resume">
                        <i class="fas fa-file-alt"></i>
                        <h4>Ready to Upload Your Resume?</h4>
                        <p>Upload your resume to get personalized job recommendations and apply faster</p>
                    </div>
                `;
                uploadArea.style.display = 'block';
                editBtn.disabled = true;
                deleteBtn.disabled = true;
            }
        } else {
            resumeStatus.innerHTML = `
                <div class="no-resume">
                    <i class="fas fa-file-alt"></i>
                    <h4>Login to Upload Resume</h4>
                    <p>Please login to your account to upload and manage your resume</p>
                    <button class="upload-btn" onclick="app.showModal('loginModal')" style="margin-top: 1rem;">
                        <i class="fas fa-sign-in-alt"></i> Login Now
                    </button>
                </div>
            `;
            uploadArea.style.display = 'block';
            editBtn.disabled = true;
            deleteBtn.disabled = true;
        }
    }

    editResume() {
        if (!this.auth.isLoggedIn()) {
            this.showModal('loginModal');
            return;
        }

        const resumes = this.auth.getUserResumes();
        if (resumes.length > 0) {
            // Trigger file input for new upload
            document.getElementById('resumeUpload').click();
        }
    }

    deleteResume() {
        if (!this.auth.isLoggedIn()) {
            this.showModal('loginModal');
            return;
        }

        if (confirm('Are you sure you want to delete your resume? This will remove all your job recommendations.')) {
            // Remove user's resumes
            this.auth.resumes = this.auth.resumes.filter(r => r.userId !== this.auth.currentUser.id);
            
            // Clear recommendations
            if (this.auth.currentUser.recommendations) {
                this.auth.currentUser.recommendations = [];
            }
            
            this.auth.saveToLocalStorage();
            
            this.updateResumeSection();
            this.showNotification('Resume deleted successfully', 'success');
            
            // Reload jobs page to clear recommendations
            if (this.currentPage === 'jobs') {
                this.loadJobsPage();
            }
        }
    }

    switchToPage(page) {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(nl => nl.classList.remove('active'));
        const activeLink = document.querySelector(`[data-page="${page}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        
        // Show target page
        const targetPage = document.getElementById(`${page}Page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // Load page-specific content
        this.loadPageContent(page);
        
        // Close mobile menu
        document.getElementById('navMenu').classList.remove('active');
        document.getElementById('hamburger').classList.remove('active');
        
        // Update current page
        this.currentPage = page;
    }

    loadPageContent(page) {
        switch (page) {
            case 'home':
                this.loadHomePage();
                break;
            case 'jobs':
                this.loadJobsPage();
                break;
            case 'applications':
                this.loadApplicationsPage();
                break;
            case 'employers':
                this.loadEmployersPage();
                break;
            case 'admin':
                this.loadAdminPage();
                break;
        }
    }

    loadHomePage() {
        this.loadFeaturedJobs();
        this.updateResumeSection();
    }

    loadJobsPage() {
        this.loadAllJobs();
        this.loadRecommendedJobs();
    }

    loadApplicationsPage() {
        this.loadUserApplications();
    }

    loadEmployersPage() {
        // Employers page doesn't need additional loading
    }

    loadAdminPage() {
        if (this.auth.isUserAdmin()) {
            this.loadAdminDashboard();
        } else {
            this.switchToPage('home');
        }
    }

    loadFeaturedJobs() {
        const featuredJobsContainer = document.getElementById('featuredJobs');
        const jobs = this.auth.getJobs().slice(0, 3);
        
        if (jobs.length === 0) {
            featuredJobsContainer.innerHTML = `
                <div class="no-jobs">
                    <i class="fas fa-briefcase"></i>
                    <h3>No featured jobs available</h3>
                    <p>Check back later for new opportunities</p>
                </div>
            `;
            return;
        }

        featuredJobsContainer.innerHTML = jobs.map(job => `
            <div class="job-card">
                <h3 class="job-title">
                    ${job.title}
                    ${job.applications > 10 ? '<span class="recommended-badge">Popular</span>' : ''}
                </h3>
                <p class="job-company">${job.company}</p>
                <div class="job-details">
                    <span class="job-detail"><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                    <span class="job-detail"><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                    <span class="job-detail"><i class="fas fa-clock"></i> ${job.type}</span>
                </div>
                <p class="job-description">${job.description.substring(0, 150)}...</p>
                <button class="apply-btn" onclick="app.applyForJob(${job.id})">
                    <i class="fas fa-paper-plane"></i> Apply Now
                </button>
            </div>
        `).join('');
    }

    loadAllJobs(filters = {}) {
        const allJobsContainer = document.getElementById('allJobs');
        const jobs = this.auth.getJobs(filters);
        
        if (jobs.length === 0) {
            allJobsContainer.innerHTML = `
                <div class="no-jobs">
                    <i class="fas fa-search"></i>
                    <h3>No jobs found</h3>
                    <p>Try adjusting your filters or search terms</p>
                </div>
            `;
            return;
        }

        allJobsContainer.innerHTML = jobs.map(job => `
            <div class="job-card">
                <h3 class="job-title">
                    ${job.title}
                    ${job.applications > 5 ? '<span class="recommended-badge">Hot</span>' : ''}
                </h3>
                <p class="job-company">${job.company} • <span class="job-category">${job.category}</span></p>
                <div class="job-details">
                    <span class="job-detail"><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                    <span class="job-detail"><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                    <span class="job-detail"><i class="fas fa-clock"></i> ${job.type}</span>
                    <span class="job-detail"><i class="fas fa-users"></i> ${job.applications} applications</span>
                </div>
                <p class="job-description">${job.description.substring(0, 200)}...</p>
                <button class="apply-btn" onclick="app.applyForJob(${job.id})" ${!this.auth.isLoggedIn() ? 'disabled' : ''}>
                    <i class="fas fa-paper-plane"></i> 
                    ${this.auth.isLoggedIn() ? 'Apply Now' : 'Login to Apply'}
                </button>
            </div>
        `).join('');
    }

    loadRecommendedJobs() {
        const recommendedJobsContainer = document.getElementById('recommendedJobs');
        const recommendedBadge = document.querySelector('.recommended-badge');
        
        if (!this.auth.isLoggedIn()) {
            recommendedJobsContainer.innerHTML = '';
            if (recommendedBadge) recommendedBadge.style.display = 'none';
            return;
        }

        const resumes = this.auth.getUserResumes();
        let recommendedJobs = [];

        if (resumes.length > 0) {
            const resume = resumes[0];
            recommendedJobs = this.getRecommendedJobs(resume);
        } else if (this.auth.currentUser.recommendations) {
            // Use stored recommendations if available
            recommendedJobs = this.auth.getJobs().filter(job => 
                this.auth.currentUser.recommendations.includes(job.id)
            );
        }

        if (recommendedJobs.length > 0) {
            if (recommendedBadge) recommendedBadge.style.display = 'inline-block';
            recommendedJobsContainer.innerHTML = `
                <div class="recommended-section">
                    <h3><i class="fas fa-star"></i> Recommended For You</h3>
                    <p>Based on your resume and profile</p>
                    <div class="recommended-jobs-list">
                        ${recommendedJobs.map(job => `
                            <div class="job-card recommended-job">
                                <h3 class="job-title">
                                    ${job.title}
                                    <span class="recommended-badge">Recommended</span>
                                </h3>
                                <p class="job-company">${job.company}</p>
                                <div class="job-details">
                                    <span class="job-detail"><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                                    <span class="job-detail"><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                                    <span class="job-detail"><i class="fas fa-clock"></i> ${job.type}</span>
                                    <span class="job-detail"><i class="fas fa-chart-line"></i> Match: ${job.score || 'High'}</span>
                                </div>
                                <p class="job-description">${job.description.substring(0, 150)}...</p>
                                <button class="apply-btn" onclick="app.applyForJob(${job.id})">
                                    <i class="fas fa-paper-plane"></i> Apply Now
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else {
            recommendedJobsContainer.innerHTML = '';
            if (recommendedBadge) recommendedBadge.style.display = 'none';
        }
    }

    applyJobFilters() {
        const filters = {
            search: document.getElementById('searchJobs').value,
            type: document.getElementById('jobType').value,
            category: document.getElementById('category').value
        };

        this.loadAllJobs(filters);
    }

    resetJobFilters() {
        document.getElementById('searchJobs').value = '';
        document.getElementById('jobType').value = '';
        document.getElementById('category').value = '';
        document.getElementById('experience').value = '';
        document.getElementById('minSalary').value = '';
        document.getElementById('maxSalary').value = '';
        document.getElementById('remoteOnly').checked = false;
        
        this.loadAllJobs();
    }

    loadUserApplications() {
        const applicationsContainer = document.getElementById('applicationsList');
        const applications = this.auth.getUserApplications();
        
        if (applications.length === 0) {
            applicationsContainer.innerHTML = `
                <div class="no-applications">
                    <i class="fas fa-file-alt"></i>
                    <h3>No applications yet</h3>
                    <p>Start applying to jobs to see your applications here.</p>
                    <button class="cta-button" onclick="app.switchToPage('jobs')">
                        <i class="fas fa-briefcase"></i> Browse Jobs
                    </button>
                </div>
            `;
            return;
        }

        applicationsContainer.innerHTML = applications.map(app => `
            <div class="application-card">
                <div class="application-header">
                    <h3>${app.job.title}</h3>
                    <span class="application-status ${app.status}">${app.status}</span>
                </div>
                <p class="application-company">${app.job.company}</p>
                <div class="application-details">
                    <span><i class="fas fa-calendar"></i> Applied: ${app.appliedDate}</span>
                    <span><i class="fas fa-file"></i> Resume: ${app.resume ? app.resume.fileName : 'Not provided'}</span>
                </div>
                ${app.coverLetter ? `<p class="cover-letter-preview">${app.coverLetter.substring(0, 100)}...</p>` : ''}
            </div>
        `).join('');
    }

    loadAdminDashboard() {
        const stats = this.auth.getDashboardStats();
        
        document.getElementById('totalUsers').textContent = stats.totalUsers;
        document.getElementById('totalJobs').textContent = stats.totalJobs;
        document.getElementById('totalApplications').textContent = stats.totalApplications;
        document.getElementById('activeToday').textContent = stats.activeToday;

        this.loadUsersTable();
    }

    loadUsersTable() {
        const usersTable = document.getElementById('usersTable');
        const users = this.auth.getAllUsers();
        
        usersTable.innerHTML = users.map(user => `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="role-badge ${user.role}">${user.role}</span></td>
                <td><span class="status-badge ${user.status}">${user.status}</span></td>
                <td>
                    <button class="btn-action edit-user" onclick="app.editUser(${user.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action delete-user" onclick="app.deleteUser(${user.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    async handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const result = this.auth.login(email, password);
        
        if (result.success) {
            this.hideModal('loginModal');
            this.updateUIForLoggedInUser();
            this.showNotification('Login successful!', 'success');
            this.loadPageContent(this.currentPage);
        } else {
            this.showNotification(result.message, 'error');
        }
    }

    async handleRegister() {
        const userData = {
            name: document.getElementById('registerName').value,
            email: document.getElementById('registerEmail').value,
            password: document.getElementById('registerPassword').value,
            role: document.getElementById('registerRole').value
        };

        const result = this.auth.register(userData);
        
        if (result.success) {
            this.hideModal('registerModal');
            this.showNotification('Registration successful! Please login.', 'success');
            this.showModal('loginModal');
        } else {
            this.showNotification(result.message, 'error');
        }
    }

    async applyForJob(jobId) {
        if (!this.auth.isLoggedIn()) {
            this.showModal('loginModal');
            return;
        }

        const result = this.auth.applyForJob(jobId, {
            coverLetter: 'I am very interested in this position and believe my skills are a great match.',
            resumeFile: this.auth.getUserResumes()[0] || null
        });

        if (result.success) {
            this.showNotification('Application submitted successfully!', 'success');
            this.loadPageContent(this.currentPage);
        } else {
            this.showNotification(result.message, 'error');
        }
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    logout() {
        this.auth.logout();
        this.updateUIForLoggedOutUser();
        this.showNotification('Logged out successfully', 'success');
        this.switchToPage('home');
    }

    updateUIForLoggedInUser() {
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('registerBtn').style.display = 'none';
        document.getElementById('userMenu').style.display = 'flex';
        document.getElementById('userName').textContent = this.auth.getCurrentUser().name;

        // Show admin link if user is admin
        if (this.auth.isUserAdmin()) {
            document.getElementById('adminLink').style.display = 'flex';
        }

        // Update resume section
        this.updateResumeSection();
    }

    updateUIForLoggedOutUser() {
        document.getElementById('loginBtn').style.display = 'flex';
        document.getElementById('registerBtn').style.display = 'flex';
        document.getElementById('userMenu').style.display = 'none';
        document.getElementById('adminLink').style.display = 'none';

        // Update resume section
        this.updateResumeSection();
    }

    showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    hideModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}-circle"></i>
            <span>${message}</span>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 3000;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize the application
const app = new CareerConnectApp();