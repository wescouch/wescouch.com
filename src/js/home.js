import { debounce, throttle } from "./debounce-throttle";
import { gsap, ScrollTrigger } from "gsap/all";
import JParticles from 'jparticles'

gsap.registerPlugin(ScrollTrigger);

const header = document.getElementById('header');
const hero = document.getElementById('hero')
const heroContainer = hero.querySelector('.container')
const timelineContainer = document.querySelector('.timeline-container')
const prefersReducedMotion = window.matchMedia(`(prefers-reduced-motion: reduce)`) === true || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches === true;


// Set the nav bar visibility (we call later in multiple places)
const navBarSetVisibility = () => {
    const verticalScroll = window.scrollY;

    // If we've scrolled more than certain amt then add class to header to show it, otherwise remove that class
    if (verticalScroll >= 50) {
        header.classList.add('is-visible')
    } else {
        header.classList.remove('is-visible')
    }
}

// Throttle so it runs at most every X scrolls
document.addEventListener('scroll', throttle(() => {
    navBarSetVisibility()
}, 100), { passive: true })

// Debounce so it runs after someone finishes scrolling
document.addEventListener('scroll', debounce(() => {
    navBarSetVisibility()
}, 100), { passive: true })


// Calculate the distance that the animation will go from the .container to half the bottom of the #hero element
const animYMoveAmt = () => {
    return (hero.offsetHeight - heroContainer.offsetHeight) / 4
}

// Only do these animations & all when not prefers reduced motion
if (!prefersReducedMotion) {

    /*
    * Hero - Animate copy on scroll
    *
    */
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom middle",
            scrub: true,
            invalidateOnRefresh: true // make it responsive
        }
    })
    tl.fromTo(heroContainer, { opacity: 1, y: 0 }, { opacity: 0, y: animYMoveAmt })

    /*
    * Hero - Particles addition
    *
    */
    new JParticles.Particle('.hero-particles', {
        opacity: 0.33,
        color: '#006daa',
        lineShape: 'cube',
        range: 1500,
        proximity: 150,
        maxSpeed: 0.15,
        minSpeed: 0.05,
    })

    /*
    * Timeline - Horizontal scroll
    *
    */
    const sideBufferRaw = getComputedStyle(timelineContainer).getPropertyValue('padding-right')
    const sideBuffer = parseFloat(sideBufferRaw)

    const timelineXDistance = () => {
        // const sideBuffer = timelineContainer.getPropertyValue('--side-buffer').trim()
        return timelineContainer.scrollWidth - timelineContainer.clientWidth + sideBuffer //Accounting for var(side-buffer)
    }

    // Set up ScrollTrigger to not recalculate start/end values when mobile browser bars change show/hide
    ScrollTrigger.config({
        ignoreMobileResize: true,
    });

    gsap.to('.timeline-track', {
        x: () => -timelineXDistance(),
        ease: 'none',
        scrollTrigger: {
            trigger: '#timeline',
            start: (window.innerWidth > 900 ? 'center center' : 'bottom bottom'),
            end: () => `+=${timelineXDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 1, //Seconds to "catch up" to the anim on scroll
            markers: true,
        }
    });
}