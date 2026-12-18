
document.addEventListener("DOMContentLoaded", function () {

    // 1. Typing animation
    if (typeof Typed !== "undefined") {
        new Typed("#typed", {
            strings: [
                "AI/ML Engineer",
                "Python Developer",
                "Problem Solver",
                "DSA Enthusiast"
            ],
            typeSpeed: 55,
            backSpeed: 30,
            backDelay: 1200,
            loop: true
        });
    }

    // 2. Particle background
    if (typeof particlesJS !== "undefined") {

        particlesJS("particles-js", {

            particles: {
                number: {
                    value: 55,
                    density: {
                        enable: true,
                        value_area: 900
                    }
                },

                color: {
                    value: ["#5795ff", "#a477ff", "#ffffff"]
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.45,
                    random: true
                },

                size: {
                    value: 3,
                    random: true
                },

                line_linked: {
                    enable: true,
                    distance: 140,
                    color: "#5795ff",
                    opacity: 0.25,
                    width: 1
                },

                move: {
                    enable: true,
                    speed: 1.5,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out"
                }
            },

            interactivity: {
                detect_on: "canvas",

                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },

                    onclick: {
                        enable: true,
                        mode: "push"
                    },

                    resize: true
                },

                modes: {
                    grab: {
                        distance: 150,
                        line_linked: {
                            opacity: 0.5
                        }
                    },

                    push: {
                        particles_nb: 3
                    }
                }
            },

            retina_detect: true
        });
    }

    // 3. Mobile navigation
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    if (hamburger && navLinks) {

        hamburger.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            hamburger.setAttribute("aria-expanded", isOpen);

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                hamburger.setAttribute("aria-expanded", "false");

            });

        });
    }

    // 4. Scroll reveal animations
    const revealElements = document.querySelectorAll(
        ".section, .stat-card, .skill-card, .project-card, .achievement-card, .timeline-card"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    }

    // 5. Back to top button
    const backToTop = document.querySelector(".back-to-top");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

    });

});
