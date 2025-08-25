class AgeCalculator {
    constructor() {
        this.initializeElements();
        this.attachEventListeners();
        this.initializeAnimations();
        this.setDefaultCurrentDate();
    }

    initializeElements() {
        // Form elements
        this.ageForm = document.getElementById('ageForm');
        this.birthDateInput = document.getElementById('birthDate');
        this.currentDateInput = document.getElementById('currentDate');
        this.resetBtn = document.getElementById('resetBtn');
        this.shareBtn = document.getElementById('shareBtn');

        // Result elements
        this.resultsSection = document.getElementById('resultsSection');
        this.mainAgeDisplay = document.getElementById('mainAge');
        this.yearsDisplay = document.getElementById('years');
        this.monthsDisplay = document.getElementById('months');
        this.daysDisplay = document.getElementById('days');
        this.hoursDisplay = document.getElementById('hours');
        this.minutesDisplay = document.getElementById('minutes');
        this.totalDaysDisplay = document.getElementById('totalDays');
        this.totalHoursDisplay = document.getElementById('totalHours');
        this.totalMinutesDisplay = document.getElementById('totalMinutes');

        // Toast notification
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toastMessage');

        // Current calculation result
        this.currentResult = null;
    }

    attachEventListeners() {
        this.ageForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        this.resetBtn.addEventListener('click', () => this.resetForm());
        this.shareBtn.addEventListener('click', () => this.shareResults());

        // Add input validation
        this.birthDateInput.addEventListener('input', () => this.validateBirthDate());
        this.currentDateInput.addEventListener('input', () => this.validateCurrentDate());

        // Add smooth scroll for navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
    }

    initializeAnimations() {
        // Observe elements for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);

        // Observe animated elements
        document.querySelectorAll('.fade-in, .slide-up').forEach(el => {
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });
    }

    setDefaultCurrentDate() {
        // Set current date as default
        const today = new Date().toISOString().split('T')[0];
        this.currentDateInput.value = today;
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        if (!this.validateInputs()) {
            return;
        }

        const birthDate = new Date(this.birthDateInput.value);
        const currentDate = this.currentDateInput.value ? 
            new Date(this.currentDateInput.value) : 
            new Date();

        this.calculateAge(birthDate, currentDate);
    }

    validateInputs() {
        const birthDate = new Date(this.birthDateInput.value);
        const currentDate = this.currentDateInput.value ? 
            new Date(this.currentDateInput.value) : 
            new Date();

        // Check if birth date is provided
        if (!this.birthDateInput.value) {
            this.showError('Please enter your birth date.');
            this.birthDateInput.focus();
            return false;
        }

        // Check if birth date is in the future
        if (birthDate > currentDate) {
            this.showError('Birth date cannot be in the future.');
            this.birthDateInput.focus();
            return false;
        }

        // Check if birth date is too far in the past (reasonable limit)
        const minDate = new Date();
        minDate.setFullYear(minDate.getFullYear() - 150);
        if (birthDate < minDate) {
            this.showError('Please enter a valid birth date.');
            this.birthDateInput.focus();
            return false;
        }

        return true;
    }

    validateBirthDate() {
        const birthDate = new Date(this.birthDateInput.value);
        const currentDate = this.currentDateInput.value ? 
            new Date(this.currentDateInput.value) : 
            new Date();

        if (this.birthDateInput.value && birthDate > currentDate) {
            this.birthDateInput.setCustomValidity('Birth date cannot be in the future');
        } else {
            this.birthDateInput.setCustomValidity('');
        }
    }

    validateCurrentDate() {
        const birthDate = new Date(this.birthDateInput.value);
        const currentDate = new Date(this.currentDateInput.value);

        if (this.currentDateInput.value && this.birthDateInput.value && currentDate < birthDate) {
            this.currentDateInput.setCustomValidity('Current date cannot be before birth date');
        } else {
            this.currentDateInput.setCustomValidity('');
        }
    }

    calculateAge(birthDate, currentDate) {
        const result = this.getDetailedAge(birthDate, currentDate);
        this.currentResult = result;
        this.displayResults(result);
        this.showResultsSection();
    }

    getDetailedAge(birthDate, currentDate) {
        const totalMs = currentDate.getTime() - birthDate.getTime();
        
        // Calculate total units
        const totalMinutes = Math.floor(totalMs / (1000 * 60));
        const totalHours = Math.floor(totalMs / (1000 * 60 * 60));
        const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24));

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
            totalDays,
            totalHours,
            totalMinutes,
            birthDate: birthDate.toDateString(),
            currentDate: currentDate.toDateString()
        };
    }

    displayResults(result) {
        // Animate numbers counting up
        this.animateValue(this.mainAgeDisplay, 0, result.years, 1000);
        this.animateValue(this.yearsDisplay, 0, result.years, 800);
        this.animateValue(this.monthsDisplay, 0, result.months, 900);
        this.animateValue(this.daysDisplay, 0, result.days, 1000);
        this.animateValue(this.hoursDisplay, 0, result.hours, 1100);
        this.animateValue(this.minutesDisplay, 0, result.minutes, 1200);

        // Display totals with formatting
        setTimeout(() => {
            this.animateValue(this.totalDaysDisplay, 0, result.totalDays, 600);
            this.animateValue(this.totalHoursDisplay, 0, result.totalHours, 700);
            this.animateValue(this.totalMinutesDisplay, 0, result.totalMinutes, 800);
        }, 500);
    }

    animateValue(element, start, end, duration) {
        const startTime = performance.now();
        const startValue = start;
        const endValue = end;

        const updateValue = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (endValue - startValue) * easeOutQuart);
            
            element.textContent = this.formatNumber(currentValue);

            if (progress < 1) {
                requestAnimationFrame(updateValue);
            }
        };

        requestAnimationFrame(updateValue);
    }

    formatNumber(num) {
        return num.toLocaleString();
    }

    showResultsSection() {
        this.resultsSection.classList.remove('hidden');
        
        // Scroll to results with smooth animation
        setTimeout(() => {
            this.resultsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 300);
    }

    resetForm() {
        // Add loading animation to reset button
        this.resetBtn.classList.add('loading');
        
        setTimeout(() => {
            this.ageForm.reset();
            this.setDefaultCurrentDate();
            this.resultsSection.classList.add('hidden');
            this.currentResult = null;
            this.resetBtn.classList.remove('loading');
            
            // Clear any validation messages
            this.birthDateInput.setCustomValidity('');
            this.currentDateInput.setCustomValidity('');
            
            // Focus on birth date input
            this.birthDateInput.focus();
        }, 300);
    }

    shareResults() {
        if (!this.currentResult) {
            this.showToast('No results to share!', 'error');
            return;
        }

        const shareText = this.generateShareText(this.currentResult);
        
        // Try to use Web Share API first
        if (navigator.share) {
            navigator.share({
                title: 'My Age Calculation',
                text: shareText,
                url: window.location.href
            }).catch(() => {
                // Fallback to clipboard
                this.copyToClipboard(shareText);
            });
        } else {
            // Fallback to clipboard
            this.copyToClipboard(shareText);
        }
    }

    generateShareText(result) {
        return `🎂 My Age Calculation:
📅 ${result.years} years, ${result.months} months, ${result.days} days
⏰ ${result.hours} hours, ${result.minutes} minutes
📊 Total: ${this.formatNumber(result.totalDays)} days | ${this.formatNumber(result.totalHours)} hours | ${this.formatNumber(result.totalMinutes)} minutes

Calculated with Age Calculator Pro! 🚀`;
    }

    copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                this.showToast('Age calculation copied to clipboard!');
            }).catch(() => {
                this.fallbackCopyToClipboard(text);
            });
        } else {
            this.fallbackCopyToClipboard(text);
        }
    }

    fallbackCopyToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showToast('Age calculation copied to clipboard!');
        } catch (err) {
            this.showToast('Unable to copy to clipboard', 'error');
        }
        
        document.body.removeChild(textArea);
    }

    showToast(message, type = 'success') {
        this.toastMessage.textContent = message;
        this.toast.className = `toast ${type}`;
        this.toast.classList.remove('hidden');
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            this.toast.classList.add('hidden');
        }, 3000);
    }

    showError(message) {
        this.showToast(message, 'error');
    }

    handleNavClick(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

// Utility functions for enhanced UX
class UIEnhancements {
    static init() {
        this.addScrollEffects();
        this.addParallaxEffect();
        this.addKeyboardShortcuts();
    }

    static addScrollEffects() {
        let lastScrollTop = 0;
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Hide/show header on scroll
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }

    static addParallaxEffect() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    static addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter to calculate
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                const form = document.getElementById('ageForm');
                form.dispatchEvent(new Event('submit'));
            }
            
            // Escape to reset
            if (e.key === 'Escape') {
                const resetBtn = document.getElementById('resetBtn');
                if (resetBtn) {
                    resetBtn.click();
                }
            }
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AgeCalculator();
    UIEnhancements.init();
    
    // Add loading animation to page
    document.body.classList.add('loading');
    
    // Remove loading animation after a short delay
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 500);
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Service Worker registration for better performance (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Note: Service worker file would need to be created separately
        // This is just a placeholder for future enhancement
        console.log('Age Calculator loaded successfully!');
    });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AgeCalculator, UIEnhancements };
}
