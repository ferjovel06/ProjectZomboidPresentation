gsap.registerPlugin(ScrollTrigger);

// Animaciones de entrada del hero (no dependen de scroll)
gsap.from(".logo", {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
});

gsap.from(".hero h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: "power2.out"
});

gsap.to(".scroll-down", {
    y: 10,
    repeat: -1,
    yoyo: true,
    duration: 1,
    ease: "power1.inOut"
});

document.querySelectorAll(".fade-out-section").forEach((section) => {
    gsap.to(section, {
        opacity: 0,
        scale: 0.95,
        scrollTrigger: {
            trigger: section.closest(".fade-wrapper") || section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
        }
    });
});

// Efecto "aparece al hacer scroll": aplica a cualquier elemento con clase .reveal
document.querySelectorAll(".reveal").forEach((section) => {
    gsap.from(section, {
        opacity: 0,
        y: 100,
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 30%",
            scrub: true,
        }
    });
});

// Animaciones específicas de la sección "about"
gsap.from(".about-card", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    x: -100,
    duration: 2.5,
    ease: "power2.out"
});

gsap.from(".about-image", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    x: 100,
    duration: 2.5,
    ease: "power2.out"
});

gsap.from(".about-image img", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 75%"
    },
    scale: 0.85,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

// Moodles

const severityColors = { baja: "#6ecb63", media: "#ffc84a", alta: "#ff5f56" };

const grid = document.querySelector(".moodles-grid");
const filtersBar = document.querySelector(".moodles-filters");

grid.innerHTML = moodles.map(moodle => `
    <article class="moodle" data-category="${moodle.category}" tabindex="0" style="--severity-color: ${severityColors[moodle.severity]}">
        <span class="severity-dot" title="Severidad: ${moodle.severity}"></span>

        <img
            src="${moodle.image}"
            alt="${moodle.title}"
            loading="lazy">

        <span class="moodle-label">${moodle.title}</span>

        <div class="tooltip">
            <h3>${moodle.title}</h3>
            <p>${moodle.description}</p>

            <h4 style="margin-top: 1rem;">Cómo solucionarlo</h4>

            <ul style="margin-top: 0.5rem; list-style-type: disc; padding-left: 1.5rem;">
                ${moodle.solution.map(item => `<li>${item}</li>`).join("")}
            </ul>
        </div>
    </article>
`).join("");

// Filtros por categoría
const categories = ["Todos", ...new Set(moodles.map(m => m.category))];

filtersBar.innerHTML = categories.map((cat, i) => `
    <button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${cat}">${cat}</button>
`).join("");

filtersBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    filtersBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    grid.querySelectorAll(".moodle").forEach(moodle => {
        const show = filter === "Todos" || moodle.dataset.category === filter;
        moodle.style.display = show ? "" : "none";
    });
});

// Abrir/cerrar tooltip con tap (móvil) o click (desktop), además del hover
grid.addEventListener("click", (e) => {
    const moodle = e.target.closest(".moodle");
    if (!moodle) return;

    const wasActive = moodle.classList.contains("active");
    grid.querySelectorAll(".moodle.active").forEach(m => m.classList.remove("active"));
    if (!wasActive) moodle.classList.add("active");
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".moodle")) {
        grid.querySelectorAll(".moodle.active").forEach(m => m.classList.remove("active"));
    }
});

// Animaciones específicas de la sección "survival"
gsap.from(".survival-card", {
    scrollTrigger: {
        trigger: ".survival",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power2.out"
});

gsap.from(".moodle", {
    scrollTrigger: {
        trigger: ".moodles-grid",
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 20,
    stagger: 0.05,
    duration: 0.5,
    ease: "power2.out"
});

// Animaciones específicas de la sección "construction"
const constructionGrid = document.querySelector(".construction-grid");
const constructionFilters = document.querySelector(".construction-filters");

constructionGrid.innerHTML = construcciones.map(item => `
    <article class="construction-item" data-category="${item.category}">
        <div class="construction-media">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <span class="tag">${item.category}</span>
        </div>
        <i class="${item.icon}"></i>
        <div class="construction-body">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="requires"><strong>Requiere:</strong> ${item.requires}</div>
        </div>
    </article>
`).join("");

// Filtros por categoría (Construcción / Sustento)
const constructionCategories = ["Todos", ...new Set(construcciones.map(item => item.category))];

constructionFilters.innerHTML = constructionCategories.map((cat, i) => `
    <button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${cat}">${cat}</button>
`).join("");

constructionFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    constructionFilters.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    constructionGrid.querySelectorAll(".construction-item").forEach(item => {
        const show = filter === "Todos" || item.dataset.category === filter;
        item.style.display = show ? "" : "none";
    });
});

// Animaciones específicas de la sección "construction"
gsap.from(".construction-card", {
    scrollTrigger: {
        trigger: ".construction",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power2.out"
});

gsap.from(".construction-item", {
    scrollTrigger: {
        trigger: ".construction-grid",
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 20,
    stagger: 0.08,
    duration: 0.5,
    ease: "power2.out"
});

// Línea de tiempo del Knox Event

const timelineTrack = document.querySelector(".timeline-track");

timelineTrack.innerHTML = `<div class="timeline-line"></div>` + lineaDeTiempo.map(item => `
    <article class="timeline-item">
        <span class="timeline-dot"></span>
        <div class="timeline-day">${item.day}</div>
        <div class="timeline-date">${item.date}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
    </article>
`).join("");

gsap.from(".timeline-card", {
    scrollTrigger: {
        trigger: ".timeline",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power2.out"
});

// La línea se va "dibujando" a medida que se hace scroll por la sección
gsap.to(".timeline-line", {
    scaleY: 1,
    ease: "none",
    scrollTrigger: {
        trigger: ".timeline-track",
        start: "top 75%",
        end: "bottom 60%",
        scrub: 0.5
    }
});

// Cada evento aparece individualmente al entrar en pantalla, junto con su punto
document.querySelectorAll(".timeline-item").forEach((item) => {
    const dot = item.querySelector(".timeline-dot");

    gsap.timeline({
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    })
        .from(item, {
            opacity: 0,
            x: -30,
            duration: 0.6,
            ease: "power2.out"
        })
        .fromTo(dot,
            { scale: 0 },
            { scale: 1, duration: 0.4, ease: "back.out(3)" },
            "-=0.3"
        );
});

// Teorías sobre el origen

const theoriesList = document.querySelector(".theories-list");

theoriesList.innerHTML = teorias.map((teoria, i) => `
    <details class="theory-item" ${i === 0 ? "open" : ""}>
        <summary>
            <i class="${teoria.icon} theory-icon"></i>
            <span>${teoria.title}</span>
            <i class="fa-solid fa-chevron-down theory-chevron"></i>
        </summary>
        <div class="theory-body">
            <p>${teoria.description}</p>
            ${teoria.evidence ? `
                <ul>
                    ${teoria.evidence.map(e => `
                        <li>${e.text}${e.link ? ` <a href="${e.link}" target="_blank" rel="noopener">[fuente]</a>` : ""}</li>
                    `).join("")}
                </ul>
            ` : ""}
            ${teoria.source ? `<p><a href="${teoria.source}" target="_blank" rel="noopener">Ver fuente</a></p>` : ""}
        </div>
    </details>
`).join("");

gsap.from(".theories-card", {
    scrollTrigger: {
        trigger: ".theories",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power2.out"
});

gsap.from(".theory-item", {
    scrollTrigger: {
        trigger: ".theories-list",
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 20,
    stagger: 0.1,
    duration: 0.5,
    ease: "power2.out"
});

// Rain effect
const rainAmount =
    window.innerWidth < 768
        ? 250
        : 600;

(function () {

    window.requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame;

    var canvas = document.querySelector("canvas");
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight;
    var ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "source-over";
    var particles = [];
    var pIndex = 0;
    var x, y, frameId;

    function Dot(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.width = w;
        this.height = h;
        particles[pIndex] = this;
        this.id = pIndex;
        pIndex++;
        this.life = 0;
        this.maxlife = getRandom(1, 3);
        this.alpha = getRandom(0.01, 0.2);

    };

    Dot.prototype.draw = function (x, y) {
        ctx.strokeStyle = "rgba(125, 125, 125, " + this.alpha + "" + ")";
        ctx.beginPath();
        ctx.moveTo(this.x + this.x / 2, this.y + this.y / 2);
        ctx.lineTo(this.x + this.x / 2 + this.width / 2, this.y + this.y / 2 + this.height);
        ctx.closePath();
        ctx.stroke();
        this.life++;
        if (this.life >= this.maxlife) {
            delete particles[this.id];
        }
    }

    window.addEventListener("resize", function () {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        x = canvas.width / 2;
        y = canvas.height / 2;
    });

    function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < 300; i++) {
            particles.push(new Dot(
                canvas.width * Math.random() * 2 - canvas.width / 2,
                canvas.height * Math.random(),
                getRandom(-15, 15),
                getRandom(70, 150)
            ));
        }

        for (var i in particles) {
            particles[i].draw();
        }
        frameId = requestAnimationFrame(loop);
    }

    loop();

    function getRandom(min, max) {
        return Math.random() * (max - min) + min;
    }

})();