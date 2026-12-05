/* Scroll progress */

window.addEventListener("scroll", function () {

    let scrollTop = window.scrollY;

    let pageHeight = document.documentElement.scrollHeight -
                     document.documentElement.clientHeight;

    let progress = 0;

    if (pageHeight > 0) {
        progress = (scrollTop / pageHeight) * 100;
    }

    document.querySelector(".scroll-progress").style.width = progress + "%";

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
