// Fade-in animation on scroll
const fadeEls = document.querySelectorAll('.fade-in');

function checkFadeIn() {
    const triggerBottom = window.innerHeight * 0.85;

    fadeEls.forEach(el => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < triggerBottom) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', checkFadeIn);
checkFadeIn();
