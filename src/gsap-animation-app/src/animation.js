import { gsap } from "gsap";

export function fadeIn(element, duration = 1) {
    gsap.fromTo(element, { opacity: 0 }, { opacity: 1, duration: duration });
}

export function slideIn(element, duration = 1, direction = "left") {
    const xValue = direction === "left" ? -100 : 100;
    gsap.fromTo(element, { x: xValue, opacity: 0 }, { x: 0, opacity: 1, duration: duration });
}

export function bounce(element, duration = 1) {
    gsap.fromTo(element, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: duration, ease: "bounce.out" });
}