/** Portfolio interactions: responsive navigation, project details and skill tabs. */
(function () {
  "use strict";
  const desktopNav = document.querySelector(".nav-menu");
  let mobileNav = document.querySelector(".mobile-nav");
  let mobileToggle = document.querySelector(".mobile-nav-toggle");
  let overlay = document.querySelector(".mobile-nav-overly");
  if (desktopNav && !mobileNav) {
    mobileNav = desktopNav.cloneNode(true);
    mobileNav.classList.remove("d-none", "d-lg-block");
    mobileNav.classList.add("mobile-nav", "d-lg-none");
    document.body.appendChild(mobileNav);
  }
  if (!mobileToggle) {
    mobileToggle = document.createElement("button");
    mobileToggle.type = "button";
    mobileToggle.className = "mobile-nav-toggle d-lg-none";
    mobileToggle.setAttribute("aria-label", "Toggle navigation");
    mobileToggle.innerHTML = '<i class="bx bx-menu"></i>';
    document.body.appendChild(mobileToggle);
  }
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "mobile-nav-overly";
    document.body.appendChild(overlay);
  }
  const allNavLinks = Array.from(document.querySelectorAll(".nav-menu a[href^='#'], .mobile-nav a[href^='#']"));
  const closeMenu = () => { document.body.classList.remove("mobile-nav-active"); overlay.style.display = "none"; };
  mobileToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("mobile-nav-active");
    overlay.style.display = open ? "block" : "none";
  });
  overlay.addEventListener("click", closeMenu);
  allNavLinks.forEach(link => link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", location.pathname + location.search);
    closeMenu();
  }));
  const sections = Array.from(document.querySelectorAll("section[id]"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-menu li, .mobile-nav li").forEach(item => item.classList.remove("active"));
      document.querySelectorAll('.nav-menu a[href="#' + entry.target.id + '"], .mobile-nav a[href="#' + entry.target.id + '"]').forEach(link => link.parentElement.classList.add("active"));
    }), { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }
  const dataNode = document.getElementById("projectData");
  const dialog = document.getElementById("projectModal");
  if (dataNode && dialog) {
    const projects = JSON.parse(dataNode.textContent);
    const title = document.getElementById("projectModalTitle");
    const date = document.getElementById("projectModalDate");
    const description = document.getElementById("projectModalDescription");
    const tech = document.getElementById("projectModalTech");
    const github = document.getElementById("projectModalGithub");
    document.querySelectorAll(".project-view-btn").forEach(button => button.addEventListener("click", () => {
      const project = projects[Number(button.dataset.project)];
      if (!project) return;
      title.textContent = project.title; date.textContent = project.date; description.textContent = project.description;
      tech.replaceChildren(...project.tech.split(" · ").map(item => { const chip = document.createElement("span"); chip.textContent = item; return chip; }));
      github.href = project.github; dialog.showModal();
    }));
    dialog.querySelector(".modal-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  }
  const typingElement = document.querySelector(".typing[data-typed-items]");
  if (typingElement && window.Typed) {
    const typedItems = typingElement.dataset.typedItems.split(",").map(item => item.trim()).filter(Boolean);
    new Typed(typingElement, {
      strings: ["Coder", "Developer", "AI Enthusiast"],
      loop: true,
      typeSpeed: 65,
      backSpeed: 65,
      backDelay: 900,
      startDelay: 250,
      smartBackspace: false
    });
  }

  const tabs = Array.from(document.querySelectorAll(".skill-tab"));
  const panels = Array.from(document.querySelectorAll(".skill-panel"));
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const selected = tab.dataset.skillTab;
    tabs.forEach(item => { const active = item === tab; item.classList.toggle("active", active); item.setAttribute("aria-selected", String(active)); });
    panels.forEach(panel => panel.classList.toggle("active", panel.dataset.skillPanel === selected));
  }));
})();
