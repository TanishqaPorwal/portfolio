const content = window.portfolioContent;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

const renderNavigation = () => {
  const nav = $("#primary-navigation");
  nav.innerHTML = content.navigation.map((item) => `
    <a href="#${item.target}">${escapeHtml(item.label)}</a>
  `).join("");
};

const renderExperience = () => {
  const container = $("#experience-list");
  container.innerHTML = content.experience.map((role, index) => `
    <article class="timeline-card reveal" data-index="${index}">
      <div class="timeline-marker" aria-hidden="true"></div>
      <div class="timeline-logo-wrap">
        <img src="${role.logo}" alt="${escapeHtml(role.logoAlt)}" width="88" height="88" loading="lazy">
      </div>
      <div class="timeline-content">
        <div class="timeline-heading">
          <div><p class="role-title">${escapeHtml(role.title)}</p><h3>${escapeHtml(role.company)}</h3></div>
          <div class="role-meta"><span>${escapeHtml(role.location)}</span><time>${escapeHtml(role.dates)}</time></div>
        </div>
        <ul>${role.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>
      </div>
    </article>
  `).join("");
};

const renderProjects = () => {
  const container = $("#project-list");
  container.innerHTML = content.projects.map((project) => `
    <article class="project-card reveal">
      <div class="project-media ${project.imageClass || ""}">
        <img src="${project.image}" alt="${escapeHtml(project.imageAlt)}" width="800" height="560" loading="lazy">
        <span class="project-status">${escapeHtml(project.status)}</span>
      </div>
      <div class="project-copy">
        <p class="project-eyebrow">${escapeHtml(project.eyebrow)}</p>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="tool-tags">${project.tools.map((tool) => `<span>${escapeHtml(tool)}</span>`).join("")}</div>
      </div>
    </article>
  `).join("");
};

const renderEducation = () => {
  const container = $("#education-list");
  container.innerHTML = content.education.map((entry) => `
    <article class="education-card reveal">
      <div class="education-logo"><img src="${entry.logo}" alt="${escapeHtml(entry.logoAlt)}" width="120" height="120" loading="lazy"></div>
      <div class="education-copy">
        <p class="education-school">${escapeHtml(entry.school)}</p>
        <h3>${escapeHtml(entry.degree)}</h3>
        <p class="education-location">${escapeHtml(entry.location)} · ${escapeHtml(entry.dates)}</p>
        <ul>${entry.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join("")}</ul>
      </div>
    </article>
  `).join("");
};

const renderSkills = () => {
  const container = $("#skills-list");
  container.innerHTML = content.skills.map((group) => `
    <article class="skill-card reveal">
      <p>${escapeHtml(group.title)}</p>
      <div>${group.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
    </article>
  `).join("");
};

const renderLife = () => {
  $("#life-copy").textContent = content.life.gardening;
  $("#climate-copy").textContent = content.life.climate;
  $("#hobby-list").innerHTML = content.life.hobbies.map((hobby) => `<span>${escapeHtml(hobby)}</span>`).join("");
};

const renderProfile = () => {
  const profile = content.profile;
  $("#hero-title").innerHTML = `${escapeHtml(profile.headline)}`;
  $("#hero-subline").textContent = profile.subline;
  $("#hero-caption").textContent = profile.heroCaption;
  $("#hero-date").textContent = new Date().getFullYear();
  $("#availability").textContent = profile.availability;
  $("#footer-copy").textContent = content.footer.line;
  $("#contact-email").textContent = profile.email;
  $("#contact-email-link").href = `mailto:${profile.email}`;
  $("#linkedin-link").href = profile.linkedin;
  $("#linkedin-link").setAttribute("aria-label", "Visit Tanishqa Porwal on LinkedIn");
  $("#copy-email").dataset.email = profile.email;
  $("#download-resume").href = "assets/docs/resume.pdf";
  $("#download-resume").setAttribute("download", "Tanishqa_Porwal_Resume.pdf");
};

renderNavigation();
renderExperience();
renderProjects();
renderEducation();
renderSkills();
renderLife();
renderProfile();

const nav = $("#primary-navigation");
const navToggle = $("#nav-toggle");
const progress = $("#scroll-progress");
const header = $("#site-header");
const sections = $$("main section[id]");
const navAnchors = $$("#primary-navigation a");

const closeMenu = () => {
  navToggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
};

navToggle.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
  document.body.classList.toggle("menu-open", !open);
});

navAnchors.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const updateScrollState = () => {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0;
  progress.style.transform = `scaleX(${amount})`;
  header.classList.toggle("scrolled", scrollTop > 24);

  let activeId = "about";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 160) activeId = section.id;
  });
  navAnchors.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`));
};
window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const revealElements = $$(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

const stickerElements = $$(".draggable-sticker");
stickerElements.forEach((sticker) => {
  let dragState = null;
  sticker.setAttribute("tabindex", "0");
  sticker.setAttribute("role", "button");
  sticker.setAttribute("aria-label", "Draggable decorative sticker. Use arrow keys to move it.");

  const pointerDown = (event) => {
    const rect = sticker.getBoundingClientRect();
    dragState = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
    sticker.classList.add("dragging");
    sticker.setPointerCapture(event.pointerId);
  };
  const pointerMove = (event) => {
    if (!dragState) return;
    const left = Math.max(8, Math.min(window.innerWidth - sticker.offsetWidth - 8, dragState.left + event.clientX - dragState.x));
    const top = Math.max(88, Math.min(window.innerHeight - sticker.offsetHeight - 8, dragState.top + event.clientY - dragState.y));
    sticker.style.left = `${left}px`;
    sticker.style.top = `${top}px`;
  };
  const pointerUp = () => {
    if (!dragState) return;
    sticker.classList.remove("dragging");
    sticker.style.transform = "translate(-50%, -50%) rotate(0deg) scale(1)";
    dragState = null;
  };

  sticker.addEventListener("pointerdown", pointerDown);
  sticker.addEventListener("pointermove", pointerMove);
  sticker.addEventListener("pointerup", pointerUp);
  sticker.addEventListener("pointercancel", pointerUp);
  sticker.addEventListener("keydown", (event) => {
    const keyMoves = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] };
    if (!keyMoves[event.key]) return;
    event.preventDefault();
    const rect = sticker.getBoundingClientRect();
    const x = Math.max(8, Math.min(window.innerWidth - sticker.offsetWidth - 8, rect.left + keyMoves[event.key][0]));
    const y = Math.max(88, Math.min(window.innerHeight - sticker.offsetHeight - 8, rect.top + keyMoves[event.key][1]));
    sticker.style.left = `${x}px`;
    sticker.style.top = `${y}px`;
  });
});

const growEasterEgg = () => {
  const container = $("#garden-sprout");
  const toast = $("#garden-toast");
  container.classList.remove("active");
  void container.offsetWidth;
  container.classList.add("active");
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
};

let heroSproutTaps = 0;
$("#hero-sprout").addEventListener("click", () => {
  heroSproutTaps += 1;
  if (heroSproutTaps >= 5) growEasterEgg();
});
window.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "g" && event.target.tagName !== "INPUT") {
    if (event.key.toLowerCase() === "g") window.sessionStorage.setItem("taq-garden-key", "true");
  }
  if (event.key.toLowerCase() === "w" && window.sessionStorage.getItem("taq-garden-key") === "true") {
    growEasterEgg();
    window.sessionStorage.removeItem("taq-garden-key");
  }
});

$("#copy-email").addEventListener("click", async () => {
  const button = $("#copy-email");
  const status = $("#copy-status");
  try {
    await navigator.clipboard.writeText(button.dataset.email);
    status.textContent = "Email copied!";
  } catch {
    status.textContent = button.dataset.email;
  }
  window.setTimeout(() => { status.textContent = ""; }, 2200);
});

$("#download-resume").addEventListener("click", () => {
  const burst = $("#resume-burst");
  burst.classList.remove("active");
  void burst.offsetWidth;
  burst.classList.add("active");
});
