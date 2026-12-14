/* ============================================================
   Khairul Amin — Portfolio Interactivity
   ============================================================ */

// Update your email here (also update href/data-email in index.html)
const CONTACT_EMAIL = "khairulamin240323@gmail.com";

// Optional: Paste a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxx")
// Leave empty to use a clean mailto: fallback.
const FORMSPREE_ENDPOINT = "";

// Case study modal content
const PROJECT_DETAILS = {
  "gep-cctv": {
    badge: "Flagship Mobile + Backend Integration",
    title: "GuardExpert Pro ↔ CCTV Real-Time Alert System",
    problem:
      "When an external CCTV AI system detects a security anomaly, patrolling guards must be notified immediately regardless of what screen or app they are using — and still be able to file incident reports in areas with poor mobile reception.",
    solution:
      "Integrated a real-time 5-step dispatch workflow into the GuardExpert Pro Android app connected to a dedicated FastAPI + Firebase Cloud Messaging (FCM) gateway.",
    highlights: [
      "Built a guaranteed priority floating alert popup using FCM high-priority data messages, Full-Screen Intent, and WakeLock so guards never miss critical alerts.",
      "Used monotonic elapsed-time countdowns to eliminate clock-skew expiry bugs between servers and physical Android devices.",
      "Implemented an offline-first WorkManager queue so guard arrivals and incident reports automatically sync when connectivity returns.",
      "Matched native GuardExpert Pro branding and UI layout in Jetpack Compose."
    ]
  },
  "fastapi-gateway": {
    badge: "Backend Microservice",
    title: "GEP Device Communication FastAPI Gateway",
    problem:
      "The CCTV vendor needed a secure, well-documented API layer to query active guard devices, dispatch timed incident offers, push live updates, and receive guard reports without touching the core GEP backend.",
    solution:
      "Engineered a standalone Python FastAPI + SQLAlchemy + MySQL microservice with Firebase Admin SDK integration and outgoing webhooks.",
    highlights: [
      "Implements full 5-step flow: device location polling, idempotent incident offers, arrival status transitions (Travelling → Checking), live case updates, and 5-outcome incident reporting.",
      "Secured CCTV and GEP endpoints with separate API key headers and clean Pydantic validation.",
      "Auto-generated Swagger / OpenAPI docs plus developer onboarding PDFs for smooth third-party integration."
    ]
  },
  "payroll-claim": {
    badge: "Enterprise Web Application",
    title: "Payroll & Employee Claim Module",
    problem:
      "Internal HR and staff workflows required clearer, faster claim submission forms and consistent UI aligned with updated Figma specifications.",
    solution:
      "Developed responsive React UI patches and components integrated with an existing LoopBack REST API backend.",
    highlights: [
      "Translated Figma claim module designs into clean, reusable React components.",
      "Improved form usability, validation feedback, and layout consistency across desktop and tablet screens.",
      "Collaborated with backend and HR stakeholders to align API payloads and edge-case handling."
    ]
  },
  "salps-fyp": {
    badge: "Final Year Project — UMT FSKM",
    title: "SALPS — Final Year Project",
    problem:
      "Replace this placeholder with the specific real-world problem your SALPS Final Year Project solved.",
    solution:
      "Describe the system architecture, key user roles, and core modules you built for your FYP.",
    highlights: [
      "Highlight your core technical achievement or algorithm.",
      "Mention the database schema, authentication, or reporting features.",
      "Include any competition showcase or presentation milestone (e.g., PamerKom)."
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileNav();
  initScrollSpy();
  initRevealAnimations();
  initProjectFilters();
  initProjectModal();
  initHireModal();
  initCopyButtons();
  initContactForm();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/* ---------- Theme Toggle ---------- */
function initTheme() {
  const html = document.documentElement;
  const saved = localStorage.getItem("portfolio-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

  if (saved === "light" || saved === "dark") {
    html.setAttribute("data-theme", saved);
  } else if (prefersLight) {
    html.setAttribute("data-theme", "light");
  }

  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Active Nav Scroll Spy ---------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav-link");
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ---------- Scroll Reveal ---------- */
function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- Project Category Filter ---------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });
}

/* ---------- Case Study Modal ---------- */
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("closeModal");
  const badgeEl = document.getElementById("modalBadge");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  if (!modal || !closeBtn || !badgeEl || !titleEl || !bodyEl) return;

  const openModal = (projectId) => {
    const data = PROJECT_DETAILS[projectId];
    if (!data) return;

    badgeEl.textContent = data.badge;
    titleEl.textContent = data.title;
    bodyEl.innerHTML = `
      <h4>The Challenge</h4>
      <p>${data.problem}</p>
      <h4>The Solution</h4>
      <p>${data.solution}</p>
      <h4>Key Technical Highlights</h4>
      <ul>${data.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".open-modal").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

/* ---------- Hire Me Modal ---------- */
function initHireModal() {
  const openBtn = document.getElementById("hireMeBtn");
  const modal = document.getElementById("hireModal");
  const closeBtn = document.getElementById("closeHireModal");
  const goToFormBtn = document.getElementById("hireGoToForm");
  if (!openBtn || !modal || !closeBtn) return;

  const openModal = () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  if (goToFormBtn) {
    goToFormBtn.addEventListener("click", () => {
      closeModal();
      const contactForm = document.getElementById("contactForm");
      const nameInput = document.getElementById("senderName");
      if (contactForm) {
        contactForm.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 350);
      }
    });
  }
}

/* ---------- Copy Email Buttons ---------- */
function initCopyButtons() {
  const buttons = [
    document.getElementById("copyEmailHero"),
    document.getElementById("copyEmailContact")
  ].filter(Boolean);

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || CONTACT_EMAIL;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (FORMSPREE_ENDPOINT) {
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (res.ok) {
          form.reset();
          showToast("Message sent successfully!");
          if (note) note.textContent = "Thanks for reaching out! I'll reply soon.";
        } else {
          showToast("Could not send message. Please email directly.");
        }
      } catch {
        showToast("Network error. Please email directly.");
      }
      return;
    }

    // Default mailto fallback (works without any backend)
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Khairul,\n\n${message}\n\nBest regards,\n${name} (${email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    showToast("Opening your email app...");
  });
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
