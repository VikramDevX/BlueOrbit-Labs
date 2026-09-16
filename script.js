/* =========================================================
   BLUEORBIT LABS — Interactive System Engine
   Canvas Particle Mesh, Quick-View Modal, & Booking System
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================================
       1. ACCENT THEME INITIALIZATION
    ========================================================= */
    // Default signature brand accent (Electric Blue)
    const currentAccentRGB = "57, 132, 255";
    try {
        localStorage.removeItem("blueorbit_accent");
    } catch (e) {}
    document.documentElement.removeAttribute("data-theme");


    /* =========================================================
       2. INTERACTIVE CANVAS "ORBIT PARTICLE MESH" (FEATURE 2)
    ========================================================= */
    const canvas = document.getElementById("heroCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        let mouse = {
            x: null,
            y: null,
            radius: 140
        };

        const onResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", onResize, { passive: true });

        const heroSection = document.getElementById("home");
        if (heroSection) {
            heroSection.addEventListener("mousemove", (e) => {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            });
            heroSection.addEventListener("mouseleave", () => {
                mouse.x = null;
                mouse.y = null;
            });
        }

        // Particle constructor
        const particleCount = Math.min(Math.floor(window.innerWidth / 20), 75);
        const particles = [];

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1;
                this.baseX = this.x;
                this.baseY = this.y;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = (Math.random() - 0.5) * 0.8;
                this.density = Math.random() * 20 + 5;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${currentAccentRGB}, 0.65)`;
                ctx.shadowBlur = 8;
                ctx.shadowColor = `rgba(${currentAccentRGB}, 0.8)`;
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            update() {
                // Bounds bounce
                if (this.x > width || this.x < 0) this.vx = -this.vx;
                if (this.y > height || this.y < 0) this.vy = -this.vy;

                // Mouse interaction (gravity field)
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouse.radius) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const maxDistance = mouse.radius;
                        const force = (maxDistance - distance) / maxDistance;
                        const directionX = forceDirectionX * force * this.density;
                        const directionY = forceDirectionY * force * this.density;

                        this.x += directionX * 0.08;
                        this.y += directionY * 0.08;
                    }
                }

                this.x += this.vx;
                this.y += this.vy;
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        let isRunning = true;

        const animate = () => {
            if (!isRunning) return;
            ctx.clearRect(0, 0, width, height);

            // Connect nearby particles
            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    const dx = particles[a].x - particles[b].x;
                    const dy = particles[a].y - particles[b].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 115) {
                        const opacity = 1 - distance / 115;
                        ctx.strokeStyle = `rgba(${currentAccentRGB}, ${opacity * 0.22})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }

            // Connect particles to mouse
            if (mouse.x !== null && mouse.y !== null) {
                for (let i = 0; i < particles.length; i++) {
                    const dx = mouse.x - particles[i].x;
                    const dy = mouse.y - particles[i].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const opacity = (1 - distance / mouse.radius) * 0.35;
                        ctx.strokeStyle = `rgba(${currentAccentRGB}, ${opacity})`;
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(mouse.x, mouse.y);
                        ctx.lineTo(particles[i].x, particles[i].y);
                        ctx.stroke();
                    }
                }
            }

            particles.forEach((p) => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animate);
        };

        // Pause canvas when hero is scrolled out of view
        if ("IntersectionObserver" in window && heroSection) {
            const heroObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    isRunning = entry.isIntersecting;
                    if (isRunning) requestAnimationFrame(animate);
                });
            }, { threshold: 0.05 });
            heroObserver.observe(heroSection);
        } else {
            animate();
        }
    }


    /* =========================================================
       3. "QUICK VIEW" PROJECT MODAL SYSTEM (FEATURE 3)
    ========================================================= */
    const projectData = {
        "bella-vista": {
            title: "Bella Vista Restaurant",
            category: "Website / Fine Dining",
            desc: "A luxury hospitality digital experience featuring cinematic storytelling, interactive course menus, and a direct one-tap WhatsApp reservation system that doubled table bookings within 30 days.",
            client: "Bella Vista Hospitality",
            service: "UI/UX & Web Development",
            tech: "HTML5 • CSS3 • JavaScript",
            images: ["assets/Bella Vista/1.png", "assets/Bella Vista/2.png"],
            caseStudyUrl: "project-03.html",
            liveUrl: null
        },
        "neon-festival": {
            title: "NEON Music & Design Festival",
            category: "Visual Campaign & Art Direction",
            desc: "A high-octane advertising and identity system spanning street posters, VIP passes, digital banner ads, and animated social creative kits engineered to stop the scroll.",
            client: "NEON Collective",
            service: "Campaign Design & Art Direction",
            tech: "Figma • Adobe Suite • Vector System",
            images: ["assets/Ads Campaign/1.png", "assets/Ads Campaign/2.png"],
            caseStudyUrl: "project-04.html",
            liveUrl: null
        },
        "vanta-architecture": {
            title: "VANTA Architecture Studio",
            category: "Brand Identity & Print System",
            desc: "A disciplined identity and tactile print collateral suite for an avant-garde architectural firm, combining structural balance, debossed tactile finishes, and precision typography grids.",
            client: "VANTA Architecture",
            service: "Brand Identity & Print Design",
            tech: "Stationery System • Custom Typography",
            images: ["assets/Graphic Design/1.png"],
            caseStudyUrl: "project-05.html",
            liveUrl: null
        },
        "nova-audio": {
            title: "NOVA Audio Wireless Earbuds",
            category: "Commercial Product Campaign",
            desc: "A multi-platform digital advertising suite for consumer electronics engineered to stop the scroll and drive conversion across Instagram, TikTok, and e-commerce takeovers.",
            client: "NOVA Audio Technologies",
            service: "Product Advertising & Social Launch",
            tech: "Social Ad Suite • Digital Launch",
            images: ["assets/SOCIAL MEDIA/1.png"],
            caseStudyUrl: "project-06.html",
            liveUrl: null
        },
        "aura-identity": {
            title: "Aura Brand System",
            category: "Identity & Geometric Mark",
            desc: "A timeless geometric brand mark designed to give an ambitious technology company an instantly recognizable presence that scales seamlessly from a 16px favicon to architectural signage.",
            client: "Aura Technologies",
            service: "Brand Strategy & Logo Design",
            tech: "Vector Geometry • Brand Guidelines",
            images: ["assets/Logo Design/1.png"],
            caseStudyUrl: "project-02.html",
            liveUrl: null
        }
    };

    const projectModal = document.getElementById("projectModal");
    const projectModalBody = document.getElementById("projectModalBody");
    const projectModalClose = document.getElementById("projectModalClose");

    const openProjectModal = (projectId) => {
        const data = projectData[projectId];
        if (!data || !projectModal || !projectModalBody) return;

        const galleryHtml = data.images
            .map((src, i) => `<img src="${src}" alt="${data.title} Preview ${i + 1}" loading="lazy">`)
            .join("");

        const liveBtnHtml = data.liveUrl
            ? `<a href="${data.liveUrl}" target="_blank" rel="noopener" class="secondary-button"><span>Visit Live Website</span> ↗</a>`
            : "";

        projectModalBody.innerHTML = `
            <div class="modal-project-header">
                <span class="project-badge">${data.category}</span>
                <h3 class="modal-project-title">${data.title}</h3>
                <p class="modal-project-desc">${data.desc}</p>
            </div>

            <div class="modal-project-meta">
                <div>
                    <span>Client</span>
                    <strong>${data.client}</strong>
                </div>
                <div>
                    <span>Scope</span>
                    <strong>${data.service}</strong>
                </div>
                <div>
                    <span>Deliverable</span>
                    <strong>${data.tech}</strong>
                </div>
            </div>

            <div class="modal-project-gallery">
                ${galleryHtml}
            </div>

            <div class="modal-project-actions">
                <a href="${data.caseStudyUrl}" class="primary-button magnetic">
                    <span>Explore Full Case Study</span>
                    <span>↗</span>
                </a>
                ${liveBtnHtml}
            </div>
        `;

        projectModal.classList.add("active");
        document.body.classList.add("modal-open");
    };

    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove("active");
        document.body.classList.remove("modal-open");
    };

    document.querySelectorAll(".project-quick-view-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const projectId = btn.getAttribute("data-project");
            openProjectModal(projectId);
        });
    });

    if (projectModalClose) {
        projectModalClose.addEventListener("click", closeProjectModal);
    }
    if (projectModal) {
        projectModal.addEventListener("click", (e) => {
            if (e.target === projectModal) closeProjectModal();
        });
    }


    /* =========================================================
       4. DIRECT MEETING BOOKING MODAL (FEATURE 5)
    ========================================================= */
    const bookingModal = document.getElementById("bookingModal");
    const openBookingBtn = document.getElementById("openBookingBtn");
    const bookingModalClose = document.getElementById("bookingModalClose");
    const bookingSlots = document.querySelectorAll(".booking-slot-pill");
    const selectedSlotInput = document.getElementById("selectedSlotInput");
    const bookingForm = document.getElementById("bookingForm");
    const bookingStatus = document.getElementById("bookingStatus");
    const bookingSubmit = document.getElementById("bookingSubmit");

    const openBookingModal = () => {
        if (bookingModal) {
            bookingModal.classList.add("active");
            document.body.classList.add("modal-open");
        }
    };

    const closeBookingModal = () => {
        if (bookingModal) {
            bookingModal.classList.remove("active");
            document.body.classList.remove("modal-open");
        }
    };

    if (openBookingBtn) openBookingBtn.addEventListener("click", openBookingModal);
    if (bookingModalClose) bookingModalClose.addEventListener("click", closeBookingModal);
    if (bookingModal) {
        bookingModal.addEventListener("click", (e) => {
            if (e.target === bookingModal) closeBookingModal();
        });
    }

    // Slot selection
    bookingSlots.forEach((slot) => {
        slot.addEventListener("click", () => {
            bookingSlots.forEach((s) => s.classList.remove("selected"));
            slot.classList.add("selected");
            const val = slot.getAttribute("data-slot");
            if (selectedSlotInput) selectedSlotInput.value = val;
        });
    });

    // Booking form submit
    if (bookingForm && bookingSubmit) {
        bookingForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            const btnSpan = bookingSubmit.querySelector("span");
            const orig = btnSpan ? btnSpan.textContent : "Confirm 15-Min Call 📅";
            bookingSubmit.disabled = true;
            if (btnSpan) btnSpan.textContent = "Reserving slot…";

            const formData = new FormData(bookingForm);
            const payload = Object.fromEntries(formData.entries());

            try {
                const res = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Accept: "application/json" },
                    body: JSON.stringify(payload)
                });
                const result = await res.json();
                if (!res.ok || !result.success) throw new Error(result.message || "Failed to reserve slot.");

                if (bookingStatus) {
                    bookingStatus.className = "contact-form-status success";
                    bookingStatus.textContent = "Call reserved! We'll send a Google Meet invite shortly.";
                }
                bookingForm.reset();
                setTimeout(closeBookingModal, 2200);
            } catch (err) {
                console.error(err);
                if (bookingStatus) {
                    bookingStatus.className = "contact-form-status error";
                    bookingStatus.textContent = "Reservation error. Please email us directly.";
                }
            } finally {
                bookingSubmit.disabled = false;
                if (btnSpan) btnSpan.textContent = orig;
            }
        });
    }

    // Close any modal on Escape key
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeProjectModal();
            closeBookingModal();
        }
    });


    /* =========================================================
       5. SNAPPY PRELOADER
    ========================================================= */
    const preloader = document.getElementById("preloader");
    const dismissPreloader = () => {
        if (!preloader) return;
        preloader.classList.add("hide");
        document.body.classList.remove("loading");
        setTimeout(() => {
            if (preloader.parentNode) preloader.remove();
        }, 600);
    };

    if (preloader) {
        const skipPreloader = sessionStorage.getItem("blueorbitSkipPreloader") === "true";
        if (skipPreloader) {
            sessionStorage.removeItem("blueorbitSkipPreloader");
            preloader.style.display = "none";
            document.body.classList.remove("loading");
            preloader.remove();
        } else {
            if (document.readyState === "complete") {
                setTimeout(dismissPreloader, 350);
            } else {
                window.addEventListener("load", () => setTimeout(dismissPreloader, 350), { once: true });
                setTimeout(dismissPreloader, 750);
            }
        }
    }

    document.querySelectorAll(".project-link, .project-back").forEach((link) => {
        link.addEventListener("click", () => {
            sessionStorage.setItem("blueorbitSkipPreloader", "true");
        });
    });


    /* =========================================================
       6. REFINED CUSTOM CURSOR
    ========================================================= */
    const cursor = document.querySelector(".cursor");
    const cursorFollower = document.querySelector(".cursor-follower");

    if (cursor && cursorFollower && window.matchMedia("(pointer: fine)").matches) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let followerX = mouseX;
        let followerY = mouseY;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;
        });

        const animateFollower = () => {
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            cursorFollower.style.left = `${followerX}px`;
            cursorFollower.style.top = `${followerY}px`;
            requestAnimationFrame(animateFollower);
        };
        animateFollower();

        const interactiveSelectors = "a, button, .magnetic, .filter-btn, .faq-trigger, .service-card, .project-panel, .booking-slot-pill";
        document.querySelectorAll(interactiveSelectors).forEach((el) => {
            el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
            el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
        });

        document.querySelectorAll("input, textarea, select").forEach((field) => {
            field.addEventListener("focus", () => document.body.classList.add("cursor-hidden"));
            field.addEventListener("blur", () => document.body.classList.remove("cursor-hidden"));
        });
    }


    /* =========================================================
       7. MOBILE MENU TOGGLE
    ========================================================= */
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("active");
            menuToggle.classList.toggle("active");
            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
            document.body.style.overflow = isOpen ? "hidden" : "";
        });

        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                menuToggle.classList.remove("active");
                document.body.style.overflow = "";
            });
        });
    }


    /* =========================================================
       8. ACTIVE NAVIGATION HIGHLIGHTING & SMOOTH SCROLL
    ========================================================= */
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const updateActiveNav = () => {
        let currentSection = "home";
        const scrollPosition = window.scrollY + 200;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSection = section.id;
            }
        });

        navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href === `#${currentSection}` || href.endsWith(`#${currentSection}`)) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            if (targetId === "#") return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: "smooth" });
            }
        });
    });


    /* =========================================================
       9. MAGNETIC BUTTONS (PHYSICS-BASED)
    ========================================================= */
    if (window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll(".magnetic").forEach((btn) => {
            btn.addEventListener("mousemove", (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
            });
            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "translate(0px, 0px)";
            });
        });
    }


    /* =========================================================
       10. PORTFOLIO CATEGORY FILTERING
    ========================================================= */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-grid .project-link");

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                filterButtons.forEach((btn) => btn.classList.remove("active"));
                button.classList.add("active");

                const filterValue = button.getAttribute("data-filter");

                projectCards.forEach((card) => {
                    const category = card.getAttribute("data-category");
                    if (filterValue === "all" || category === filterValue) {
                        card.style.display = "";
                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "scale(1)";
                        }, 20);
                    } else {
                        card.style.opacity = "0";
                        card.style.transform = "scale(0.96)";
                        setTimeout(() => {
                            card.style.display = "none";
                        }, 250);
                    }
                });
            });
        });
    }


    /* =========================================================
       11. INTERACTIVE FAQ ACCORDION
    ========================================================= */
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        const trigger = item.querySelector(".faq-trigger");
        if (trigger) {
            trigger.addEventListener("click", () => {
                const isOpen = item.classList.contains("active");

                faqItems.forEach((other) => {
                    if (other !== item) {
                        other.classList.remove("active");
                        const otherTrigger = other.querySelector(".faq-trigger");
                        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
                    }
                });

                item.classList.toggle("active", !isOpen);
                trigger.setAttribute("aria-expanded", !isOpen ? "true" : "false");
            });
        }
    });


    /* =========================================================
       12. SERVICE CARD SPOTLIGHT GLOW
    ========================================================= */
    document.querySelectorAll(".service-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--x", `${e.clientX - rect.left}px`);
            card.style.setProperty("--y", `${e.clientY - rect.top}px`);
        });
    });


    /* =========================================================
       13. UNIVERSAL SCROLL REVEALS
    ========================================================= */
    const revealTargets = document.querySelectorAll(
        ".reveal, .about-reveal, .work-reveal, .process-reveal, .contact-reveal, .faq-reveal, .testimonial-reveal"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add("revealed"));
    }


    /* =========================================================
       14. BACK TO TOP
    ========================================================= */
    const backToTop = document.querySelector(".back-to-top");
    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }


    /* =========================================================
       15. WEB3FORMS ASYNC SUBMISSION
    ========================================================= */
    const contactForm = document.getElementById("contactForm");
    const contactFormStatus = document.getElementById("contactFormStatus");
    const contactSubmit = document.getElementById("contactSubmit");

    if (contactForm && contactSubmit) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const btnTextEl = contactSubmit.querySelector("span");
            const originalText = btnTextEl ? btnTextEl.textContent : "Send enquiry";

            contactSubmit.disabled = true;
            if (btnTextEl) btnTextEl.textContent = "Sending enquiry…";

            if (contactFormStatus) {
                contactFormStatus.className = "contact-form-status pending";
                contactFormStatus.textContent = "Connecting to BlueOrbit…";
            }

            const formData = new FormData(contactForm);
            const payload = Object.fromEntries(formData.entries());

            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify(payload)
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || "Failed to submit enquiry.");
                }

                if (contactFormStatus) {
                    contactFormStatus.className = "contact-form-status success";
                    contactFormStatus.textContent = "Enquiry received! We'll reply within 1–2 business days.";
                }
                contactForm.reset();
            } catch (error) {
                console.error("Contact Form Submission Error:", error);
                if (contactFormStatus) {
                    contactFormStatus.className = "contact-form-status error";
                    contactFormStatus.textContent = "Something went wrong. Please email us at blueorbitlabspvtltd@gmail.com";
                }
            } finally {
                contactSubmit.disabled = false;
                if (btnTextEl) btnTextEl.textContent = originalText;
            }
        });
    }


    /* =========================================================
       16. LIVE STUDIO CLOCK (IST)
    ========================================================= */
    const studioClock = document.getElementById("studioClock");
    if (studioClock) {
        const updateClock = () => {
            const now = new Date();
            const options = {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            };
            try {
                const timeString = new Intl.DateTimeFormat("en-US", options).format(now);
                studioClock.textContent = `${timeString} IST`;
            } catch (e) {
                studioClock.textContent = "09:30 PM IST";
            }
        };
        updateClock();
        setInterval(updateClock, 30000);
    }


    /* =========================================================
       17. DYNAMIC HERO HEADLINE ROTATOR
    ========================================================= */
    const heroRotator = document.getElementById("heroRotator");
    if (heroRotator) {
        const keywords = [
            "high-converting websites",
            "bold brand systems",
            "bespoke digital experiences",
            "scroll-stopping ad campaigns"
        ];
        let currentIndex = 0;

        setInterval(() => {
            heroRotator.classList.add("fade-out");
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % keywords.length;
                heroRotator.textContent = keywords[currentIndex];
                heroRotator.classList.remove("fade-out");
                heroRotator.classList.add("fade-in");
                setTimeout(() => heroRotator.classList.remove("fade-in"), 400);
            }, 350);
        }, 3200);
    }


    /* =========================================================
       18. INTERACTIVE PROJECT SCOPE & COST ESTIMATOR
    ========================================================= */
    const servicePills = document.querySelectorAll("#estimatorServicePills .estimator-pill");
    const addonPills = document.querySelectorAll("#estimatorAddonPills .estimator-pill-check");
    const estPriceDisplay = document.getElementById("estPriceDisplay");
    const estUsdDisplay = document.getElementById("estUsdDisplay");
    const estTimelineDisplay = document.getElementById("estTimelineDisplay");
    const applyEstimatorBtn = document.getElementById("applyEstimatorBtn");
    const contactServiceSelect = document.getElementById("contactService");
    const contactBudgetSelect = document.getElementById("contactBudget");
    const contactMessageTextarea = document.getElementById("contactMessage");

    let currentBase = 75000;
    let currentServiceLabel = "Websites & Digital Experiences";
    let currentBudgetBracket = "₹75,000 – ₹1,50,000 (~$900 – $1,800)";
    let currentTimeline = "2 – 4 Weeks";

    const calculateEstimate = () => {
        let addonTotal = 0;
        const selectedAddonNames = [];

        addonPills.forEach((pill) => {
            if (pill.classList.contains("selected")) {
                addonTotal += parseInt(pill.getAttribute("data-cost") || 0, 10);
                selectedAddonNames.push(pill.getAttribute("data-name"));
            }
        });

        const totalMin = currentBase + addonTotal;
        const totalMax = Math.round((totalMin * 1.45) / 5000) * 5000;

        const usdMin = Math.round(totalMin / 83);
        const usdMax = Math.round(totalMax / 83);

        if (estPriceDisplay) {
            estPriceDisplay.textContent = `₹${totalMin.toLocaleString("en-IN")} – ₹${totalMax.toLocaleString("en-IN")}`;
        }
        if (estUsdDisplay) {
            estUsdDisplay.textContent = `(~$${usdMin.toLocaleString("en-US")} – $${usdMax.toLocaleString("en-US")} USD)`;
        }
        if (estTimelineDisplay) {
            estTimelineDisplay.textContent = currentTimeline;
        }

        return { totalMin, totalMax, selectedAddonNames };
    };

    servicePills.forEach((pill) => {
        pill.addEventListener("click", () => {
            servicePills.forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");

            currentBase = parseInt(pill.getAttribute("data-base") || "75000", 10);
            currentServiceLabel = pill.getAttribute("data-service") || "Websites & Digital Experiences";
            currentBudgetBracket = pill.getAttribute("data-budget") || "";
            currentTimeline = pill.getAttribute("data-timeline") || "2 – 4 Weeks";

            calculateEstimate();
        });
    });

    addonPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            pill.classList.toggle("selected");
            const icon = pill.querySelector(".pill-check-icon");
            if (icon && !icon.textContent.includes("⚡")) {
                icon.textContent = pill.classList.contains("selected") ? "✓" : "+";
            }
            calculateEstimate();
        });
    });

    if (applyEstimatorBtn) {
        applyEstimatorBtn.addEventListener("click", () => {
            const { selectedAddonNames } = calculateEstimate();

            if (contactServiceSelect) {
                for (let i = 0; i < contactServiceSelect.options.length; i++) {
                    if (contactServiceSelect.options[i].value === currentServiceLabel) {
                        contactServiceSelect.selectedIndex = i;
                        break;
                    }
                }
            }

            if (contactBudgetSelect) {
                const targetBracketPrefix = currentBudgetBracket.substring(0, 10);
                for (let i = 0; i < contactBudgetSelect.options.length; i++) {
                    if (contactBudgetSelect.options[i].value.includes(targetBracketPrefix)) {
                        contactBudgetSelect.selectedIndex = i;
                        break;
                    }
                }
            }

            if (contactMessageTextarea) {
                let note = `Project Need: ${currentServiceLabel}\nTarget Timeline: ${currentTimeline}`;
                if (selectedAddonNames.length > 0) {
                    note += `\nSelected Add-ons: ${selectedAddonNames.join(", ")}`;
                }
                if (estPriceDisplay) {
                    note += `\nEstimated Investment: ${estPriceDisplay.textContent}`;
                }
                note += "\n\nHello BlueOrbit Labs, we'd like to explore this scope with your team.";
                contactMessageTextarea.value = note;
            }

            const targetForm = document.getElementById("contactForm");
            if (targetForm) {
                targetForm.scrollIntoView({ behavior: "smooth" });
                targetForm.classList.add("form-highlight");
                setTimeout(() => targetForm.classList.remove("form-highlight"), 1800);
            }
        });
    }

    /* =========================================================
       19. ENGAGEMENT MODEL PRE-SELECTION CLICK HANDLERS
    ========================================================= */
    document.querySelectorAll(".model-cta[data-preselect]").forEach((cta) => {
        cta.addEventListener("click", () => {
            const preselectVal = cta.getAttribute("data-preselect");
            if (contactServiceSelect && preselectVal) {
                for (let i = 0; i < contactServiceSelect.options.length; i++) {
                    if (contactServiceSelect.options[i].value === preselectVal) {
                        contactServiceSelect.selectedIndex = i;
                        break;
                    }
                }
            }
        });
    });

});