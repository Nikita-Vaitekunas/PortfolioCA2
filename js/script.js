
// Scroll progress and buttons
const progressBar = document.querySelector(".scroll-progress");
const topButton = document.getElementById("scrollTopBtn");
const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".navbar .nav-link");

window.addEventListener("scroll", function () {
    let scrollTop = window.scrollY;
    let pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    let progress = (scrollTop / pageHeight) * 100;

    progressBar.style.width = progress + "%";
    topButton.classList.toggle("show", scrollTop > 400);

    // Update active navigation link
    let currentSection = "";

    sections.forEach(function (section) {
        if (scrollTop >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });
});

// Back to top
topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
