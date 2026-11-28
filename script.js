// DEMO: reemplazá este número por el WhatsApp definitivo del negocio antes de publicar.
const WHATSAPP_NUMBER = "595981111111";

function sendWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-product]").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    sendWhatsApp(`Hola, quiero consultar por este producto: ${product}. ¿Me pasás más información?`);
  });
});

document.querySelectorAll("[data-message]").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    sendWhatsApp(button.dataset.message);
  });
});

const generalMessage = "Hola, vi el catálogo web y quisiera hacer una consulta.";
document.getElementById("mainWhatsApp").addEventListener("click", event => {
  event.preventDefault();
  sendWhatsApp(generalMessage);
});
document.getElementById("floatingWhatsApp").addEventListener("click", event => {
  event.preventDefault();
  sendWhatsApp(generalMessage);
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = filter !== "todos" && card.dataset.category !== filter;
    });
  });
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
