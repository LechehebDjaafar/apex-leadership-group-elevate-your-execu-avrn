/* script.js */
//Intersection Observer for animations
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

//Observe elements for animations
observedElements.forEach(element => observer.observe(element));

//Smooth Scroll
//Form Validation
//Hamburger Menu
// ...rest of the JavaScript