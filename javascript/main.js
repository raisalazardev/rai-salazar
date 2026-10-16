const root = document.documentElement;
const $ = (s) => document.querySelector(s);

document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waLink()));

$("#tema").addEventListener("click", () => {
  const novo = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = novo;
  try {
    localStorage.setItem("tema", novo);
  } catch (e) {}
});

$("#ano").textContent = new Date().getFullYear();

document
  .querySelectorAll("[data-plano]")
  .forEach((a) =>
    a.addEventListener("click", () => ($("#plano").value = a.dataset.plano)),
  );

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const plano = $("#plano").selectedOptions[0].text;
  const projeto = (f.get("projeto") || "").trim();

  const linhas = [
    "Olá, Raí! Vim pelo seu site e quero pedir um orçamento.",
    "",
    `Nome: ${f.get("nome").trim()}`,
    `Negócio: ${f.get("negocio").trim()}`,
    `Plano: ${plano}`,
  ];
  if (projeto) linhas.push(`Sobre o projeto: ${projeto}`);

  window.open(waLink(linhas.join("\n")), "_blank", "noopener");
});
