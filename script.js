// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuSpans = menuBtn ? menuBtn.querySelectorAll('span') : [];

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        // Toggle menu visibility
        mobileMenu.classList.toggle('active');

        // Animate hamburger to X
        menuSpans[0].classList.toggle('rotate-45');
        menuSpans[0].classList.toggle('translate-y-2');
        menuSpans[1].classList.toggle('opacity-0');
        menuSpans[2].classList.toggle('-rotate-45');
        menuSpans[2].classList.toggle('-translate-y-2');
    });

    // Close menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');

            // Reset hamburger icon
            menuSpans[0].classList.remove('rotate-45', 'translate-y-2');
            menuSpans[1].classList.remove('opacity-0');
            menuSpans[2].classList.remove('-rotate-45', '-translate-y-2');
        });
    });
}
