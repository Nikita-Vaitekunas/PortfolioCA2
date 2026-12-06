// Scroll progress and buttons

const progressBar = document.querySelector(".scroll-progress");
const topButton = document.getElementById("scrollTopBtn");
const scrollIndicator = document.querySelector(".scroll-indicator");

window.addEventListener("scroll", function () {
    let scrollTop = window.scrollY;
    let pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    let progress = (scrollTop / pageHeight) * 100;

    progressBar.style.width = progress + "%";

    topButton.classList.toggle("show", scrollTop > 400);
    scrollIndicator.classList.toggle("hidden", scrollTop > 100);
});

// Back to top

topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Section animations and navigation

document.documentElement.classList.add("js-enabled");

const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".navbar .nav-link");
const sectionDots = document.querySelectorAll(".section-dot");

const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.querySelector(".reveal").classList.add("visible");

            let sectionId = "#" + entry.target.id;

            navLinks.forEach(function (link) {
                link.classList.toggle("active", link.getAttribute("href") === sectionId);
            });

            sectionDots.forEach(function (dot) {
                dot.classList.toggle("active", dot.getAttribute("href") === sectionId);
            });
        }
    });
}, {
    rootMargin: "-30% 0px -50% 0px"
});

sections.forEach(function (section) {
    sectionObserver.observe(section);
});

// Close mobile navigation after selecting a link

const navbarContent = document.getElementById("navbarContent");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navbarContent.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarContent).hide();
        }
    });
});