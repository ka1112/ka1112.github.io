const players = {
  p1ng: {
    name: "joker",
    role: "FORTNITE DIVISION",
    image: "assets/p1ng.jpg",
    socials: { x: "https://x.com/ag1yei3ahp" },
    achievements: [
      "PR(Asia) 157位 (2026年10月3日更新)",
      "FNCSメジャー2 グランドファイナル 39位"
    ]
  },
  guppa: {
    name: "guppafv",
    role: "FORTNITE DIVISION",
    image: "assets/guppa_new.jpg",
    socials: {
      x: "https://x.com/BackFxxks",
      youtube: "https://www.youtube.com/@guppafv"
    },
    achievements: [
      "PR(Asia) 235位 (2026年10月3日更新)",
      "ソロ ビクトリーカップ 決勝 6位"
    ]
  },
  makaron: {
    name: "マカロン",
    role: "FORTNITE DIVISION",
    image: "assets/makaron.jpg",
    socials: { x: "https://x.com/makaroonv" },
    achievements: [
      "PR(Asia) 563位 (2026年10月3日更新)",
      "FNCS Div2 21位"
    ]
  }
};

const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-nav]");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  navigation.classList.remove("is-open");
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const open = !navigation.classList.contains("is-open");
    navigation.classList.toggle("is-open", open);
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
    if (open) navigation.querySelector("a")?.focus();
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const header = document.querySelector("[data-header]");

if (header) {
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const modal = document.querySelector("[data-modal]");
const modalName = document.querySelector("#modal-name");
const modalRole = document.querySelector("[data-modal-role]");
const modalPhoto = document.querySelector("[data-modal-photo]");
const modalAchievements = document.querySelector("[data-modal-achievements]");
const modalSocials = document.querySelector("[data-modal-socials]");
const modalClose = document.querySelector("[data-modal-close]");
let lastFocusedElement = null;

function createSocialLink(url, label, text) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.setAttribute("aria-label", label);
  link.textContent = text;
  return link;
}

function openPlayerModal(playerKey, trigger) {
  const player = players[playerKey];
  if (!player || !modal || !modalName || !modalRole || !modalPhoto || !modalAchievements || !modalSocials) return;
  lastFocusedElement = trigger;
  modalName.textContent = player.name;
  modalRole.textContent = player.role;
  modalPhoto.replaceChildren();
  const image = document.createElement("img");
  image.src = player.image;
  image.alt = `${player.name} 選手`;
  modalPhoto.appendChild(image);
  modalAchievements.replaceChildren();
  player.achievements.forEach((achievement) => {
    const item = document.createElement("li");
    item.textContent = achievement;
    modalAchievements.appendChild(item);
  });
  modalSocials.replaceChildren();
  if (player.socials.x) {
    modalSocials.appendChild(createSocialLink(player.socials.x, `${player.name}のXを開く`, "X"));
  }
  if (player.socials.youtube) {
    modalSocials.appendChild(createSocialLink(player.socials.youtube, `${player.name}のYouTubeを開く`, "YouTube"));
  }
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  window.requestAnimationFrame(() => modal.classList.add("is-open"));
  document.body.classList.add("modal-open");
  modalClose?.focus();
}

function closePlayerModal() {
  if (!modal || modal.hidden) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  window.setTimeout(() => {
    modal.hidden = true;
    lastFocusedElement?.focus();
  }, 180);
}

document.querySelectorAll("[data-player]").forEach((button) => {
  button.addEventListener("click", () => openPlayerModal(button.dataset.player, button));
});

modalClose?.addEventListener("click", closePlayerModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closePlayerModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("is-open")) closePlayerModal();
});

const revealTargets = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  contactForm.addEventListener("submit", () => {
    const submit = contactForm.querySelector("button[type='submit']");
    const status = contactForm.querySelector("[data-form-status]");
    if (submit) {
      submit.disabled = true;
      submit.textContent = "送信中…";
    }
    if (status) status.textContent = "送信しています。画面が切り替わるまでお待ちください。";
  });
}

const hero = document.querySelector(".home-hero");

if (hero && !reduceMotion && window.WebGLRenderingContext) {
  const canvas = document.createElement("canvas");
  canvas.className = "hero-webgl";
  canvas.setAttribute("aria-hidden", "true");
  hero.appendChild(canvas);
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "low-power"
  });

  if (gl) {
    const vertexSource = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    const fragmentSource = "precision mediump float;uniform vec2 r;uniform float t;void main(){vec2 u=gl_FragCoord.xy/r;float a=.5+.5*sin(u.x*8.+u.y*5.+t*.35);float b=smoothstep(.08,0.,abs(u.y-(.25+.45*u.x+.05*sin(t*.25))));gl_FragColor=vec4(1.,.68,.08,(a*.025+b*.16));}";

    function makeShader(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    }

    const vertex = makeShader(gl.VERTEX_SHADER, vertexSource);
    const fragment = makeShader(gl.FRAGMENT_SHADER, fragmentSource);

    if (vertex && fragment) {
      const program = gl.createProgram();
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, "p");
      const resolution = gl.getUniformLocation(program, "r");
      const time = gl.getUniformLocation(program, "t");
      let animationFrame = 0;
      let previousFrame = 0;

      function render(now) {
        animationFrame = window.requestAnimationFrame(render);
        if (now - previousFrame < 40) return;
        previousFrame = now;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
        const width = Math.max(1, Math.floor(hero.clientWidth * ratio));
        const height = Math.max(1, Math.floor(hero.clientHeight * ratio));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
        }
        gl.useProgram(program);
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(resolution, width, height);
        gl.uniform1f(time, now * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      animationFrame = window.requestAnimationFrame(render);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          window.cancelAnimationFrame(animationFrame);
        } else {
          previousFrame = 0;
          animationFrame = window.requestAnimationFrame(render);
        }
      });
    } else {
      canvas.remove();
    }
  } else {
    canvas.remove();
  }
}
