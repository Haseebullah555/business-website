const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const currentPage = location.pathname.split("/").pop() || "index.html";

if (header) {
  header.innerHTML = `
  <nav class="navbar navbar-expand-lg site-navbar sticky-top">
    <div class="container">
      <a class="navbar-brand brand-mark" href="index.html" aria-label="ShaheenSharq home">S<span>✳</span><small>ShaheenSharq</small></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-3">
          <li class="nav-item"><a class="nav-link ${currentPage === "index.html" ? "active" : ""}" href="index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link ${currentPage === "about.html" ? "active" : ""}" href="about.html">About</a></li>
          <li class="nav-item"><a class="nav-link ${currentPage === "services.html" ? "active" : ""}" href="services.html">Services</a></li>
          <li class="nav-item"><a class="nav-link ${currentPage === "portfolio.html" ? "active" : ""}" href="portfolio.html">Portfolio</a></li>
          <li class="nav-item"><button class="theme-toggle" type="button" aria-label="Switch to dark mode"><i class="bi bi-moon-stars" aria-hidden="true"></i></button></li>
          <li class="nav-item ms-lg-2"><a class="btn btn-primary nav-cta" href="contact.html">Let's talk <i class="bi bi-arrow-up-right ms-1"></i></a></li>
        </ul>
      </div>
    </div>
  </nav>`;
}
// Identify the current destination for assistive technology.
const currentNavLink = document.querySelector('.site-navbar a[href="' + currentPage + '"]');
if (currentNavLink) currentNavLink.setAttribute('aria-current', 'page');

const themeToggle = document.querySelector('.theme-toggle');
function updateThemeToggle() {
  if (!themeToggle) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.innerHTML = `<i class="bi ${dark ? 'bi-sun' : 'bi-moon-stars'}" aria-hidden="true"></i>`;
}
updateThemeToggle();
if (themeToggle) themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('nexora-theme', theme); } catch (error) { /* Keep the choice for this page. */ }
  updateThemeToggle();
});
if (footer) {
  footer.innerHTML = `
  <footer class="site-footer"><div class="container"><div class="footer-main row g-4">
    <div class="col-lg-5"><a class="footer-brand" href="index.html">S<span>✳</span> ShaheenSharq</a><p class="footer-copy mt-3">Thoughtful digital experiences.<br>Practical technology. Meaningful progress.</p></div>
    <div class="col-6 col-lg-2"><h6>EXPLORE</h6><a href="about.html">About</a><a href="services.html">Services</a><a href="portfolio.html">Portfolio</a></div>
    <div class="col-6 col-lg-2"><h6>LET'S CONNECT</h6><a href="contact.html">Contact</a><a href="mailto:hello@ShaheenSharq.example">Email us</a></div>
    <div class="col-lg-3"><h6>HAVE A PROJECT?</h6><p class="footer-copy">Let's make something useful together.</p><a class="footer-link" href="contact.html">Start a conversation <i class="bi bi-arrow-up-right"></i></a></div>
  </div><div class="footer-bottom"><span>© <span id="year"></span> ShaheenSharq. Portfolio demonstration project.</span><span>Designed with purpose. Built with care.</span></div></div></footer>`;
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Reveal sections and cards as they enter the viewport.
const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = document.querySelectorAll(
  '.reveal, .service-card, .value-card, .service-detail, .portfolio-card, .section-heading, .page-hero .container, .cta-inner, .contact-form, .about-visual, .dashboard-art'
);
if (!motionReduced && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

// Add depth to the navigation after the visitor starts scrolling.
const updateNavbar = () => header && header.classList.toggle('is-scrolled', window.scrollY > 20);
updateNavbar();
window.addEventListener('scroll', updateNavbar, { passive: true });

// Portfolio category filter.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");
filterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    const filter = button.dataset.filter;
    projectItems.forEach((item) => {
      item.hidden = !(filter === "all" || item.dataset.category === filter);
    });
  }),
);

// Contact form: validate, then prepare an email in the visitor's mail app.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener('input', (event) => {
    if (event.target.matches('input, select, textarea') && contactForm.classList.contains('was-validated')) {
      event.target.setAttribute('aria-invalid', String(!event.target.checkValidity()));
    }
  });
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();
    contactForm.classList.add("was-validated");
    const controls = contactForm.querySelectorAll('input, select, textarea');
    controls.forEach((control) => control.setAttribute('aria-invalid', String(!control.checkValidity())));
    if (!contactForm.checkValidity()) {
      contactForm.querySelector(':invalid')?.focus();
      return;
    }
    const data = new FormData(contactForm);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const subject = data.get("subject");
    const message = data.get("message").trim();
    const body = encodeURIComponent([`Name: ${name}`, `Email: ${email}`, `Service: ${subject}`, '', 'Project details:', message].join('\r\n'));
    const feedback = document.getElementById("formFeedback");
    feedback.textContent =
      "Your email application should open with the message prepared. Please review and send it there.";
    feedback.classList.add("show");
    window.location.href = `mailto:hello@ShaheenSharq.example?subject=${encodeURIComponent("New project enquiry: " + subject)}&body=${body}`;
  });
}

// Pointer tilt is an enhancement for precise pointers and never changes card layout.
const tiltCapability = window.matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.service-card, .service-detail, .value-card').forEach((card) => {
  let frame = 0;
  let bounds;
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    card.classList.remove('is-tilting');
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
    card.style.removeProperty('--spot-x');
    card.style.removeProperty('--spot-y');
  };
  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse' || !tiltCapability.matches || reducedMotionPreference.matches) return;
    bounds = card.getBoundingClientRect();
    card.classList.add('is-tilting');
  });
  card.addEventListener('pointermove', (event) => {
    if (!card.classList.contains('is-tilting') || !bounds || frame) return;
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    frame = requestAnimationFrame(() => {
      card.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
      card.style.setProperty('--tilt-y', `${(x - 0.5) * 8}deg`);
      card.style.setProperty('--spot-x', `${x * 100}%`);
      card.style.setProperty('--spot-y', `${y * 100}%`);
      frame = 0;
    });
  });
  card.addEventListener('pointerleave', reset);
  card.addEventListener('pointercancel', reset);
  reducedMotionPreference.addEventListener?.('change', reset);
  tiltCapability.addEventListener?.('change', reset);
});
