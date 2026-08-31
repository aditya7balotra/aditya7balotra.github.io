"use strict";


/* =========================================================
   CURRENT YEAR
   ========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements = document.querySelectorAll(
    ".project, .about-main, .about-details, .contact-section"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("revealed");

            observer.unobserve(entry.target);
        });

    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    }
);


revealElements.forEach((element) => {
    element.classList.add("reveal");

    revealObserver.observe(element);
});


/* =========================================================
   SUBTLE MOUSE PARALLAX
   ========================================================= */

const visual = document.querySelector(".mathvault-visual");

if (visual && window.matchMedia("(pointer: fine)").matches) {

    visual.addEventListener("mousemove", (event) => {

        const rect = visual.getBoundingClientRect();

        const x =
            (event.clientX - rect.left) / rect.width - 0.5;

        const y =
            (event.clientY - rect.top) / rect.height - 0.5;

        const windowElement =
            visual.querySelector(".visual-window");

        if (windowElement) {

            windowElement.style.transform = `
                perspective(800px)
                rotateY(${x * 5}deg)
                rotateX(${y * -5}deg)
                translate(${x * 5}px, ${y * 5}px)
            `;
        }
    });


    visual.addEventListener("mouseleave", () => {

        const windowElement =
            visual.querySelector(".visual-window");

        if (windowElement) {

            windowElement.style.transform = `
                perspective(800px)
                rotateY(0deg)
                rotateX(0deg)
                translate(0, 0)
            `;
        }
    });

}


/* =========================================================
   NAVIGATION ACTIVE STATE
   ========================================================= */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar nav a");

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            navLinks.forEach((link) => {

                link.classList.remove("active");

                const target =
                    link.getAttribute("href");

                if (target === `#${entry.target.id}`) {
                    link.classList.add("active");
                }

            });

        });

    },
    {
        rootMargin: "-30% 0px -60% 0px"
    }
);


sections.forEach((section) => {
    sectionObserver.observe(section);
});


/* =========================================================
   PREVENT PARALLAX ON MOBILE
   ========================================================= */

window.addEventListener("resize", () => {

    if (!window.matchMedia("(pointer: fine)").matches) {

        const windowElement =
            document.querySelector(".visual-window");

        if (windowElement) {
            windowElement.style.transform = "";
        }
    }

});