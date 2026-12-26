import { debounce, throttle } from "./debounce-throttle";

const header = document.getElementById('header');


if (header) {
    const headerMenuItems = document.querySelectorAll('#header .header-nav .menu-item')
    const currPath = window.location.pathname
    
    // Loop through menu items, if one's href matches current page then add the active page class and bail out
    for (const menuItem of headerMenuItems) {
        const menuItemHREF = menuItem.getAttribute('href')

        if (menuItemHREF === currPath) {
            menuItem.classList.add('is-current')
            break; // Stop the loop immediately because we found the active page
        }
    }

    // Set the CSS var --header-height
    const setHeaderHeight = () => {
        let headerHeight = header.offsetHeight;

        document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
    }

    // Set on load and after someone resizes screen
    setHeaderHeight()
    document.addEventListener('resize', debounce(() => {
        setHeaderHeight()
    }, 100), { passive: true })
}