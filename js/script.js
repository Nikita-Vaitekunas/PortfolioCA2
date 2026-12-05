
/* Scroll progress and top button */

window.addEventListener("scroll", function () {

    let scrollTop = window.scrollY;

    let pageHeight = document.documentElement.scrollHeight -
                     document.documentElement.clientHeight;

    let progress = 0;

    if (pageHeight > 0) {
        progress = (scrollTop / pageHeight) * 100;
    }

    document.querySelector(".scroll-progress").style.width = progress + "%";


    // Show the top button after scrolling down

    const topButton = document.getElementById("scrollTopBtn");

    if (scrollTop > 400) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }

});


/* Scroll to top button */

document.getElementById("scrollTopBtn").addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* Reveal sections when scrolling */

document.documentElement.classList.add("js-enabled");

const sections = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function (section) {
    observer.observe(section);
});


/* Highlight the current navigation link */

const pageSections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".navbar .nav-link");

const navObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            navLinks.forEach(function (link) {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                '.navbar .nav-link[href="#' + entry.target.id + '"]'
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    rootMargin: "-30% 0px -50% 0px"
});

pageSections.forEach(function (section) {
    navObserver.observe(section);
});


/* Close mobile navigation after selecting a section */

const navbarContent = document.getElementById("navbarContent");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarContent.classList.contains("show")) {

            const navbar = bootstrap.Collapse.getOrCreateInstance(navbarContent);

            navbar.hide();

        }

    });

});
