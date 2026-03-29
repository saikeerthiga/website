document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate');
    animatedElements.forEach(el => observer.observe(el));

    // --- Form Handling & WhatsApp Integration ---
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const phoneNumber = "916383888298"; // Country code 91 + Indian mobile number

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            const whatsappText = `Hi Sai! I'm interested in working with you.\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}`;
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappText)}`;
            
            window.open(whatsappUrl, '_blank');
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Opening WhatsApp...';
            submitBtn.disabled = true;

            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'none';
                formSuccess.classList.remove('hidden');
                
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                    contactForm.style.display = 'block';
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 5000);
            }, 1000);
        });
    }

    const feedbackForm = document.getElementById('feedbackForm');
    const feedbackList = document.getElementById('feedbackList');

    // Function to render feedbacks from localStorage
    function renderFeedbacks() {
        if (!feedbackList) return;
        
        const feedbacks = JSON.parse(localStorage.getItem('clientFeedbacks') || '[]');
        feedbackList.innerHTML = ''; // Clear current
        
        if (feedbacks.length === 0) {
            feedbackList.innerHTML = `
                <div class="testimonial-card glassmorphism" style="border: 2px dashed var(--glass-border); display: flex; align-items: center; justify-content: center; text-align: center; padding: 4rem 2rem; min-height: 250px; grid-column: 1 / -1;">
                    <div>
                        <div style="font-size: 3rem; margin-bottom: 1rem;">✨</div>
                        <h4 style="color: var(--text-main);">No feedback yet</h4>
                        <p class="text-muted" style="color: var(--text-muted);">Be the first to leave a review!</p>
                    </div>
                </div>
            `;
            return;
        }

        // Reverse to show newest first
        [...feedbacks].reverse().forEach(fb => {
            const card = document.createElement('div');
            card.className = 'testimonial-card glassmorphism animate fade-in-up visible';
            card.style.padding = '2rem';
            card.style.borderRadius = '12px';
            card.style.border = '1px solid var(--glass-border)';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';
            card.style.justifyContent = 'space-between';
            
            card.innerHTML = `
                <div>
                    <div style="font-size: 2rem; margin-bottom: 1rem; color: var(--primary-color);">❝</div>
                    <p style="margin-bottom: 1.5rem; color: var(--text-main); font-style: italic;">"${fb.message}"</p>
                </div>
                <div style="display: flex; align-items: center; margin-top: auto;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary-color); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; margin-right: 1rem; flex-shrink: 0;">
                        ${fb.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h4 style="margin: 0; color: var(--text-main); font-size: 1.1rem;">${fb.name}</h4>
                        <small style="color: var(--text-muted);">${new Date(fb.date).toLocaleDateString()}</small>
                    </div>
                </div>
            `;
            feedbackList.appendChild(card);
        });
    }
    
    // Initial render
    renderFeedbacks();

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const nameInput = document.getElementById('feedbackName');
            const messageInput = document.getElementById('feedbackMessage');
            const submitBtn = feedbackForm.querySelector('button[type="submit"]');
            
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Posting...';
            submitBtn.disabled = true;

            const newFeedback = {
                name: nameInput.value,
                message: messageInput.value,
                date: new Date().toISOString()
            };

            const feedbacks = JSON.parse(localStorage.getItem('clientFeedbacks') || '[]');
            feedbacks.push(newFeedback);
            localStorage.setItem('clientFeedbacks', JSON.stringify(feedbacks));

            setTimeout(() => {
                feedbackForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Re-render the list immediately
                renderFeedbacks();
            }, 600);
        });
    }

    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const iconSun = document.querySelector('.icon-sun');
    const iconMoon = document.querySelector('.icon-moon');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        iconSun.classList.add('hidden');
        iconMoon.classList.remove('hidden');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                iconSun.classList.remove('hidden');
                iconMoon.classList.add('hidden');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                iconSun.classList.add('hidden');
                iconMoon.classList.remove('hidden');
            }
        });
    }

    // --- Pricing Calculator ---
    const pageCountSlider = document.getElementById('page-count');
    const pageDisplay = document.getElementById('page-display');
    const calcSeo = document.getElementById('calc-seo');
    const calcCms = document.getElementById('calc-cms');
    const calcEcommerce = document.getElementById('calc-ecommerce');
    const totalCostDisplay = document.getElementById('total-cost');
    const messageInput = document.getElementById('message');
    const bookCalculatorBtn = document.getElementById('book-calculator-btn');

    function calculateTotal() {
        const pages = parseInt(pageCountSlider.value);
        let baseCost = 1000;
        let extraPagesCost = (pages > 1) ? (pages - 1) * 500 : 0;
        
        let addonsCost = 0;
        if (calcSeo.checked) addonsCost += parseInt(calcSeo.value);
        if (calcCms.checked) addonsCost += parseInt(calcCms.value);
        if (calcEcommerce.checked) addonsCost += parseInt(calcEcommerce.value);

        const total = baseCost + extraPagesCost + addonsCost;
        totalCostDisplay.textContent = total;
        pageDisplay.textContent = pages;
    }

    if (pageCountSlider) {
        pageCountSlider.addEventListener('input', calculateTotal);
        calcSeo.addEventListener('change', calculateTotal);
        calcCms.addEventListener('change', calculateTotal);
        calcEcommerce.addEventListener('change', calculateTotal);
        
        // Auto-fill form when booking via calculator
        if (bookCalculatorBtn) {
            bookCalculatorBtn.addEventListener('click', () => {
                const total = totalCostDisplay.textContent;
                messageInput.value = `Hi, I'm interested in a ${pageCountSlider.value}-page website. \nSelected Add-ons: \n- SEO: ${calcSeo.checked ? 'Yes' : 'No'} \n- CMS: ${calcCms.checked ? 'Yes' : 'No'} \n- E-commerce: ${calcEcommerce.checked ? 'Yes' : 'No'} \nEstimated Budget: ₹${total}`;
            });
        }
    }

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all items
            faqItems.forEach(faq => faq.classList.remove('active'));
            // Open clicked item if it wasn't already open
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

});
