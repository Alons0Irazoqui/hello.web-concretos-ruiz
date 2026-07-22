const WHATSAPP_NUMBER = "5213312182195";

document.body.classList.add("loading");

const loader = document.getElementById("loader");
const pageStartedAt = performance.now();

window.addEventListener("load", () => {
  const elapsed = performance.now() - pageStartedAt;
  const wait = Math.max(1850 - elapsed, 450);
  window.setTimeout(() => {
    loader?.classList.add("done");
    document.body.classList.remove("loading");
  }, wait);
});

const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const mobMenu = document.getElementById("mob-menu");

function updateNavbar() {
  navbar?.classList.toggle("scrolled", window.scrollY > 24);
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

hamburger?.addEventListener("click", () => {
  const isOpen = mobMenu?.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

mobMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobMenu.classList.remove("open");
    hamburger?.setAttribute("aria-expanded", "false");
  });
});

const marquee = document.getElementById("marquee");
if (marquee) {
  const phrases = [
    "Banquetas",
    "Guarniciones",
    "Andadores",
    "Cocheras",
    "Estacionamientos",
    "Pisos industriales",
    "Estructuras de herrería",
    "Concreto de alta resistencia",
    "Calidad garantizada",
    "Cotización sin compromiso"
  ];
  marquee.innerHTML = [...phrases, ...phrases].map((phrase) => `<span>${phrase}</span>`).join("");
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const counters = document.querySelectorAll(".stat-num");
let countersStarted = false;
const counterObserver = new IntersectionObserver((entries) => {
  if (countersStarted) return;
  if (entries.some((entry) => entry.isIntersecting)) {
    countersStarted = true;
    counters.forEach((counter) => {
      const target = Number(counter.dataset.count || "0");
      const suffix = counter.dataset.suffix || "";
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }
}, { threshold: 0.35 });

const stats = document.getElementById("stats");
if (stats) counterObserver.observe(stats);

const typeWord = document.getElementById("type-word");
if (typeWord) {
  const words = ["resistir", "impresionar", "durar", "trabajar"];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const word = words[wordIndex];
    typeWord.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex += 1;
      window.setTimeout(typeLoop, 84);
      return;
    }

    if (!deleting && charIndex === word.length) {
      deleting = true;
      window.setTimeout(typeLoop, 1250);
      return;
    }

    if (deleting && charIndex > 0) {
      charIndex -= 1;
      window.setTimeout(typeLoop, 42);
      return;
    }

    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    window.setTimeout(typeLoop, 220);
  }

  typeLoop();
}

const canvas = document.getElementById("hero-canvas");
const ctx = canvas?.getContext("2d");
let particles = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const amount = width < 700 ? 32 : 72;
  particles = Array.from({ length: amount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 0.8,
    vx: (Math.random() - 0.5) * 0.24,
    vy: (Math.random() - 0.5) * 0.24,
    a: Math.random() * 0.45 + 0.12
  }));
}

function drawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.fillStyle = `rgba(233, 124, 42, ${p.a})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < particles.length; j += 1) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 118) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.09 * (1 - distance / 118)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawParticles);
}

if (canvas && ctx) {
  resizeCanvas();
  drawParticles();
  window.addEventListener("resize", resizeCanvas);
}

document.querySelectorAll(".fixed-media").forEach((media) => {
  window.addEventListener("scroll", () => {
    if (window.innerWidth < 721) return;
    const rect = media.getBoundingClientRect();
    const offset = rect.top * -0.08;
    media.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  }, { passive: true });
});

const form = document.getElementById("wa-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("f-name");
  const service = document.getElementById("f-service");
  const message = document.getElementById("f-msg");

  if (!name.value.trim()) {
    name.focus();
    return;
  }

  if (!message.value.trim()) {
    message.focus();
    return;
  }

  const text = [
    "Hola Ruiz Concretos, quiero solicitar una cotización sin compromiso.",
    `Nombre: ${name.value.trim()}`,
    `Servicio: ${service.value}`,
    `Detalle: ${message.value.trim()}`
  ].join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
