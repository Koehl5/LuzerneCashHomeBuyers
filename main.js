document.addEventListener('DOMContentLoaded', () => {
    // 1. Set current year in footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 4. Form Submission Handling
    const form = document.getElementById('offerForm');
    const formSuccess = document.getElementById('formSuccess');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(form);
            
            // Security: Check honeypot
            if (formData.get('website_url')) {
                console.warn('Bot detected via honeypot.');
                form.style.display = 'none';
                if (formSuccess) formSuccess.classList.remove('hidden');
                return;
            }

            // Security: Basic sanitization
            const data = {};
            formData.forEach((value, key) => {
                if (key !== 'website_url') {
                    // Remove any potential script tags or HTML
                    data[key] = value.replace(/<[^>]*>?/gm, '').trim();
                }
            });

            fetch('https://formsubmit.co/ajax/luzernehomebuyer@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(data => {
                form.style.display = 'none';
                if (formSuccess) {
                    formSuccess.classList.remove('hidden');
                }
            })
            .catch(error => {
                console.error('Error submitting form:', error);
                submitBtn.textContent = 'Error - Try Again';
                submitBtn.disabled = false;
                alert('There was an error submitting the form. Please try again.');
            });
        });
    }
    // 5. Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
