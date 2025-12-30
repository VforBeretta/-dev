document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        navUl.classList.toggle('show');
    });

    // Active Link Highlight
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
});
