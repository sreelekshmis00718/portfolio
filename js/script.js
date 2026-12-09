/* -------------------------------------------------------
   Sreelekshmi's portfolio — plain JavaScript
   No libraries or backend are required.
-------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation: open/close and close after choosing a section.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme. The selected theme is remembered in this browser.
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio-theme",
      document.body.classList.contains("light-theme") ? "light" : "dark");
    updateThemeButton();
  });

  function updateThemeButton() {
    const light = document.body.classList.contains("light-theme");
    themeToggle.textContent = light ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  }

  // Reveal cards as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Highlight the navigation link for the section currently on screen.
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  // Back-to-top visibility.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  // Simple typing effect in the hero heading.
  const typedRole = document.getElementById("typedRole");
  const phrases = ["BCA 1st-Year Student", "Curious Problem Solver", "Future Developer"];
  if (!reducedMotion) {
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;
    function typeRole() {
      const current = phrases[phraseIndex];
      if (deleting) {
        characterIndex--;
        typedRole.textContent = current.slice(0, characterIndex);
        if (characterIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(typeRole, 350);
          return;
        }
      } else {
        const next = phrases[phraseIndex];
        characterIndex++;
        typedRole.textContent = next.slice(0, characterIndex);
        if (characterIndex >= next.length) {
          deleting = true;
          setTimeout(typeRole, 1500);
          return;
        }
      }
      setTimeout(typeRole, deleting ? 45 : 75);
    }
    setTimeout(typeRole, 1800);
  }

  // Certificate detail preview modal.
  const modal = document.getElementById("certificateModal");
  const certificateCards = document.querySelectorAll(".certificate-card");
  const modalTitle = document.getElementById("modalTitle");
  const modalIssuer = document.getElementById("modalIssuer");
  const modalDate = document.getElementById("modalDate");
  const modalNote = document.getElementById("modalNote");

  certificateCards.forEach((card) => {
    card.addEventListener("click", () => {
      modalTitle.textContent = card.dataset.title;
      modalIssuer.textContent = `Issuing organisation: ${card.dataset.issuer}`;
      modalDate.textContent = `Completion date: ${card.dataset.date}`;
      modalNote.textContent = card.dataset.note;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modal.querySelector(".modal-close").focus();
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  modal.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // Placeholder links should not jump to the top of the page.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Replace this placeholder with your real project, profile, or proof URL.");
    });
  });

  // Front-end validation only: no message is sent to a server.
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const fields = ["name", "email", "subject", "message"].map((id) => document.getElementById(id));

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
      feedback.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    fields.forEach((field) => {
      const isValid = field.checkValidity() && field.value.trim() !== "";
      field.classList.toggle("invalid", !isValid);
      if (!isValid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      feedback.textContent = "Please complete all fields with valid information.";
      firstInvalid.focus();
      return;
    }

    feedback.textContent = "All fields look valid. This demo does not send messages—connect a backend or form service to receive submissions.";
    contactForm.reset();
  });

  // Current year in the footer.
  document.getElementById("year").textContent = new Date().getFullYear();
});
