// Shared JavaScript for Online Courses Clone

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 2. Active Link Highlighting
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Simple path matching for local files (e.g. index.html)
        if (href && (currentPath.endsWith(href) || (href === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('index.html'))))) {
            link.classList.add('text-brand-orange');
            link.classList.remove('text-white', 'text-[#ecf0f2]', 'text-slate-700', 'text-orange-500');
        }
    });

    // Active sub-menu highlighting
    const submenuLinks = document.querySelectorAll('.submenu-link');
    submenuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.endsWith(href)) {
            link.classList.add('text-brand-orange', 'bg-slate-800/50');
            const parentGroup = link.closest('.group');
            if (parentGroup) {
                const parentBtn = parentGroup.querySelector('.dropdown-parent');
                if (parentBtn) {
                    parentBtn.classList.add('text-brand-orange');
                    parentBtn.classList.remove('text-[#ecf0f2]');
                }
            }
        }
    });

    // Mobile dropdown toggle accordion
    const mobileDropdownBtns = document.querySelectorAll('.mobile-dropdown-btn');
    mobileDropdownBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const icon = btn.querySelector('i');
            
            if (content) {
                content.classList.toggle('hidden');
            }
            if (icon) {
                icon.classList.toggle('rotate-180');
            }
        });
    });

    // Mobile sub-menu active highlighting
    const mobileSubmenuLinks = document.querySelectorAll('.mobile-dropdown-content a');
    mobileSubmenuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.endsWith(href)) {
            link.classList.add('text-brand-orange', 'font-semibold');
            link.classList.remove('text-slate-400');
            const contentBlock = link.closest('.mobile-dropdown-content');
            if (contentBlock) {
                contentBlock.classList.remove('hidden');
                const parentBtn = contentBlock.previousElementSibling;
                if (parentBtn) {
                    parentBtn.classList.add('text-brand-orange');
                    parentBtn.classList.remove('text-[#ecf0f2]');
                    const icon = parentBtn.querySelector('i');
                    if (icon) {
                        icon.classList.add('rotate-180');
                    }
                }
            }
        }
    });

    // 3. FAQ / Curriculum Accordions
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.accordion-icon');
            
            // Toggle visibility of the answer/content block
            if (content) {
                content.classList.toggle('hidden');
                
                // Toggle accessibility attributes
                const isExpanded = !content.classList.contains('hidden');
                header.setAttribute('aria-expanded', isExpanded.toString());
            }
            
            // Rotate the icon if present
            if (icon) {
                icon.classList.toggle('rotate-180');
            }
        });
    });

    // 4. Contact Form Validation and Mock Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate basic inputs
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');
            
            let isValid = true;
            
            if (nameInput && !nameInput.value.trim()) {
                showFieldError(nameInput, 'Name is required');
                isValid = false;
            } else if (nameInput) {
                clearFieldError(nameInput);
            }
            
            if (emailInput && (!emailInput.value.trim() || !validateEmail(emailInput.value))) {
                showFieldError(emailInput, 'Enter a valid email address');
                isValid = false;
            } else if (emailInput) {
                clearFieldError(emailInput);
            }
            
            if (messageInput && !messageInput.value.trim()) {
                showFieldError(messageInput, 'Message is required');
                isValid = false;
            } else if (messageInput) {
                clearFieldError(messageInput);
            }
            
            if (isValid) {
                // Mock success message
                const formStatus = document.getElementById('form-status');
                if (formStatus) {
                    formStatus.innerHTML = `
                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg flex items-center space-x-3 mb-6 animate-pulse">
                            <i className="fas fa-check-circle text-emerald-600 text-xl"></i>
                            <div>
                                <p className="font-semibold">Message sent successfully!</p>
                                <p className="text-sm text-emerald-700">Thank you for reaching out. We will get back to you soon.</p>
                            </div>
                        </div>
                    `;
                }
                contactForm.reset();
            }
        });
    }

    // 5. Newsletter subscription
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value.trim()) {
                const statusContainer = document.getElementById('newsletter-status') || newsletterForm.parentElement;
                const originalContent = statusContainer.innerHTML;
                
                statusContainer.innerHTML = `
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg flex items-center space-x-3 mb-6 transition-all duration-500">
                        <i className="fas fa-check-circle text-emerald-600 text-xl"></i>
                        <div>
                            <p className="font-semibold">Successfully Subscribed!</p>
                            <p className="text-sm text-emerald-700">Thank you for joining our community.</p>
                        </div>
                    </div>
                `;
            }
        });
    }
});

// Helper Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function showFieldError(input, message) {
    const wrapper = input.closest('.input-wrapper') || input.parentElement;
    let errorEl = wrapper.querySelector('.field-error');
    
    if (!errorEl) {
        errorEl = document.createElement('p');
        errorEl.className= = 'field-error text-red-500 text-xs mt-1 font-medium';
        wrapper.appendChild(errorEl);
    }
    errorEl.textContent = message;
    input.classList.add('border-red-500', 'focus:ring-red-500', 'focus:border-red-500');
    input.classList.remove('border-slate-300', 'focus:ring-orange-500', 'focus:border-orange-500');
}

function clearFieldError(input) {
    const wrapper = input.closest('.input-wrapper') || input.parentElement;
    const errorEl = wrapper.querySelector('.field-error');
    if (errorEl) {
        errorEl.remove();
    }
    input.classList.remove('border-red-500', 'focus:ring-red-500', 'focus:border-red-500');
    input.classList.add('border-slate-300', 'focus:ring-orange-500', 'focus:border-orange-500');
}
