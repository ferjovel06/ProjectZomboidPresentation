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

// Efecto "capas apiladas": se desvanece y encoge mientras la siguiente sección lo tapa.
// Aplica a cualquier elemento con clase .fade-out-section (debe estar envuelto en .fade-wrapper)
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

const grid = document.querySelector(".moodles-grid");

grid.innerHTML = moodles.map(moodle => `
    <article class="moodle">
        <img
            src="${moodle.image}"
            alt="${moodle.title}"
            loading="lazy">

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

// Rain effect

const rainAmount =
    window.innerWidth < 768
        ? 250
        : 600;

(function(){

  window.requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame;

  var canvas = document.querySelector("canvas");
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight;
  var ctx = canvas.getContext("2d");
  ctx.globalCompositeOperation = "source-over";
  var particles = [];
  var pIndex = 0;
  var x, y, frameId;

  function Dot(x,y,w,h){
    this.x = x;
    this.y = y;
    this.width = w;
    this.height = h;
    particles[pIndex] = this;
    this.id = pIndex;
    pIndex++;
    this.life = 0;
    this.maxlife = getRandom(1,3);
    this.alpha = getRandom(0.01,0.2);

  };

  Dot.prototype.draw = function(x, y){
    ctx.strokeStyle = "rgba(125, 125, 125, " + this.alpha +""+ ")";
    ctx.beginPath();
    ctx.moveTo(this.x+this.x/2, this.y+this.y/2);
    ctx.lineTo(this.x+this.x/2+this.width/2, this.y+this.y/2+this.height);
    ctx.closePath();
    ctx.stroke();
    this.life++;
    if(this.life >= this.maxlife){
      delete particles[this.id];
    }
  }

  window.addEventListener("resize", function(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    x = canvas.width / 2;
    y = canvas.height / 2;
  });

  function loop(){
    ctx.clearRect(0,0, canvas.width, canvas.height);
    for (var i = 0; i < 300; i++) {
      particles.push(new Dot(
        canvas.width*Math.random()*2-canvas.width/2, 
        canvas.height*Math.random(), 
        getRandom(-15,15), 
        getRandom(70,150)
      ));
    }

    for(var i in particles){
      particles[i].draw();
    }
    frameId = requestAnimationFrame(loop);
  }

  loop();

  function getRandom(min, max) {
    return Math.random() * (max - min) + min;
  }

})();