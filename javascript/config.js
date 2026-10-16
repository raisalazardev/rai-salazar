const CONFIG = {
  whatsapp: "5599984952665",
  msg: "Olá, Raí! Vim pelo seu site e quero saber mais sobre seus serviços.",
};
const waLink = (t = CONFIG.msg) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
