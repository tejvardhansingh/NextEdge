import { fadeIn, slideIn, bounce } from './animation';

document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.animate');

    elementsToAnimate.forEach((element, index) => {
        fadeIn(element, index * 0.2); // Staggered fade-in
        slideIn(element, index * 0.3); // Staggered slide-in
        bounce(element, index * 0.4); // Staggered bounce
    });
});