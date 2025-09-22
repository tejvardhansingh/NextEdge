export function selectElement(selector) {
    return document.querySelector(selector);
}

export function setAnimationDefaults(duration = 1, ease = "power1.out") {
    return { duration, ease };
}