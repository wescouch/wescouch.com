// Imports
import('./header.js')
import('./lazy-load.js')

// Import page-specific files
const pageName = document.querySelector('body').dataset.page

if (pageName === 'home') {
    import('./home.js')
}


// Bordered Images
const borderedImgs = document.querySelectorAll('.bordered-img')
if (borderedImgs.length) {
    for (const img of borderedImgs) {
        // Create a new .bordered-img-container element
        const newImgContainer = document.createElement('div');
        newImgContainer.classList.add('bordered-img-container');

        // Insert the container right before the image in the DOM and then move the img inside the container
        img.parentNode.insertBefore(newImgContainer, img);
        newImgContainer.appendChild(img);
    }
}