const EMAIL_CONTATO = "raisalazar42@gmail.com";
const WHATSAPP_NUMBER = "5599984952665";
const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/euraisalazar",
  github: "https://github.com/raisalazardev",
  linkedin: "https://www.linkedin.com/in/raisalazar",
  youtube: "https://www.youtube.com/@devraisalazar",
};

const PROJETOS = [
  {
    nome: "X família",
    tipo: "SITE · CARDÁPIO DIGITAL",
    descricao:
      "Cardápio digital da hamburgueria com carrossel de destaques, carrinho e pedido pelo WhatsApp.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://raisalazardev.github.io/x-familia/#menu",
    codigo: "",
    imagem: "assets/projetos/x-familia.webp",
  },
  {
    nome: "Cantinho do Saber",
    tipo: "SITE · REFORÇO ESCOLAR",
    descricao:
      "Site do reforço escolar da professora Geane, em Timbiras (MA), com exercícios e jogos interativos.",
    tecnologias: ["React", "Node.js", "MongoDB"],
    site: "https://cantinhodosabergeane.netlify.app/",
    codigo: "",
    imagem: "assets/projetos/cantinho-do-saber.webp",
  },
  {
    nome: "Alany Oliveira · Sobrancelhas",
    tipo: "LANDING PAGE",
    descricao:
      "Landing page da designer de sobrancelhas Alany Oliveira, com apresentação dos serviços e contato direto.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://alanysobrancelhas.netlify.app/",
    codigo: "",
    imagem: "assets/projetos/alany-sobrancelhas.webp",
  },
];

const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");
const savedTheme = (() => {
  try {
    return localStorage.getItem("tema");
  } catch {
    return null;
  }
})();
if (savedTheme === "light" || savedTheme === "dark")
  root.dataset.theme = savedTheme;
function updateThemeButton() {
  if (!themeButton) return;
  const isDark = root.dataset.theme !== "light";
  themeButton.setAttribute(
    "aria-label",
    isDark ? "Ativar tema claro" : "Ativar tema escuro",
  );
  themeButton.title = isDark ? "Ativar tema claro" : "Ativar tema escuro";
  themeButton.innerHTML = `<span aria-hidden="true">${isDark ? "☼" : "☾"}</span>`;
}
updateThemeButton();
themeButton?.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("tema", root.dataset.theme);
  } catch {
    /* armazenamento indisponível */
  }
  updateThemeButton();
});

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 5000);
}

/* Redes sociais: links sem URL configurada ficam ocultos. */
document.querySelectorAll("[data-social-link]").forEach((link) => {
  const url = SOCIAL_LINKS[link.dataset.socialLink]?.trim() || "";
  if (/^https?:\/\//i.test(url)) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
  } else {
    link.hidden = true;
  }
});

/* Botão flutuante do WhatsApp: o número vem de WHATSAPP_NUMBER */
const whatsappFloat = document.querySelector("#whatsapp-float");
if (whatsappFloat && WHATSAPP_NUMBER.trim()) {
  const text =
    "Olá, Raí! Vim pelo seu site e gostaria de conversar sobre um projeto.";
  whatsappFloat.href = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  whatsappFloat.hidden = false;
}

/* Menu mobile */
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
function closeMenu() {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  mobileNav.hidden = true;
  document.body.classList.remove("menu-open");
}
menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute(
    "aria-label",
    expanded ? "Abrir menu" : "Fechar menu",
  );
  mobileNav.hidden = expanded;
  document.body.classList.toggle("menu-open", !expanded);
});
mobileNav
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

/* Submenu "Soluções": fecha ao clicar em um item, fora dele ou com ESC */
const solutionsMenu = document.querySelector(".nav-solutions");
solutionsMenu
  ?.querySelectorAll(".nav-popover a")
  .forEach((a) =>
    a.addEventListener("click", () => solutionsMenu.removeAttribute("open")),
  );
document.addEventListener("click", (event) => {
  if (solutionsMenu && !solutionsMenu.contains(event.target))
    solutionsMenu.removeAttribute("open");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") solutionsMenu?.removeAttribute("open");
});

/* Formulário de contato */
const contactForm = document.querySelector("#contact-form");
const submitButton = contactForm?.querySelector(".form-submit");
let enviando = false;

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (enviando) return;
  if (!contactForm.reportValidity()) return;

  const data = new FormData(contactForm);
  if (data.get("_honey")) return;

  const subject = `Novo contato pelo portfólio — ${data.get("name")}`;

  enviando = true;
  const textoOriginal = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = "Enviando...";

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const res = await fetch(
      `https://formsubmit.co/ajax/${EMAIL_CONTATO.trim()}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          assunto: data.get("project"),
          mensagem: data.get("message") || "Não informado.",
          _subject: subject,
          _template: "table",
          _replyto: data.get("email"),
          _captcha: "false",
        }),
        signal: controller.signal,
      },
    );

    clearTimeout(timeout);

    const json = await res.json();
    if (!res.ok || String(json.success) !== "true")
      throw new Error("Falha no envio");

    contactForm.reset();
    showToast("Mensagem enviada! Retorno em breve.");
  } catch (error) {
    if (error.name === "AbortError") {
      showToast(
        "O envio demorou mais de 15 segundos. Tente novamente ou use o WhatsApp.",
      );
    } else {
      showToast("Não foi possível enviar agora. Tente pelo WhatsApp.");
    }
  } finally {
    enviando = false;
    submitButton.disabled = false;
    submitButton.innerHTML = textoOriginal;
  }
});

function isUrl(v) {
  return /^https?:\/\//i.test((v || "").trim());
}
function renderProjects() {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;
  grid.replaceChildren();
  PROJETOS.forEach((p) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const media = document.createElement("div");
    media.className = "project-image";
    if (p.imagem) {
      const img = document.createElement("img");
      img.src = p.imagem;
      img.alt = `Captura de tela do projeto ${p.nome}`;
      img.width = 1200;
      img.height = 750;
      img.loading = "lazy";
      media.append(img);
    } else {
      media.classList.add("project-image-empty");
      const ini = document.createElement("span");
      ini.textContent = p.nome
        .split(/\s+/)
        .filter((w) => /\p{L}/u.test(w))
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();
      ini.setAttribute("aria-hidden", "true");
      media.append(ini);
    }
    const body = document.createElement("div");
    body.className = "project-body";
    const tag = document.createElement("span");
    tag.className = "service-tag";
    tag.textContent = p.tipo || "";
    const title = document.createElement("h3");
    title.textContent = p.nome;
    const desc = document.createElement("p");
    desc.textContent = p.descricao || "";
    const stack = document.createElement("ul");
    stack.className = "project-stack";
    (p.tecnologias || []).forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      stack.append(li);
    });
    const links = document.createElement("div");
    links.className = "project-links";
    [
      ["Ver projeto", p.site],
      ["Código", p.codigo],
    ].forEach(([label, url]) => {
      if (!isUrl(url)) return;
      const a = document.createElement("a");
      a.className = "text-link";
      a.href = url.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.append(label + " ");
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      a.append(arrow);
      links.append(a);
    });
    body.append(tag, title, desc, stack);
    if (links.children.length) body.append(links);
    card.append(media, body);
    grid.append(card);
  });
}
renderProjects();

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
const revealTargets = document.querySelectorAll(
  ".about-copy,.about-aside,.service-row,.maintenance,.work-heading,.project-card,.capability-strip,.faq-item,.contact-form",
);
revealTargets.forEach((el) => el.classList.add("js-reveal"));
if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries, active) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          active.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 },
  );
  revealTargets.forEach((el) => observer.observe(el));
} else revealTargets.forEach((el) => el.classList.add("is-visible"));
