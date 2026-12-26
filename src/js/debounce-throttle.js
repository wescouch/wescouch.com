export const debounce = (callback, wait) => {
    let timeoutId = null;
    return (...args) => {
        window.clearTimeout(timeoutId);
        timeoutId = window.setTimeout(() => {
            callback(...args);
        }, wait);
    };
}

export const throttle = (func, delay) => {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        // Check if the required delay time has passed since the last call
        if (now - lastCall >= delay) {
            lastCall = now;
            func.apply(this, args); // Execute the function with correct context and arguments
        }
    };
}