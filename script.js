"use strict";

// 1. Project Data Array of Objects
const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "Campus Event Finder",
    category: "web",
    description: "Responsive web application allowing students to browse, search, and bookmark university club events by date and topic.",
    image: "images/project1.jpg",
    alt: "Screenshot of the Campus Event Finder interface displaying event cards and search filters",
    tags: ["HTML5", "CSS Grid", "JavaScript"],
    repoUrl: "#projects"
  },
  {
    id: 2,
    title: "Accessible Task Tracker",
    category: "web",
    description: "Keyboard-navigable productivity board featuring persistent local storage, priority badges, and screen-reader live announcements.",
    image: "images/project2.jpg",
    alt: "Screenshot of the Accessible Task Tracker showing categorized task columns",
    tags: ["Semantic HTML", "ARIA", "DOM API"],
    repoUrl: "#projects"
  },
  {
    id: 3,
    title: "Weather & Trail Dashboard",
    category: "ui",
    description: "Mobile-first UI prototype presenting local trail conditions, elevation summaries, and high-contrast forecast cards.",
    image: "images/project3.jpg",
    alt: "Screenshot of the Weather and Trail Dashboard mobile and desktop card layouts",
    tags: ["Mobile-First CSS", "Flexbox", "UI/UX"],
    repoUrl: "#projects"
  }
];

// Demonstrate JSON.stringify() and JSON.parse()
const serializedProjects = JSON.stringify(INITIAL_PROJECTS);
const projectsData = JSON.parse(serializedProjects);

// 2. Reusable Function 1 (with parameter): Render Project Cards
function renderProjects(filterCategory) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = "";

  const filtered = filterCategory === "all"
    ? projectsData
    : projectsData.filter((project) => project.category === filterCategory);

  for (let i = 0; i < filtered.length; i += 1) {
    const item = filtered[i];

    const article = document.createElement("article");
    article.className = "project-card";

    const tagsMarkup = item.tags
      .map((tag) => `<li class="tag">${tag}</li>`)
      .join("");

    article.innerHTML = `
      <img src="${item.image}" alt="${item.alt}" loading="lazy" width="600" height="375">
      <div class="project-body">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <ul class="tag-list">${tagsMarkup}</ul>
        <a href="${item.repoUrl}" class="btn btn-secondary">Explore Details</a>
      </div>
    `;

    grid.appendChild(article);
  }
}

// 3. Reusable Function 2 (with parameters): Display Field Validation Error
function setFieldError(inputEl, errorEl, message) {
  if (!inputEl || !errorEl) return;

  if (message) {
    inputEl.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
  } else {
    inputEl.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  }
}

// 4. Mobile Dropdown Navigation Setup
function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!menuToggle || !primaryNav) return;

  function closeMenu() {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

// 5. Dark / Light Theme Toggle Setup
function initThemeToggle() {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeToggle.textContent = savedTheme === "dark" ? "Light Mode" : "Dark Mode";
  themeToggle.setAttribute("aria-pressed", String(savedTheme === "dark"));

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    themeToggle.textContent = nextTheme === "dark" ? "Light Mode" : "Dark Mode";
    themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
  });
}

// 6. Contact Form Validation
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");
  if (!form || !statusBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const inquirySelect = document.getElementById("inquiry-type");
    const messageInput = document.getElementById("message");
    const consentCheck = document.getElementById("consent");

    let isValid = true;
    let firstInvalidField = null;

    // Validate Name
    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2 || !/^[A-Za-z\s\-']+$/.test(nameVal)) {
      setFieldError(nameInput, document.getElementById("name-error"), "Please enter a valid name (at least 2 letters).");
      isValid = false;
      firstInvalidField = firstInvalidField || nameInput;
    } else {
      setFieldError(nameInput, document.getElementById("name-error"), "");
    }

    // Validate Email
    const emailVal = emailInput.value.trim();
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(emailInput, document.getElementById("email-error"), "Please enter a valid email address (e.g., name@example.com).");
      isValid = false;
      firstInvalidField = firstInvalidField || emailInput;
    } else {
      setFieldError(emailInput, document.getElementById("email-error"), "");
    }

    // Validate Select
    if (!inquirySelect.value) {
      setFieldError(inquirySelect, document.getElementById("inquiry-error"), "Please select an inquiry type.");
      isValid = false;
      firstInvalidField = firstInvalidField || inquirySelect;
    } else {
      setFieldError(inquirySelect, document.getElementById("inquiry-error"), "");
    }

    // Validate Message
    const messageVal = messageInput.value.trim();
    if (messageVal.length < 15) {
      setFieldError(messageInput, document.getElementById("message-error"), "Please enter a message of at least 15 characters.");
      isValid = false;
      firstInvalidField = firstInvalidField || messageInput;
    } else {
      setFieldError(messageInput, document.getElementById("message-error"), "");
    }

    // Validate Checkbox
    if (!consentCheck.checked) {
      setFieldError(consentCheck, document.getElementById("consent-error"), "Please check the confirmation box before submitting.");
      isValid = false;
      firstInvalidField = firstInvalidField || consentCheck;
    } else {
      setFieldError(consentCheck, document.getElementById("consent-error"), "");
    }

    if (!isValid) {
      statusBox.className = "form-status error";
      statusBox.textContent = "Please correct the highlighted fields above and try again.";
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    statusBox.className = "form-status success";
    statusBox.textContent = `Thank you, ${nameVal}! Your message has been validated and recorded.`;
    form.reset();
  });
}

// 7. Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initThemeToggle();
  renderProjects("all");
  initContactForm();

  const filterButtons = document.querySelectorAll(".btn-filter");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});