"use strict";

const employees = [
  {
    name: "R.R. Sandamal",
    department: "Warehouse",
    designation: "Production Employee",
    years: 5,
    image: "images/employees/R.R.Sandamal.JPG"
  },
  {
    name: "T.N. Sandarekha",
    department: "Customer Care",
    designation: "Customer Service Assistant",
    years: 5,
    image: "images/employees/T.N.Sandarekha.jpg"
  },
  {
    name: "V.U. Rohana",
    department: "Roll Fabrication",
    designation: "Production Employee",
    years: 10,
    image: "images/employees/V.U.Rohana.JPG"
  },
  {
    name: "H. Wijayananda",
    department: "Fabricating",
    designation: "Production Employee",
    years: 10,
    image: "images/employees/H.Wijayananda.JPG"
  },
  {
    name: "D.G.K.K. Gunaweera",
    department: "Engineering",
    designation: "Assistant Manager - Engineering",
    years: 10,
    image: "images/employees/D%20G%20K%20K%20Gunaweera.jpg"
  },
  {
    name: "M.D.A. Maduranga",
    department: "Fabricating",
    designation: "Production Employee",
    years: 10,
    image: "images/employees/M.D.A.Maduranga.JPG"
  },
  {
    name: "M.D.T. Perera",
    department: "Slicing",
    designation: "Production Employee",
    years: 10,
    image: "images/employees/M.D.T.Perera.JPG"
  },
  {
    name: "W.A.D.D.C. Jayarathna",
    department: "Slicing",
    designation: "Production Employee",
    years: 10,
    image: "images/employees/W.A.D.D.C.Jayarathna.jpg"
  }
];

const slides = [
  { type: "opening", section: "WELCOME" },
  { type: "award-intro", years: 5, section: "5 YEARS OF SERVICE" },
  ...employees.filter((employee) => employee.years === 5).map((employee) => ({ type: "employee", employee, section: "5 YEARS OF SERVICE" })),
  { type: "award-intro", years: 10, section: "10 YEARS OF SERVICE" },
  ...employees.filter((employee) => employee.years === 10).map((employee) => ({ type: "employee", employee, section: "10 YEARS OF SERVICE" })),
  { type: "thanks", section: "WITH GRATITUDE" }
];

const presentation = document.querySelector("#presentation");
const slideContent = document.querySelector("#slide-content");
const announcer = document.querySelector("#announcer");
const controlMessage = document.querySelector("#control-message");

let currentIndex = 0;
let isPlaying = true;
const durationMs = 8000;
let remainingMs = durationMs;
let timerStartedAt = 0;
let slideTimer = null;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderOpening() {
  return `
    <article class="slide opening-slide">
      <p class="opening-org cinematic-reveal" style="--reveal-delay: .08s">INOAC POLYMER LANKA</p>
      <h1 class="opening-title cinematic-reveal" style="--reveal-delay: .18s">BONENKAI<span>2026</span></h1>
      <div class="opening-rule cinematic-reveal" style="--reveal-delay: .34s" aria-hidden="true"></div>
      <p class="eyebrow cinematic-reveal" style="--reveal-delay: .42s">SERVICE AWARDS CEREMONY</p>
      <p class="opening-tagline cinematic-reveal" style="--reveal-delay: .5s">Celebrating Our Loyalty &amp; Commitment.</p>
    </article>`;
}

function renderAwardIntro(years) {
  return `
    <article class="slide section-slide">
      <p class="eyebrow section-eyebrow">A MILESTONE WORTH CELEBRATING</p>
      <h1 class="title section-title"><span class="milestone-number">${years}</span> Years <span class="gold-text">of Service</span></h1>
      <p class="subheading section-subheading">Introducing our ${years}-year service award recipients.</p>
      <div class="section-rule" aria-hidden="true"></div>
    </article>`;
}

function renderEmployee(employee) {
  const name = escapeHtml(employee.name);
  const department = escapeHtml(employee.department);
  const designation = escapeHtml(employee.designation);
  const image = escapeHtml(employee.image);
  return `
    <article class="slide recognition-slide">
      <div class="fireworks" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="recognition-copy">
        <p class="eyebrow reveal" style="--reveal-delay: .12s">SERVICE AWARD RECIPIENT</p>
        <h1 class="employee-name reveal" style="--reveal-delay: .02s">${name}</h1>
        <div class="recognition-meta reveal" style="--reveal-delay: .55s">
          <div class="meta-row"><span class="meta-label">Department</span><span class="meta-value">${department}</span></div>
          <div class="meta-row"><span class="meta-label">Designation</span><span class="meta-value">${designation}</span></div>
        </div>
        <div class="service-badge reveal" style="--reveal-delay: 1.08s">Service Recognition: ${employee.years} YEARS</div>
      </div>
      <div class="portrait-stage reveal reveal--portrait" style="--reveal-delay: 1.72s">
        <span class="portrait-halo" aria-hidden="true"></span>
        <figure class="portrait-wrap">
          <div class="portrait-frame">
            <img src="${image}" alt="Portrait of ${name}" data-employee-name="${name}">
            <div class="portrait-placeholder" hidden>
              <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="22" r="11"/><path d="M12 55c1-12 8-19 20-19s19 7 20 19"/></svg>
              <span>${name}</span>
            </div>
          </div>
          <figcaption class="portrait-caption"><span>INOAC POLYMER LANKA</span><span>${employee.years} YEARS OF SERVICE</span></figcaption>
        </figure>
      </div>
    </article>`;
}

function renderThanks() {
  return `
    <article class="slide thanks-slide">
      <p class="thanks-kicker cinematic-reveal" style="--reveal-delay: .08s">INOAC POLYMER LANKA · BONENKAI 2026</p>
      <h1 class="thanks-stack cinematic-reveal" style="--reveal-delay: .18s"><span>OUR PEOPLE</span><span>OUR STRENGTH</span><span>OUR FUTURE</span></h1>
      <p class="thanks-copy cinematic-reveal" style="--reveal-delay: .34s">Thank you for your dedication, loyalty and valuable contribution to INOAC Polymer Lanka.</p>
      <p class="thanks-signoff cinematic-reveal" style="--reveal-delay: .44s">Celebrating Our People.<br>Appreciating Our Journey.<br>Building Our Future Together.</p>
      <div class="thanks-separator cinematic-reveal" style="--reveal-delay: .55s" aria-hidden="true">WITH GRATITUDE</div>
    </article>`;
}

function markupForSlide(slide) {
  if (slide.type === "opening") return renderOpening();
  if (slide.type === "award-intro") return renderAwardIntro(slide.years);
  if (slide.type === "employee") return renderEmployee(slide.employee);
  return renderThanks();
}

function applyImageFallbacks() {
  slideContent.querySelectorAll(".portrait-frame img").forEach((image) => {
    const showPlaceholder = () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    };
    image.addEventListener("error", showPlaceholder, { once: true });
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  });
}

function clearSlideTimer() {
  if (slideTimer !== null) {
    window.clearTimeout(slideTimer);
    slideTimer = null;
  }
}

function startSlideTimer() {
  clearSlideTimer();
  if (!isPlaying) return;
  timerStartedAt = performance.now();
  slideTimer = window.setTimeout(advanceAutomatically, remainingMs);
}

function pausePresentation() {
  if (!isPlaying) return;
  remainingMs = Math.max(0, remainingMs - (performance.now() - timerStartedAt));
  isPlaying = false;
  clearSlideTimer();
}

function playPresentation() {
  if (isPlaying) return;
  if (remainingMs <= 0) remainingMs = durationMs;
  isPlaying = true;
  startSlideTimer();
}

function renderCurrentSlide() {
  const slide = slides[currentIndex];
  presentation.classList.toggle("has-employee-slide", slide.type === "employee");
  slideContent.innerHTML = markupForSlide(slide);
  applyImageFallbacks();
  announcer.textContent = `Slide ${currentIndex + 1} of ${slides.length}: ${slide.section}`;
  remainingMs = durationMs;
  startSlideTimer();
}

function moveToSlide(index) {
  pausePresentation();
  currentIndex = Math.max(0, Math.min(slides.length - 1, index));
  renderCurrentSlide();
}

function advanceAutomatically() {
  slideTimer = null;
  if (currentIndex === slides.length - 1) {
    remainingMs = 0;
    isPlaying = false;
    clearSlideTimer();
    return;
  }
  currentIndex += 1;
  renderCurrentSlide();
}

function togglePlay() {
  if (isPlaying) {
    pausePresentation();
    return;
  }
  if (currentIndex === slides.length - 1 && remainingMs <= 0) {
    currentIndex = 0;
    isPlaying = true;
    renderCurrentSlide();
    return;
  }
  playPresentation();
}

function toggleFullscreen() {
  const fullscreenElement = document.fullscreenElement;
  if (fullscreenElement) {
    document.exitFullscreen().catch(() => {
      controlMessage.textContent = "Could not exit fullscreen mode.";
    });
    return;
  }
  if (!presentation.requestFullscreen) {
    controlMessage.textContent = "Fullscreen is not supported by this browser.";
    return;
  }
  presentation.requestFullscreen().catch(() => {
    controlMessage.textContent = "Fullscreen could not be opened. Try using your browser's fullscreen control.";
  });
}

presentation.addEventListener("click", (event) => {
  if (event.target.closest(".topbar")) return;
  moveToSlide(currentIndex + 1);
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target instanceof HTMLElement && ["INPUT", "SELECT", "TEXTAREA"].includes(event.target.tagName)) {
    return;
  }
  if (event.target instanceof HTMLButtonElement && event.code === "Space") {
    return;
  }
  if (event.key === "ArrowRight" || event.key === "PageDown") {
    event.preventDefault();
    moveToSlide(currentIndex + 1);
  } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    moveToSlide(currentIndex - 1);
  } else if (event.code === "Space") {
    event.preventDefault();
    togglePlay();
  } else if (event.key.toLowerCase() === "f") {
    event.preventDefault();
    toggleFullscreen();
  } else if (event.key === "Home") {
    event.preventDefault();
    moveToSlide(0);
  } else if (event.key === "End") {
    event.preventDefault();
    moveToSlide(slides.length - 1);
  }
});

renderCurrentSlide();
