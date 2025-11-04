// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Hamburger Menu Toggle ==========
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ========== Project Carousel ==========
    const carousel = document.getElementById('projectCarousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const carouselDots = document.getElementById('carouselDots');
    
    if (carousel) {
        const carouselItems = carousel.querySelectorAll('.carousel-item');
        let currentIndex = 0;

        // Create dots for carousel
        if (carouselDots && carouselItems.length > 0) {
            carouselItems.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.className = 'dot';
                if (index === 0) dot.classList.add('active');
                dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
                dot.addEventListener('click', () => goToSlide(index));
                carouselDots.appendChild(dot);
            });
        }

        // Function to show a specific slide
        function showSlide(index) {
            carouselItems.forEach((item, i) => {
                item.classList.remove('active');
                if (carouselDots) {
                    const dots = carouselDots.querySelectorAll('.dot');
                    if (dots[i]) {
                        dots[i].classList.remove('active');
                    }
                }
            });

            if (carouselItems[index]) {
                carouselItems[index].classList.add('active');
                if (carouselDots) {
                    const dots = carouselDots.querySelectorAll('.dot');
                    if (dots[index]) {
                        dots[index].classList.add('active');
                    }
                }
                currentIndex = index;
            }
        }

        // Function to go to a specific slide
        function goToSlide(index) {
            if (index >= 0 && index < carouselItems.length) {
                showSlide(index);
            }
        }

        // Previous button
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                const newIndex = currentIndex === 0 ? carouselItems.length - 1 : currentIndex - 1;
                showSlide(newIndex);
            });
        }

        // Next button
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                const newIndex = currentIndex === carouselItems.length - 1 ? 0 : currentIndex + 1;
                showSlide(newIndex);
            });
        }

        // Auto-play carousel (optional - uncomment to enable)
        // let autoPlayInterval = setInterval(() => {
        //     const newIndex = currentIndex === carouselItems.length - 1 ? 0 : currentIndex + 1;
        //     showSlide(newIndex);
        // }, 5000);

        // Pause auto-play on hover
        // if (carousel) {
        //     carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        //     carousel.addEventListener('mouseleave', () => {
        //         autoPlayInterval = setInterval(() => {
        //             const newIndex = currentIndex === carouselItems.length - 1 ? 0 : currentIndex + 1;
        //             showSlide(newIndex);
        //         }, 5000);
        //     });
        // }

        // Keyboard navigation for carousel
        document.addEventListener('keydown', function(event) {
            if (carousel && carousel.contains(document.activeElement) || 
                (prevBtn && prevBtn.contains(document.activeElement)) ||
                (nextBtn && nextBtn.contains(document.activeElement))) {
                if (event.key === 'ArrowLeft' && prevBtn) {
                    prevBtn.click();
                } else if (event.key === 'ArrowRight' && nextBtn) {
                    nextBtn.click();
                }
            }
        });
    }

    // ========== Contact Form Validation ==========
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const formSuccess = document.getElementById('formSuccess');

        // Real-time validation
        function validateName() {
            const name = nameInput.value.trim();
            const errorElement = document.getElementById('name-error');
            
            if (name === '') {
                showError(nameInput, errorElement, 'Name is required');
                return false;
            } else if (name.length < 2) {
                showError(nameInput, errorElement, 'Name must be at least 2 characters');
                return false;
            } else {
                clearError(nameInput, errorElement);
                return true;
            }
        }

        function validateEmail() {
            const email = emailInput.value.trim();
            const errorElement = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email === '') {
                showError(emailInput, errorElement, 'Email is required');
                return false;
            } else if (!emailRegex.test(email)) {
                showError(emailInput, errorElement, 'Please enter a valid email address');
                return false;
            } else {
                clearError(emailInput, errorElement);
                return true;
            }
        }

        function validateSubject() {
            const subject = subjectInput.value.trim();
            const errorElement = document.getElementById('subject-error');
            
            if (subject === '') {
                showError(subjectInput, errorElement, 'Subject is required');
                return false;
            } else if (subject.length < 3) {
                showError(subjectInput, errorElement, 'Subject must be at least 3 characters');
                return false;
            } else {
                clearError(subjectInput, errorElement);
                return true;
            }
        }

        function validateMessage() {
            const message = messageInput.value.trim();
            const errorElement = document.getElementById('message-error');
            
            if (message === '') {
                showError(messageInput, errorElement, 'Message is required');
                return false;
            } else if (message.length < 10) {
                showError(messageInput, errorElement, 'Message must be at least 10 characters');
                return false;
            } else {
                clearError(messageInput, errorElement);
                return true;
            }
        }

        function showError(input, errorElement, message) {
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.style.display = 'block';
            }
            input.setAttribute('aria-invalid', 'true');
            input.style.borderColor = '#ff4444';
        }

        function clearError(input, errorElement) {
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.style.display = 'none';
            }
            input.setAttribute('aria-invalid', 'false');
            input.style.borderColor = '#ffd700';
        }

        // Add event listeners for real-time validation
        if (nameInput) {
            nameInput.addEventListener('blur', validateName);
            nameInput.addEventListener('input', function() {
                if (nameInput.value.trim() !== '') {
                    validateName();
                }
            });
        }

        if (emailInput) {
            emailInput.addEventListener('blur', validateEmail);
            emailInput.addEventListener('input', function() {
                if (emailInput.value.trim() !== '') {
                    validateEmail();
                }
            });
        }

        if (subjectInput) {
            subjectInput.addEventListener('blur', validateSubject);
            subjectInput.addEventListener('input', function() {
                if (subjectInput.value.trim() !== '') {
                    validateSubject();
                }
            });
        }

        if (messageInput) {
            messageInput.addEventListener('blur', validateMessage);
            messageInput.addEventListener('input', function() {
                if (messageInput.value.trim() !== '') {
                    validateMessage();
                }
            });
        }

        // Form submission
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Validate all fields
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isSubjectValid = validateSubject();
            const isMessageValid = validateMessage();

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Show success message
                if (formSuccess) {
                    formSuccess.textContent = 'Thank you! Your message has been sent successfully.';
                    formSuccess.classList.add('show');
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        formSuccess.classList.remove('show');
                    }, 5000);

                    // Scroll to success message
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }

                // In a real application, you would send the form data to a server here
                // Example: fetch('/api/contact', { method: 'POST', body: formData });
            } else {
                // Focus on first invalid field
                if (!isNameValid && nameInput) {
                    nameInput.focus();
                } else if (!isEmailValid && emailInput) {
                    emailInput.focus();
                } else if (!isSubjectValid && subjectInput) {
                    subjectInput.focus();
                } else if (!isMessageValid && messageInput) {
                    messageInput.focus();
                }
            }
        });
    }

    // ========== Smooth Scrolling ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ========== Animate Skill Bars on Scroll ==========
    const skillBars = document.querySelectorAll('.skill-progress');
    
    if (skillBars.length > 0) {
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const width = progressBar.style.width;
                    progressBar.style.width = '0%';
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 100);
                    observer.unobserve(progressBar);
                }
            });
        }, observerOptions);

        skillBars.forEach(bar => {
            bar.style.width = '0%';
            observer.observe(bar);
        });
    }

    // ========== Add Fade-in Animation on Scroll ==========
    const fadeElements = document.querySelectorAll('.link-card, .project-card, .interest-card, .skill-item, .timeline-item');
    
    if (fadeElements.length > 0) {
        const fadeObserver = new IntersectionObserver(function(entries) {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            fadeObserver.observe(element);
        });
    }

    // ========== Keyboard Navigation Enhancement ==========
    // Improve keyboard navigation for interactive elements
    document.querySelectorAll('button, a, input, textarea').forEach(element => {
        element.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                if (this.tagName === 'BUTTON' || (this.tagName === 'A' && this.getAttribute('role') === 'button')) {
                    event.preventDefault();
                    this.click();
                }
            }
        });
    });
});
