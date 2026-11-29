/* ==========================================================================
   Lucky Gupta — Portfolio Interactions & Dynamic Data
   ========================================================================== */

(() => {
  "use strict";

  const OWNER_EMAIL = "luckygupta8871@gmail.com";

  // Easy-to-edit projects list: replace titles, descriptions, or links with your live GitHub repos anytime
  const PROJECTS = [
    {
      index: "01",
      type: "React App",
      title: "Student Task & Study Planner",
      description:
        "A responsive single-page productivity app built with React hooks for managing semester assignments, study streaks, and exam deadlines with local persistence.",
      stack: ["React", "JavaScript", "CSS3", "HTML5"],
      linkLabel: "Request Demo / Code",
      linkHref: "#contact",
    },
    {
      index: "02",
      type: "Python Utility",
      title: "Automated File & Notes Organizer",
      description:
        "A clean Python utility script that categorizes study materials, PDFs, and code snippets automatically by extension and subject folder.",
      stack: ["Python", "File I/O", "Automation"],
      linkLabel: "Discuss Project",
      linkHref: "#contact",
    },
    {
      index: "03",
      type: "Core Java & Web",
      title: "Interactive Developer Portfolio & Java DSA Hub",
      description:
        "Combines responsive HTML/CSS/JS frontend design with structured object-oriented Java practice solutions inspired by NPTEL Programming in Java.",
      stack: ["HTML5", "CSS3", "JavaScript", "Java"],
      linkLabel: "Connect With Me",
      linkHref: "#contact",
    },
  ];

  // DOM References
  const htmlEl = document.documentElement;
  const navbar = document.getElementById("navbar");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinksContainer = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  const projectsGrid = document.getElementById("projectsGrid");
  const scoreRing = document.getElementById("scoreRing");
  const scoreCounter = document.getElementById("scoreCounter");
  const certCard = document.getElementById("certCard");
  const contactForm = document.getElementById("contactForm");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 1. Toast Helper */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  /* 2. Theme Toggle with Persistence */
  const savedTheme = localStorage.getItem("lg-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("lg-portfolio-theme", next);
    });
  }

  /* 3. Mobile Navigation Menu */
  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinksContainer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 4. Navbar Scroll Shadow & Active Section Spy */
  const sections = document.querySelectorAll("section[id]");
  function handleScroll() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 16);
    }

    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* 5. Render Projects */
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS.map(
      (project) => `
      <article class="card project-card reveal">
        <div class="project-top">
          <span class="project-index">${project.index}</span>
          <span class="project-type">${project.type}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-stack">
          ${project.stack.map((tech) => `<span>${tech}</span>`).join("")}
        </div>
        <div class="project-footer">
          <a href="${project.linkHref}" class="project-link">
            <span>${project.linkLabel}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M13 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </article>
    `
    ).join("");
  }

  /* 6. Skills Category Filter */
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  /* 7. Copy Email Buttons */
  const copyButtons = document.querySelectorAll("[data-email]");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || OWNER_EMAIL;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard!`);
      } catch {
        // Fallback for non-HTTPS local file opening if clipboard API is restricted
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast(`Copied ${email} to clipboard!`);
      }
    });
  });

  /* 8. Scroll Reveal + Animated NPTEL 83% Score Ring */
  let scoreAnimated = false;
  function animateScoreRing() {
    if (scoreAnimated || !scoreRing) return;
    scoreAnimated = true;

    const targetScore = Number(scoreRing.dataset.score) || 83;
    const radius = 66;
    const circumference = 2 * Math.PI * radius;
    const targetOffset = circumference * (1 - targetScore / 100);

    scoreRing.style.strokeDasharray = String(circumference);
    requestAnimationFrame(() => {
      scoreRing.style.strokeDashoffset = String(targetOffset);
    });

    if (scoreCounter) {
      const duration = 1100;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * targetScore);
        scoreCounter.textContent = `${current}%`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    }
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target === certCard) {
              animateScoreRing();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
    animateScoreRing();
  }

  /* 9. Contact Form -> Opens Pre-filled Mailto Draft */
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("senderName")?.value.trim() || "";
      const email = document.getElementById("senderEmail")?.value.trim() || "";
      const message = document.getElementById("senderMessage")?.value.trim() || "";

      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and message.");
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Lucky,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
      );

      window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
      showToast("Opening your email client to send the message!");
      contactForm.reset();
    });
  }
})();
