/* Portfolio rendering and interactions */
document.documentElement.classList.add("js");
const C = window.PORTFOLIO_CONFIG;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let returnFocusTarget = null;

const icons = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .7Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.3 3.9A2.4 2.4 0 1 1 5.3 9a2.4 2.4 0 0 1 0-5.1ZM3.2 10.7h4.2V21H3.2Zm6.8 0h4v1.4h.1c.6-1 2-2 4-2 4.3 0 5.1 2.8 5.1 6.4V21h-4.2v-4c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V21h-4.2V10.7Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2Zm-.4 4.2-7.6 4.7-7.6-4.7V6l7.6 4.7L19.6 6v2.2Z"/></svg>',
  careerezi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 17.9V15h2.9l.4-3H13V9.8c0-.9.3-1.5 1.6-1.5h1.7V5.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V12H7v3h2.6v4.9A8 8 0 1 1 13 19.9Z"/></svg>',
  location: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24"><path d="M18 2H6v2H2v3c0 3 2 5 5 5.7A6 6 0 0 0 11 16v2H7v2h10v-2h-4v-2a6 6 0 0 0 4-3.3C20 12 22 10 22 7V4h-4V2ZM4 7V6h2v4.6A4 4 0 0 1 4 7Zm16 0a4 4 0 0 1-2 3.6V6h2v1Z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 2.2 2.9 6 6.6 1-4.8 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.8-4.6 6.6-1L12 2.2Z"/></svg>',
  award: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 1 0 7 7 7 7 0 0 0-7-7Zm-3 12.3L7 22l5-3 5 3-2-7.7A8.7 8.7 0 0 1 12 15a8.7 8.7 0 0 1-3-.7Z"/></svg>',
  code: '<svg viewBox="0 0 24 24"><path d="m8.7 16.6-4.6-4.6 4.6-4.6L7.3 6 1 12l6.3 6 1.4-1.4Zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6.3 6-6.3 6-1.4-1.4Zm-1.8-11h-3l-4 13h3l4-13Z"/></svg>'
};

function socialMarkup() {
  const p = C.personal;
  const email = configuredEmail();
  return [
    ["github", p.github, "GitHub"],
    ["linkedin", p.linkedin, "LinkedIn"],
    ["email", email ? `mailto:${email}` : "#contact", "Email"],
    ["careerezi", p.careerezi, "Careerezi"]
  ].filter(([, url]) => url).map(([key, url, label]) =>
    `<a class="social-link" href="${url}" ${key !== "email" && url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} aria-label="${label}">${icons[key]}</a>`
  ).join("");
}

function setPersonalData() {
  const p = C.personal;
  $("#hero-name").textContent = p.name;
  $("#hero-intro").textContent = p.intro;
  $("#profile-image").src = p.profileImage || "assets/images/profile.svg";
  $("#profile-image").alt = p.name;
  $("#hero-socials").innerHTML = socialMarkup();
  $("#footer-socials").innerHTML = socialMarkup();

  $("#profile-image").addEventListener("error", () => $(".profile-wrap").classList.add("image-failed"));
  const socialImage = document.querySelector('meta[property="og:image"]');
  if (socialImage) socialImage.setAttribute("content", p.profileImage || "assets/images/profile.svg");
  const copyright = $(".copyright");
  if (copyright) copyright.textContent = `© ${new Date().getFullYear()} ${p.name}`;
}

function configuredEmail() {
  return [C.personal.email, C.emailFallback].find(email =>
    email && email !== "YOUR_EMAIL_HERE" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) || "";
}

function renderStats() {
  const stats = [[String(C.projects.length), "Projects"], ["MERN", "Stack"], ["AI/ML", "Learner"], ["Top", "Performer"]];
  $("#stats-grid").innerHTML = stats.map(([strong, span]) => `<article class="stat-card reveal"><strong>${strong}</strong><span>${span}</span></article>`).join("");
}

function renderSkills(activeCategory = C.skills[0].category) {
  $("#skill-tabs").innerHTML = C.skills.map(group =>
    `<button class="skill-tab ${group.category === activeCategory ? "active" : ""}" type="button" role="tab" aria-selected="${group.category === activeCategory}" data-category="${group.category}">${group.category}</button>`
  ).join("");

  const group = C.skills.find(item => item.category === activeCategory);
  $("#skills-grid").innerHTML = Object.entries(group.items).map(([name, value]) =>
    `<article class="skill-card reveal"><div class="skill-card-head"><strong>${name}</strong><span>${value}%</span></div><div class="skill-track"><div class="skill-bar" data-width="${value}"></div></div></article>`
  ).join("");
  observeReveal();
  setTimeout(fillSkillBars, 100);
}

function fillSkillBars() {
  $$(".skill-bar").forEach(bar => bar.style.width = `${bar.dataset.width}%`);
}

function projectCard(project) {
  const initials = project.title.split(" ").map(word => word[0]).slice(0, 2).join("");
  const live = project.live ? `<a class="primary" href="${project.live}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : "";
  const image = project.image ? `<img src="${project.image}" alt="${project.title} project preview" loading="lazy">` : "";
  const imageState = project.image ? "has-image" : "image-failed";
  return `<article class="project-card reveal" data-category="${project.category}" data-slug="${project.slug}" tabindex="0" aria-label="View ${project.title} details">
    <div class="project-image ${imageState}">${image}<div class="project-fallback"><strong>${initials}</strong><span>${project.category} project</span></div></div>
    <div class="project-body"><div class="project-kicker"><span>${project.category}</span><span>${project.tech[0] || "Development"}</span></div><h3>${project.title}</h3><p>${project.description}</p><div class="tag-row">${project.tech.map(tag => `<span class="tag">${tag}</span>`).join("")}</div><div class="project-actions"><a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub</a>${live}</div></div>
  </article>`;
}

function renderProjects() {
  $("#project-filters").innerHTML = ["All", "Full Stack", "Web", "AI"].map((filter, index) =>
    `<button class="filter-button ${index === 0 ? "active" : ""}" type="button" data-filter="${filter}" aria-pressed="${index === 0}">${filter}</button>`
  ).join("");
  $("#projects-grid").innerHTML = C.projects.map(projectCard).join("");
  $$(".project-image img").forEach(img => img.addEventListener("error", () => {
    img.parentElement.classList.remove("has-image");
    img.parentElement.classList.add("image-failed");
  }));
  $$(".project-image img").forEach(img => img.addEventListener("load", () => {
    img.parentElement.classList.add("has-image");
    img.parentElement.classList.remove("image-failed");
  }));
  observeReveal();
  attachCardTilt();
}

function openProjectModal(slug) {
  const project = C.projects.find(item => item.slug === slug);
  if (!project) return;
  returnFocusTarget = document.activeElement;
  $("#modal-body").innerHTML = `<p class="eyebrow">${project.category} project</p><h2 id="modal-title">${project.title}</h2><p>${project.details || project.description}</p><div class="tag-row">${project.tech.map(tag => `<span class="tag">${tag}</span>`).join("")}</div><div class="project-actions"><a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub</a>${project.live ? `<a class="primary" href="${project.live}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ""}</div>`;
  $("#project-modal").classList.add("open");
  $("#project-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  $(".modal-close").focus();
}

function closeModal() {
  $("#project-modal").classList.remove("open");
  $("#project-modal").setAttribute("aria-hidden", "true");
  if (!$("#lightbox").classList.contains("open")) document.body.classList.remove("modal-open");
  if (returnFocusTarget && !$("#lightbox").classList.contains("open")) returnFocusTarget.focus();
  returnFocusTarget = null;
}

function renderAchievements() {
  $("#achievements-grid").innerHTML = C.achievements.map(item => `
    <article class="achievement-card reveal"><div class="achievement-icon">${icons[item.icon] || icons.award}</div>
      <h3>${item.title}</h3><p>${item.text}</p>
      ${item.photo ? `<div class="achievement-photo"><img class="lightbox-trigger" src="${item.photo}" alt="Pavani receiving her first prize at YTC Chintapalli" loading="lazy" onerror="this.closest('.achievement-photo').remove()"></div>` : ""}
      ${item.excellenceImage || item.badgeImage ? `<div class="achievement-images">${[item.excellenceImage, item.badgeImage].filter(Boolean).map(src => `<img class="lightbox-trigger" src="${src}" alt="${item.title}" loading="lazy" onerror="this.remove()">`).join("")}</div>` : ""}
    </article>`).join("");
  const gallery = $("#achievement-gallery");
  gallery.innerHTML = C.achievementGallery.map(item =>
    `<div class="gallery-item"><img class="lightbox-trigger" src="${item.src}" alt="${item.alt}" loading="lazy" onerror="this.closest('.gallery-item').classList.add('image-failed');this.classList.remove('lightbox-trigger');this.removeAttribute('src');this.alt='Photo not added yet'"></div>`
  ).join("");
  gallery.hidden = C.achievementGallery.length === 0;
  observeReveal();
}

function renderTimeline() {
  $("#timeline").innerHTML = C.timeline.map(item => `
    <article class="timeline-item reveal"><span class="timeline-dot"></span><div class="timeline-card">${item.date ? `<span class="timeline-date">${item.date}</span>` : ""}<h3>${item.title}</h3><p>${item.text}</p></div></article>
  `).join("");
  observeReveal();
}

function renderExperience() {
  $("#experience-grid").innerHTML = C.experience.map(item => `
    <article class="experience-card reveal"><span class="experience-meta">${item.organization}${item.location ? ` · ${item.location}` : ""}${item.date ? ` · ${item.date}` : ""}</span><h3>${item.title}</h3><p>${item.text}</p></article>
  `).join("");
  observeReveal();
}

function renderCertificates() {
  $("#cert-grid").innerHTML = C.certificates.map((cert, index) => `
    <article class="cert-card reveal"><div class="cert-image">
      ${cert.image ? `<img class="lightbox-trigger" src="${cert.image}" alt="${cert.title} certificate" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><div class="cert-fallback" style="display:none">${cert.title}</div>` : `<a class="cert-preview" href="${cert.document || "#"}" target="_blank" rel="noopener noreferrer"><span>Certificate document</span><strong>${cert.title}</strong><span>Open PDF ↗</span></a>`}
    </div><div class="cert-body"><h3>${cert.title}</h3><p><strong>Issuer:</strong> ${cert.issuer}</p>${cert.trainer ? `<p><strong>Trainer:</strong> ${cert.trainer}</p>` : ""}${cert.completed ? `<p>Completed: ${cert.completed}</p>` : ""}${cert.issued ? `<p>Issued: ${cert.issued}</p>` : ""}<div class="cert-actions">${cert.image ? `<button type="button" data-cert-index="${index}">View image</button>` : ""}${cert.document ? `<a href="${cert.document}" target="_blank" rel="noopener noreferrer">Open full PDF</a>` : ""}${cert.verify ? `<a href="${cert.verify}" target="_blank" rel="noopener noreferrer">Verify</a>` : ""}</div></div></article>
  `).join("");
  observeReveal();
}

function renderContact() {
  const p = C.personal;
  const email = configuredEmail();
  const emailHref = email ? `mailto:${email}` : "#contact-form";
  $("#contact-panel").innerHTML = `
    <h3>Contact details</h3><p>Use the message form to get in touch about projects, collaboration, or opportunities.</p>
    <div class="contact-item"><div class="contact-icon">${icons.email}</div><div><strong>Email</strong><a href="${emailHref}">${email || "Email address not configured"}</a></div></div>
    <div class="contact-item"><div class="contact-icon">${icons.github}</div><div><strong>GitHub</strong><a href="${p.github}" target="_blank" rel="noopener noreferrer">${p.github.replace("https://", "")}</a></div></div>
    <div class="contact-item"><div class="contact-icon">${icons.linkedin}</div><div><strong>LinkedIn</strong><a href="${p.linkedin}" target="_blank" rel="noopener noreferrer">View profile</a></div></div>
    <div class="contact-item"><div class="contact-icon">${icons.careerezi}</div><div><strong>Careerezi</strong><a href="${p.careerezi}" target="_blank" rel="noopener noreferrer">View profile</a></div></div>
    <div class="contact-item"><div class="contact-icon">${icons.location}</div><div><strong>Location</strong><span>${p.location}</span></div></div>`;
  $("#contact-form-note").textContent = C.formEndpoint
    ? "Your message will be sent using the configured contact service."
    : email
      ? "Submitting opens your email app with the message ready to send."
      : "The message form needs a contact email address before it can deliver messages.";
  observeReveal();
}

function observeReveal() {
  const elements = $$(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(element => element.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  elements.forEach(element => observer.observe(element));
}

function attachCardTilt() {
  if (matchMedia("(pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $$(".project-card").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingCardRect ? card.getBoundingCardRect() : card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  });
}

function setupTyping() {
  const text = $("#typing-text");
  const roles = C.personal.roles;
  let roleIndex = 0, charIndex = 0, deleting = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { text.textContent = roles[0]; return; }
  function tick() {
    const role = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    text.textContent = role.slice(0, charIndex);
    if (!deleting && charIndex === role.length) { deleting = true; setTimeout(tick, 1400); }
    else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(tick, 300); }
    else setTimeout(tick, deleting ? 35 : 65);
  }
  tick();
}

function setupNavigation() {
  const header = $(".site-header");
  const toggle = $(".nav-toggle");
  const links = $("#nav-links");
  const setMenu = open => {
    toggle.classList.toggle("open", open);
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  };
  toggle.addEventListener("click", () => {
    setMenu(!links.classList.contains("open"));
  });
  $$("#nav-links a").forEach(link => link.addEventListener("click", () => {
    setMenu(false);
  }));
  document.addEventListener("click", event => {
    if (links.classList.contains("open") && !event.target.closest(".navbar")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && links.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });
  const sections = $$("main section[id]");
  function updateScroll() {
    header.classList.toggle("scrolled", scrollY > 20);
    $("#back-to-top").classList.toggle("visible", scrollY > 600);
    const height = document.documentElement.scrollHeight - innerHeight;
    $("#scroll-progress").style.width = `${height > 0 ? (scrollY / height) * 100 : 0}%`;
    let current = "hero";
    sections.forEach(section => { if (scrollY >= section.offsetTop - 140) current = section.id; });
    $$("#nav-links a").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
  }
  addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
  $("#back-to-top").addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
}

function setupFilters() {
  $("#project-filters").addEventListener("click", event => {
    const button = event.target.closest(".filter-button");
    if (!button) return;
    $$(".filter-button").forEach(item => { item.classList.remove("active"); item.setAttribute("aria-pressed", "false"); });
    button.classList.add("active"); button.setAttribute("aria-pressed", "true");
    const filter = button.dataset.filter;
    $$(".project-card").forEach(card => card.classList.toggle("filtered-out", filter !== "All" && card.dataset.category !== filter));
  });
  $("#skill-tabs").addEventListener("click", event => {
    const tab = event.target.closest(".skill-tab");
    if (tab) renderSkills(tab.dataset.category);
  });
}

function setupModalsAndLightbox() {
  $("#projects-grid").addEventListener("click", event => {
    if (event.target.closest("a")) return;
    const card = event.target.closest(".project-card");
    if (card) openProjectModal(card.dataset.slug);
  });
  $("#projects-grid").addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches(".project-card")) {
      event.preventDefault();
      openProjectModal(event.target.closest(".project-card").dataset.slug);
    }
  });
  $$("[data-close-modal]").forEach(element => element.addEventListener("click", closeModal));
  document.addEventListener("keydown", event => {
    const modalOpen = $("#project-modal").classList.contains("open");
    const lightboxOpen = $("#lightbox").classList.contains("open");
    if (event.key === "Escape") {
      if (modalOpen) closeModal();
      if (lightboxOpen) closeLightbox();
      return;
    }
    if (event.key !== "Tab" || (!modalOpen && !lightboxOpen)) return;
    const panel = lightboxOpen ? $("#lightbox") : $(".modal-card");
    const focusable = $$("a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])", panel)
      .filter(element => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  document.addEventListener("click", event => {
    const lightboxTrigger = event.target.closest(".lightbox-trigger");
    if (lightboxTrigger) openLightbox(lightboxTrigger.src, lightboxTrigger.alt);
  });
  $("#cert-grid").addEventListener("click", event => {
    const button = event.target.closest("[data-cert-index]");
    if (!button) return;
    const cert = C.certificates[Number(button.dataset.certIndex)];
    openLightbox(cert.image, cert.title);
  });
  $(".lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", event => { if (event.target === $("#lightbox")) closeLightbox(); });
}

function openLightbox(src, alt) {
  returnFocusTarget = document.activeElement;
  $("#lightbox-image").src = src;
  $("#lightbox-image").alt = alt;
  $("#lightbox").classList.add("open");
  $("#lightbox").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  $(".lightbox-close").focus();
}
function closeLightbox() {
  $("#lightbox").classList.remove("open");
  $("#lightbox").setAttribute("aria-hidden", "true");
  if (!$("#project-modal").classList.contains("open")) document.body.classList.remove("modal-open");
  if (!$("#project-modal").classList.contains("open") && returnFocusTarget) returnFocusTarget.focus();
  returnFocusTarget = null;
}

function setupForm() {
  const form = $("#contact-form");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!validateForm()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    if (C.formEndpoint) {
      try {
        const response = await fetch(C.formEndpoint, { method: "POST", headers: { "Accept": "application/json" }, body: new FormData(form) });
        if (!response.ok) throw new Error("Submission failed");
        showToast("Thanks! Your message has been sent.");
        form.reset();
      } catch (error) {
        showToast("Unable to send. Opening your email app instead.", true);
        openMailto(data);
      }
    } else {
      if (configuredEmail()) {
        showToast("Opening your email app...");
        openMailto(data);
      } else {
        showToast("Email delivery isn't configured yet. Add your email in config.js.", true);
      }
    }
  });
  $$("input, textarea", form).forEach(field => field.addEventListener("input", () => clearFieldError(field)));
}

function validateForm() {
  const form = $("#contact-form");
  let valid = true;
  const fields = {
    name: value => value.trim() ? "" : "Please enter your name.",
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Please enter a valid email address.",
    subject: value => value.trim() ? "" : "Please enter a subject.",
    message: value => value.trim().length >= 20 ? "" : "Message must be at least 20 characters."
  };
  Object.entries(fields).forEach(([name, validate]) => {
    const field = form.elements[name];
    const error = validate(field.value);
    $(`[data-error-for="${name}"]`).textContent = error;
    field.classList.toggle("invalid", Boolean(error));
    field.setAttribute("aria-invalid", Boolean(error));
    if (error) valid = false;
  });
  if (!valid) $(".field input.invalid, .field textarea.invalid", form)?.focus();
  return valid;
}
function clearFieldError(field) {
  field.classList.remove("invalid");
  field.setAttribute("aria-invalid", "false");
  $(`[data-error-for="${field.name}"]`).textContent = "";
}
function openMailto(data) {
  const email = configuredEmail();
  if (!email) return false;
  const subject = encodeURIComponent(data.subject);
  const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
  location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  return true;
}
function showToast(message, error = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("error", error);
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}

function setupJsonLd() {
  const p = C.personal;
  const schema = {
    "@context": "https://schema.org", "@type": "Person", name: p.name,
    jobTitle: p.role,
    address: { "@type": "PostalAddress", addressRegion: "Andhra Pradesh", addressCountry: "India" },
    sameAs: [p.github, p.linkedin, p.careerezi].filter(Boolean)
  };
  if (configuredEmail()) schema.email = configuredEmail();
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && canonical.href && !canonical.href.includes("CANONICAL_URL_HERE")) schema.url = canonical.href;
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

setPersonalData();
renderStats();
renderSkills();
renderProjects();
renderAchievements();
renderTimeline();
renderExperience();
renderCertificates();
renderContact();
setupTyping();
setupNavigation();
setupFilters();
setupModalsAndLightbox();
setupForm();
setupJsonLd();
observeReveal();
