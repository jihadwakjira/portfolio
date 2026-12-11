import { projects } from "./projects-data.js";

const projectsGrid = document.querySelector("#projects-grid");

function learningPreview() {
  return `
    <div class="mock-window" aria-hidden="true">
      <div class="mock-sidebar">
        <div class="mock-logo"><span>▣</span> skillspring</div>
        <div class="mock-lines"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="mock-content">
        <strong>Welcome back, learner 👋</strong>
        <small>Keep growing. One lesson at a time.</small>
        <div class="mock-course">
          <span>&lt;/&gt;</span><b>Web Development Essentials</b>
          <div class="mock-progress"></div>
        </div>
      </div>
    </div>
  `;
}

function aiPreview() {
  return `
    <div class="leaf-mark" aria-hidden="true">
      <span class="leaf-icon">♧</span>
      <strong>Healthy plants. Better harvests.</strong>
      <small>Plant health insights powered by AI</small>
    </div>
  `;
}

function renderProjects() {
  projectsGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <div class="project-preview ${project.preview}">
            ${project.preview === "learning" ? learningPreview() : aiPreview()}
          </div>
          <div class="project-content">
            <span class="project-category">${project.category}</span>
            <div class="project-title-row">
              <h3>${project.title}</h3>
              <span aria-hidden="true">↗</span>
            </div>
            <p>${project.description}</p>
            <div class="tags">
              ${project.technologies.map((technology) => `<span>${technology}</span>`).join("")}
            </div>
            <div class="project-links">
              <a href="${project.github}" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="${project.live}">Explore project ↗</a>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

renderProjects();

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function closeMenu() {
  menuToggle.classList.remove("active");
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("nav-open", isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

const header = document.querySelector(".site-header");
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...mainNav.querySelectorAll("a")];

function updateOnScroll() {
  header.classList.toggle("scrolled", window.scrollY > 20);

  const current = sections.reduce((active, section) => {
    return window.scrollY >= section.offsetTop - 180 ? section.id : active;
  }, "top");

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", updateOnScroll, { passive: true });
updateOnScroll();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const contactForm = document.querySelector("#contact-form");
const formStatus = contactForm.querySelector(".form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(formData.get("subject"));
  const body = encodeURIComponent(
    `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`
  );

  formStatus.textContent = "Opening your email app...";
  window.location.href = `mailto:jihadwakjira@example.com?subject=${subject}&body=${body}`;
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
