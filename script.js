
        const form = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const successAlert = document.getElementById('successAlert');
        const charCount = document.getElementById('charCount');

        // Email validation regex (RFC 5322 simplified)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Character counter for message
        messageInput.addEventListener('input', function() {
            const length = this.value.length;
            charCount.textContent = `${length} / 500 characters`;
            
            if (length > 500) {
                charCount.classList.add('warning');
            } else {
                charCount.classList.remove('warning');
            }
        });

        // Real-time validation on input
        nameInput.addEventListener('input', () => validateField(nameInput, 'name'));
        emailInput.addEventListener('input', () => validateField(emailInput, 'email'));
        messageInput.addEventListener('input', () => validateField(messageInput, 'message'));

        // Form submission handler
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Hide success alert if showing
            successAlert.classList.remove('show');

            // Validate all fields
            const isNameValid = validateField(nameInput, 'name');
            const isEmailValid = validateField(emailInput, 'email');
            const isMessageValid = validateField(messageInput, 'message');

            // If all valid, show success
            if (isNameValid && isEmailValid && isMessageValid) {
                showSuccess();
            }
        });

        function validateField(input, type) {
            const formGroup = input.parentElement;
            const errorElement = document.getElementById(`${type}Error`);
            const value = input.value.trim();

            // Clear previous states
            formGroup.classList.remove('error', 'success');
            errorElement.classList.remove('show');

            // Validation rules
            let isValid = true;
            let errorMessage = '';

            if (type === 'name') {
                if (value === '') {
                    isValid = false;
                    errorMessage = 'Name is required';
                } else if (value.length < 2) {
                    isValid = false;
                    errorMessage = 'Name must be at least 2 characters';
                } else if (value.length > 50) {
                    isValid = false;
                    errorMessage = 'Name must be less than 50 characters';
                } else if (!/^[a-zA-Z\s'-]+$/.test(value)) {
                    isValid = false;
                    errorMessage = 'Name can only contain letters, spaces, hyphens, and apostrophes';
                }
            }

            if (type === 'email') {
                if (value === '') {
                    isValid = false;
                    errorMessage = 'Email is required';
                } else if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                } else if (value.length > 100) {
                    isValid = false;
                    errorMessage = 'Email is too long';
                }
            }

            if (type === 'message') {
                if (value === '') {
                    isValid = false;
                    errorMessage = 'Message is required';
                } else if (value.length < 10) {
                    isValid = false;
                    errorMessage = 'Message must be at least 10 characters';
                } else if (value.length > 500) {
                    isValid = false;
                    errorMessage = 'Message must be less than 500 characters';
                }
            }

            // Show error or success state
            if (!isValid) {
                formGroup.classList.add('error');
                errorElement.textContent = errorMessage;
                errorElement.classList.add('show');
            } else {
                formGroup.classList.add('success');
            }

            return isValid;
        }

        function showSuccess() {
            // Show success message
            successAlert.classList.add('show');

            // Reset form
            form.reset();
            charCount.textContent = '0 / 500 characters';

            // Remove success states from form groups
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('success', 'error');
            });

            // Hide success message after 5 seconds
            setTimeout(() => {
                successAlert.classList.remove('show');
            }, 5000);

            // Scroll to top to show success message
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
  