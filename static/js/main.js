/*******************************
 * Personal Journal Web App JS  *
 * Interactive Functionality    *
 *******************************/

document.addEventListener('DOMContentLoaded', function() {
    // Clear Search Functionality
    const clearSearchBtn = document.getElementById('clearSearch');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            const searchInput = document.getElementById('search');
            const dateInput = document.getElementById('date');
            if (searchInput) searchInput.value = '';
            if (dateInput) dateInput.value = '';
            window.location.href = window.location.pathname;
        });
    }

    // Theme Toggle Setup
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Toggle theme
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'ri-moon-line' : 'ri-sun-line';
    }

    // Initialize animations for journal cards
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.journal-card').forEach(card => {
        observer.observe(card);
    });
    
    // Auto-dismiss alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(function(alert) {
        setTimeout(function() {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });
    
    // Add loading state to buttons on form submission
    const forms = document.querySelectorAll('form');
    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.classList.add('loading');
                submitButton.disabled = true;
            }
        });
    });
    
    // Character counter for textarea (if needed)
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(function(textarea) {
        // Add character counter functionality if desired
        textarea.addEventListener('input', function() {
            const maxLength = 5000; // Set a reasonable max length
            const currentLength = this.value.length;
            
            // Create or update character counter
            let counter = this.parentElement.querySelector('.char-counter');
            if (!counter) {
                counter = document.createElement('div');
                counter.className = 'char-counter form-text text-end mt-1';
                this.parentElement.appendChild(counter);
            }
            
            counter.textContent = `${currentLength} characters`;
            
            // Add warning class if approaching limit
            if (currentLength > maxLength * 0.9) {
                counter.classList.add('text-warning');
            } else {
                counter.classList.remove('text-warning');
            }
        });
    });
    
    // Smooth scrolling for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add confirmation dialog for delete actions (additional safety)
    const deleteForms = document.querySelectorAll('form[action*="delete"]');
    deleteForms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            if (!confirm('Are you sure you want to delete this journal entry? This action cannot be undone.')) {
                e.preventDefault();
            }
        });
    });
    
    // Auto-save functionality (optional feature)
    let autoSaveTimer;
    const journalTextarea = document.querySelector('textarea[name="content"]');
    if (journalTextarea) {
        journalTextarea.addEventListener('input', function() {
            clearTimeout(autoSaveTimer);
            autoSaveTimer = setTimeout(function() {
                // Here you could implement auto-save functionality
                console.log('Auto-save triggered');
                // You could save to localStorage or make an AJAX call
                localStorage.setItem('journal_draft', journalTextarea.value);
                showAutoSaveNotification();
            }, 3000); // Auto-save after 3 seconds of inactivity
        });
    }
    
    // Function to show auto-save notification
    function showAutoSaveNotification() {
        // Remove existing notification
        const existingNotification = document.querySelector('.auto-save-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create new notification
        const notification = document.createElement('div');
        notification.className = 'auto-save-notification position-fixed top-0 end-0 m-3 alert alert-info alert-sm';
        notification.style.zIndex = '1050';
        notification.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-circle me-1" viewBox="0 0 16 16">
                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                <path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"/>
            </svg>
            Draft saved
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 2 seconds
        setTimeout(function() {
            notification.remove();
        }, 2000);
    }
    
    // Restore draft functionality
    if (journalTextarea) {
        const savedDraft = localStorage.getItem('journal_draft');
        if (savedDraft && !journalTextarea.value) {
            journalTextarea.value = savedDraft;
            showDraftRestoredNotification();
        }
    }
    
    // Function to show draft restored notification
    function showDraftRestoredNotification() {
        const notification = document.createElement('div');
        notification.className = 'position-fixed top-0 start-50 translate-middle-x mt-3 alert alert-info alert-sm';
        notification.style.zIndex = '1050';
        notification.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-counterclockwise me-1" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2z"/>
                <path d="M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466"/>
            </svg>
            Previous draft restored
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(function() {
            notification.remove();
        }, 3000);
    }
    
    // Clear draft when form is successfully submitted
    const successAlerts = document.querySelectorAll('.alert-success');
    if (successAlerts.length > 0 && journalTextarea) {
        localStorage.removeItem('journal_draft');
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + S to save form
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            const activeForm = document.querySelector('form');
            if (activeForm) {
                const submitButton = activeForm.querySelector('button[type="submit"]');
                if (submitButton && !submitButton.disabled) {
                    activeForm.dispatchEvent(new Event('submit'));
                }
            }
        }
        
        // Escape key to go back
        if (e.key === 'Escape') {
            const backButton = document.querySelector('a[href*="index"]');
            if (backButton) {
                backButton.click();
            }
        }
    });
    
    console.log('Personal Journal Web App loaded successfully!');
});