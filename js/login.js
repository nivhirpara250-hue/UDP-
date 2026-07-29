document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    const socialButtons = document.querySelectorAll('.social-btn');

    tabButtons.forEach((button) => {
        button.addEventListener('click', () => {
            tabButtons.forEach((btn) => btn.classList.remove('active'));
            tabContents.forEach((content) => content.classList.remove('active'));
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            const target = document.getElementById(tabId);
            if (target) target.classList.add('active');
        });
    });

    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    });

    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(loadingOverlay);

    function showLoading() {
        loadingOverlay.classList.add('active');
    }

    function hideLoading() {
        loadingOverlay.classList.remove('active');
    }

    function validateIdentifier(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;
        return emailRegex.test(value) || phoneRegex.test(value);
    }

    function showNotification(message, type = 'info') {
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideIn 0.5s ease-out forwards';
        }, 10);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease-in forwards';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const identifier = this.querySelector('input[type="text"]').value.trim();
            const password = this.querySelectorAll('input[type="password"]')[0].value;
            const rememberMe = this.querySelector('input[type="checkbox"]').checked;

            if (!identifier || !password) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            if (!validateIdentifier(identifier)) {
                showNotification('Please enter a valid email or phone number', 'error');
                return;
            }

            showLoading();
            setTimeout(() => {
                hideLoading();
                if (rememberMe) {
                    localStorage.setItem('rememberedEmail', identifier);
                } else {
                    localStorage.removeItem('rememberedEmail');
                }
                showNotification('Login successful!', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            }, 1200);
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const identifier = this.querySelector('input[type="text"]').value.trim();
            const password = this.querySelectorAll('input[type="password"]')[0].value;
            const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
            const terms = this.querySelector('input[type="checkbox"]').checked;

            if (!identifier || !password || !confirmPassword) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            if (!validateIdentifier(identifier)) {
                showNotification('Please enter a valid email or phone number', 'error');
                return;
            }

            if (password.length < 8) {
                showNotification('Password must be at least 8 characters long', 'error');
                return;
            }

            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }

            if (!terms) {
                showNotification('Please accept the terms and conditions', 'error');
                return;
            }

            showLoading();
            setTimeout(() => {
                hideLoading();
                showNotification('Registration successful!', 'success');
                setTimeout(() => {
                    document.querySelector('[data-tab="login-tab"]').click();
                }, 1000);
            }, 1200);
        });
    }

    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.classList.contains('google') ? 'Google' : 'Facebook';
            showLoading();
            setTimeout(() => {
                hideLoading();
                showNotification(`${platform} login processing...`, 'info');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            }, 1200);
        });
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        @keyframes ripple {
            0% {
                width: 0;
                height: 0;
                opacity: 0.5;
            }
            100% {
                width: 500px;
                height: 500px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Check for remembered email
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail && loginForm) {
        const identifierInput = loginForm.querySelector('input[type="text"]');
        const rememberCheckbox = loginForm.querySelector('input[type="checkbox"]');
        if (identifierInput) identifierInput.value = rememberedEmail;
        if (rememberCheckbox) rememberCheckbox.checked = true;
    }

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.login-btn, .social-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Only add ripple to direct clicks, not form submissions
            if (e.target === this) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = document.createElement('span');
                ripple.style.position = 'absolute';
                ripple.style.width = '0';
                ripple.style.height = '0';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.4)';
                ripple.style.transform = 'translate(-50%, -50%)';
                ripple.style.left = `${x}px`;
                ripple.style.top = `${y}px`;
                ripple.style.animation = 'ripple 0.6s linear';
                
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
        });
    });

    // Add input validation as you type
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            validateInput(this);
        });
        
        input.addEventListener('blur', function() {
            validateInput(this, true);
        });
    });
    
    function validateInput(input, showError = false) {
        const type = input.getAttribute('type');
        let isValid = true;
        
        // Reset style
        input.style.borderColor = '#ddd';
        
        if (input.value.trim() === '') {
            if (showError && input.hasAttribute('required')) {
                input.style.borderColor = '#f44336';
                isValid = false;
            }
        } else {
            switch (type) {
                case 'email':
                    if (!validateEmail(input.value)) {
                        input.style.borderColor = '#f44336';
                        isValid = false;
                    } else {
                        input.style.borderColor = '#4CAF50';
                    }
                    break;
                case 'tel':
                    if (!validatePhone(input.value)) {
                        input.style.borderColor = '#f44336';
                        isValid = false;
                    } else {
                        input.style.borderColor = '#4CAF50';
                    }
                    break;
                case 'password':
                    const form = input.closest('form');
                    if (form.id === 'register-form') {
                        if (input.value.length < 8) {
                            input.style.borderColor = '#f44336';
                            isValid = false;
                        } else {
                            input.style.borderColor = '#4CAF50';
                        }
                        
                        // Check if passwords match in registration form
                        const passwords = form.querySelectorAll('input[type="password"]');
                        if (passwords.length > 1 && passwords[0].value !== passwords[1].value) {
                            passwords[1].style.borderColor = '#f44336';
                        }
                    }
                    break;
                default:
                    if (input.value.trim() !== '') {
                        input.style.borderColor = '#4CAF50';
                    }
            }
        }
        
        return isValid;
    }

    // Close Login/Register Container
    const closeBtn = document.getElementById('close-login');
    const loginContainer = document.querySelector('.login-container');

    // Close button functionality for mobile view
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.history.back(); // Redirect to the previous page
        });
    }
});