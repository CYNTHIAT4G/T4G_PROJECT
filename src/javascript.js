document.addEventListener('DOMContentLoaded', () => {
    // 1. Highlight Active Nav Link based on Current Page URL
    const currentPage = window.location.pathname.split("/").pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });




   const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});



    // 2. Form Submission Handlers
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const formId = form.getAttribute('id');
            
            if (formId === 'loginForm') {
                alert('Login request submitted successfully!');
            } else if (formId === 'signupForm') {
                alert('Registration successful! Welcome to UniConnect.');
            } else if (formId === 'contactForm') {
                alert('Thank you for reaching out! Our team will respond shortly.');
            } else {
                alert('Form action completed successfully.');
            }
            form.reset();
        });
    });

    // 3. Password Toggle Functionality
    const passwordToggles = document.querySelectorAll('.toggle-password');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            const targetId = e.target.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (input) {
                if (input.type === 'password') {
                    input.type = 'text';
                    e.target.textContent = '👁️‍🗨️';
                } else {
                    input.type = 'password';
                    e.target.textContent = '👁️';
                }
            }
        });
    });
});



