/* =========================================================
   BLUEORBIT LABS
   JavaScript
========================================================= */


/* =========================
   CUSTOM CURSOR
========================= */

const cursor = document.querySelector(".cursor");
const cursorFollower = document.querySelector(".cursor-follower");


// Only run custom cursor on devices that actually use a mouse
if (window.matchMedia("(pointer: fine)").matches) {

    let mouseX = 0;
    let mouseY = 0;

    let followerX = 0;
    let followerY = 0;


    document.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;


        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;

    });


    function animateFollower() {

        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;


        cursorFollower.style.left = `${followerX}px`;
        cursorFollower.style.top = `${followerY}px`;


        requestAnimationFrame(animateFollower);

    }


    animateFollower();


    // Cursor hover effect
    const interactiveElements = document.querySelectorAll(
        "a, button, .magnetic"
    );


    interactiveElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {

            document.body.classList.add("cursor-hover");

        });


        element.addEventListener("mouseleave", () => {

            document.body.classList.remove("cursor-hover");

        });

    });

}


/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");

        const isOpen = mobileMenu.classList.contains("active");
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });
}

mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu?.classList.remove("active");
        menuToggle?.classList.remove("active");
    });
});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");


const updateActiveNav = () => {

    let currentSection = "home";


    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;


        if (
            window.scrollY >=
            sectionTop - sectionHeight * 0.25
        ) {

            currentSection = section.id;

        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

};


window.addEventListener(
    "scroll",
    updateActiveNav,
    { passive: true }
);


/* =========================
   MAGNETIC BUTTONS
========================= */

const magneticElements =
    document.querySelectorAll(".magnetic");


if (window.matchMedia("(pointer: fine)").matches) {

    magneticElements.forEach((element) => {

        element.addEventListener("mousemove", (event) => {

            const rect =
                element.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left -
                rect.width / 2;


            const y =
                event.clientY -
                rect.top -
                rect.height / 2;


            element.style.transform =
                `translate(${x * 0.12}px, ${y * 0.12}px)`;

        });


        element.addEventListener("mouseleave", () => {

            element.style.transform =
                "translate(0, 0)";

        });

    });

}


/* =========================
   PREVENT HASH JUMP
========================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId =
            link.getAttribute("href");


        const target =
            document.querySelector(targetId);


        if (target) {

            event.preventDefault();


            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

/* =========================
   HERO BACKGROUND PARALLAX
========================= */

const creativeBackground =
    document.querySelector(".creative-background");


if (
    creativeBackground &&
    window.matchMedia("(pointer: fine)").matches
) {

    window.addEventListener("mousemove", (event) => {

        const x =
            (event.clientX / window.innerWidth - 0.5) * 2;

        const y =
            (event.clientY / window.innerHeight - 0.5) * 2;


        creativeBackground.style.transform =
            `translate(${x * 5}px, ${y * 5}px)`;

    });

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".about-reveal");


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});

/* =========================================================
   ABOUT BACKGROUND PARALLAX
========================================================= */

const aboutBackground =
    document.querySelector(".about-bg");


if (
    aboutBackground &&
    window.matchMedia("(pointer: fine)").matches
) {

    let aboutX = 0;
    let aboutY = 0;

    let targetX = 0;
    let targetY = 0;


    window.addEventListener("mousemove", (event) => {

        targetX =
            (event.clientX / window.innerWidth - 0.5) * 2;

        targetY =
            (event.clientY / window.innerHeight - 0.5) * 2;

    });


    function animateAboutBackground() {

        aboutX +=
            (targetX - aboutX) * 0.04;

        aboutY +=
            (targetY - aboutY) * 0.04;


        aboutBackground.style.transform =
            `translate(${aboutX * 6}px, ${aboutY * 6}px)`;


        requestAnimationFrame(
            animateAboutBackground
        );

    }


    animateAboutBackground();

}

/* =========================================================
   SERVICES REVEAL
========================================================= */

const serviceRevealElements =
    document.querySelectorAll(".services-reveal");


const serviceObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed"
                    );

                    serviceObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


serviceRevealElements.forEach((element) => {

    serviceObserver.observe(element);

});

/* =========================================================
   WORK REVEAL
========================================================= */

const workRevealElements =
    document.querySelectorAll(".work-reveal");


const workObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed"
                    );

                    workObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.1
        }
    );


workRevealElements.forEach((element) => {

    workObserver.observe(element);

});

/* =========================================================
   PROCESS REVEAL
========================================================= */

const processRevealElements =
    document.querySelectorAll(".process-reveal");


const processObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed"
                    );

                    processObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


processRevealElements.forEach((element) => {

    processObserver.observe(element);

});

/* =========================================================
   CONTACT REVEAL
========================================================= */

const contactRevealElements =
    document.querySelectorAll(".contact-reveal");


const contactObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed"
                    );

                    contactObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


contactRevealElements.forEach((element) => {

    contactObserver.observe(element);

});

/* =========================================================
   BACK TO TOP
========================================================= */

const backToTop =
    document.querySelector(".back-to-top");


if (backToTop) {

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   CONTACT FORM — WEB3FORMS
========================================================= */

const contactForm = document.getElementById("contactForm");
const contactFormStatus =
    document.getElementById("contactFormStatus");
const contactSubmit =
    document.getElementById("contactSubmit");

if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const originalButtonText =
            contactSubmit.querySelector("span")?.textContent ||
            "Send enquiry";

        contactSubmit.disabled = true;

        const loadingButtonText =
            contactSubmit.querySelector("span");

        if (loadingButtonText) {
            loadingButtonText.textContent = "Sending…";
        }

        if (contactFormStatus) {
            contactFormStatus.className =
                "contact-form-status";
            contactFormStatus.textContent =
                "Sending your enquiry…";
        }

        const formData =
            new FormData(contactForm);

        const payload =
            Object.fromEntries(formData.entries());

        try {

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message ||
                    "Unable to send the enquiry."
                );
            }

            contactFormStatus.className =
                "contact-form-status success";

            contactFormStatus.textContent =
                "Sent successfully — we'll get back to you within 1–2 business days.";

            contactForm.reset();

        } catch (error) {

            console.error(
                "BlueOrbit contact form:",
                error
            );

            contactFormStatus.className =
                "contact-form-status error";

            contactFormStatus.textContent =
                "Something went wrong. Please try again or email us directly.";

        } finally {

            contactSubmit.disabled = false;

            const buttonText =
                contactSubmit.querySelector("span");

            if (buttonText) {
                buttonText.textContent =
                    originalButtonText;
            }

        }

    });

}


/* =========================================================
   PRELOADER
========================================================= */

const preloader =
    document.getElementById("preloader");

const preloaderPercent =
    document.getElementById("preloaderPercent");

const preloaderProgress =
    document.getElementById("preloaderProgress");


if (preloader) {

    /*
     * Returning from a project page should not replay the homepage preloader.
     * The project "Back to selected work" link sets this session flag.
     */
    const skipPreloader =
        sessionStorage.getItem("blueorbitSkipPreloader") === "true";

    if (skipPreloader) {
        sessionStorage.removeItem("blueorbitSkipPreloader");

        // Hide immediately so the preloader never visibly flashes.
        preloader.style.display = "none";
        preloader.classList.add("is-hidden");
        document.body.classList.remove("loading");
        preloader.remove();

    } else {

    const minimumTime = 2800;

    const startTime = Date.now();

    let progress = 0;


    /* -------------------------
       Slow Progress Animation
    ------------------------- */

    const updateProgress = () => {

        if (progress >= 92) {
            return;
        }


        // Slower at the beginning,
        // slightly faster toward the end

        if (progress < 40) {

            progress += 1;

        } else if (progress < 75) {

            progress += 0.7;

        } else {

            progress += 0.35;

        }


        const roundedProgress =
            Math.floor(progress);


        if (preloaderPercent) {

            preloaderPercent.textContent =
                roundedProgress;

        }


        if (preloaderProgress) {

            preloaderProgress.style.width =
                `${roundedProgress}%`;

        }


        setTimeout(
            updateProgress,
            55
        );

    };


    updateProgress();


    /* -------------------------
       Finish Preloader
    ------------------------- */

    const finishPreloader = () => {

        const elapsed =
            Date.now() - startTime;

        const remaining =
            Math.max(
                minimumTime - elapsed,
                0
            );


        setTimeout(() => {

            /* Complete the progress */

            if (preloaderPercent) {

                preloaderPercent.textContent =
                    "100";

            }


            if (preloaderProgress) {

                preloaderProgress.style.width =
                    "100%";

            }


            /* Small pause at 100% */

            setTimeout(() => {

                preloader.classList.add(
                    "is-hidden"
                );


                document.body.classList.remove(
                    "loading"
                );


                setTimeout(() => {

                    preloader.remove();

                }, 1000);

            }, 350);

        }, remaining);

    };


    /* -------------------------
       Wait for Page Load
    ------------------------- */

    if (document.readyState === "complete") {

        finishPreloader();

    } else {

        window.addEventListener(
            "load",
            finishPreloader,
            { once: true }
        );

    }

    }

}

if (
    performance.getEntriesByType("navigation")[0]?.type === "reload"
) {

    window.location.replace("index.html");

}


window.addEventListener("load",()=>{

    const loader=document.getElementById("preloader");

    setTimeout(()=>{

        loader.classList.add("hide");

    },2200);

});


/* Services spotlight */

document.querySelectorAll(".service-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

card.style.setProperty("--x",(e.clientX-rect.left)+"px");
card.style.setProperty("--y",(e.clientY-rect.top)+"px");

});

});