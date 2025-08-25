class AgeCalculatorApp {
    constructor() {
        this.initializeElements();
        this.attachEventListeners();
        this.loadBlogs();
        this.checkCookieConsent();
        this.setDefaultCurrentDate();
    }

    initializeElements() {
        // Navigation elements
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('.section');

        // Form elements
        this.ageForm = document.getElementById('ageForm');
        this.birthDateInput = document.getElementById('birthDate');
        this.resetBtn = document.getElementById('resetBtn');

        // Result elements
        this.resultsSection = document.getElementById('resultsSection');
        this.mainAgeDisplay = document.getElementById('mainAge');
        this.yearsDisplay = document.getElementById('years');
        this.monthsDisplay = document.getElementById('months');
        this.daysDisplay = document.getElementById('days');
        this.hoursDisplay = document.getElementById('hours');
        this.minutesDisplay = document.getElementById('minutes');

        // Blog elements
        this.blogForm = document.getElementById('blogForm');
        this.blogTitleInput = document.getElementById('blogTitle');
        this.blogContentInput = document.getElementById('blogContent');
        this.blogList = document.getElementById('blogList');

        // Cookie banner elements
        this.cookieBanner = document.getElementById('cookieBanner');
        this.acceptCookiesBtn = document.getElementById('acceptCookies');

        // Toast notification
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toastMessage');

        // Current calculation result
        this.currentResult = null;
    }

    attachEventListeners() {
        // Navigation
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Age calculator
        this.ageForm.addEventListener('submit', (e) => this.handleAgeCalculation(e));
        this.resetBtn.addEventListener('click', () => this.resetAgeForm());

        // Blog system
        this.blogForm.addEventListener('submit', (e) => this.handleBlogSubmission(e));

        // Cookie consent
        this.acceptCookiesBtn.addEventListener('click', () => this.acceptCookies());

        // Input validation
        this.birthDateInput.addEventListener('input', () => this.validateBirthDate());
    }

    // Navigation System
    handleNavigation(e) {
        e.preventDefault();
        const targetSection = e.target.getAttribute('data-section');
        this.showSection(targetSection);
        
        // Update active nav link
        this.navLinks.forEach(link => link.classList.remove('active'));
        e.target.classList.add('active');
    }

    showSection(sectionId) {
        // Hide all sections
        this.sections.forEach(section => section.classList.remove('active'));
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    // Age Calculator System
    handleAgeCalculation(e) {
        e.preventDefault();
        
        if (!this.validateInputs()) {
            return;
        }

        const birthDate = new Date(this.birthDateInput.value);
        const currentDate = new Date();

        this.calculateAge(birthDate, currentDate);
    }

    calculateAge(birthDate, currentDate) {
        const result = this.getDetailedAge(birthDate, currentDate);
        this.currentResult = result;
        this.displayResults(result);
        this.showResultsSection();
    }

    getDetailedAge(birthDate, currentDate) {
        // Calculate exact age
        let years = currentDate.getFullYear() - birthDate.getFullYear();
        let months = currentDate.getMonth() - birthDate.getMonth();
        let days = currentDate.getDate() - birthDate.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
            days += lastMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        // Calculate remaining hours and minutes for the current day
        const hours = currentDate.getHours() - birthDate.getHours();
        const minutes = currentDate.getMinutes() - birthDate.getMinutes();

        return {
            years,
            months,
            days,
            hours: Math.abs(hours),
            minutes: Math.abs(minutes),
            birthDate: birthDate.toDateString(),
            currentDate: currentDate.toDateString()
        };
    }

    // Blog System
    handleBlogSubmission(e) {
        e.preventDefault();
        
        const title = this.blogTitleInput.value.trim();
        const content = this.blogContentInput.value.trim();

        if (!title || !content) {
            this.showToast('Please fill in both title and content.', 'error');
            return;
        }

        const blog = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString()
        };

        this.addBlog(blog);
        this.blogForm.reset();
        this.showToast('Blog post added successfully!');
    }

    addBlog(blog) {
        // Get existing blogs from localStorage
        const blogs = this.getBlogsFromStorage();
        
        // Add new blog to the beginning
        blogs.unshift(blog);
        
        // Save to localStorage
        localStorage.setItem('ageCalculatorBlogs', JSON.stringify(blogs));
        
        // Refresh the blog list display
        this.displayBlogs();
    }

    deleteBlog(blogId) {
        if (confirm('Are you sure you want to delete this blog post?')) {
            // Get existing blogs from localStorage
            const blogs = this.getBlogsFromStorage();
            
            // Filter out the blog with matching ID
            const filteredBlogs = blogs.filter(blog => blog.id !== blogId);
            
            // Save updated list to localStorage
            localStorage.setItem('ageCalculatorBlogs', JSON.stringify(filteredBlogs));
            
            // Refresh the blog list display
            this.displayBlogs();
            
            this.showToast('Blog post deleted successfully!');
        }
    }

    // Cookie Consent System
    checkCookieConsent() {
        const cookieAccepted = localStorage.getItem('cookieConsent');
        
        if (!cookieAccepted) {
            this.cookieBanner.classList.remove('hidden');
        }
    }

    acceptCookies() {
        localStorage.setItem('cookieConsent', 'true');
        this.cookieBanner.classList.add('hidden');
        this.showToast('Cookie preferences saved!');
    }

    // Toast Notification System
    showToast(message, type = 'success') {
        this.toastMessage.textContent = message;
        this.toast.className = `toast ${type}`;
        this.toast.classList.remove('hidden');
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            this.toast.classList.add('hidden');
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new AgeCalculatorApp();
    UIEnhancements.init();
    
    // Add loading animation to page
    document.body.classList.add('loading');
    
    // Remove loading animation after a short delay
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 500);
});

// More functionality...