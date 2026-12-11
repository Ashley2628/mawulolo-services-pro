/* =========================================================
   Mawulolo Services Pro — script
   ========================================================= */

/* Numéro WhatsApp de Mawulolo : format international, sans "+" ni espaces.
   ⚠️ À confirmer : lequel des deux numéros est sur WhatsApp ?
   Autre numéro : "2290167045687" */
const WHATSAPP_NUMBER = "2290197691478";

// Année automatique dans le pied de page
document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  })
);

// Bouton WhatsApp flottant : ouvre directement la discussion si le numéro est renseigné
const waFloat = document.getElementById("wa-float");
if (WHATSAPP_NUMBER) {
  waFloat.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  waFloat.target = "_blank";
  waFloat.rel = "noopener";
}

// Formulaire de devis → message WhatsApp prérempli
const form = document.getElementById("devis-form");
const errorBox = document.getElementById("form-error");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorBox.textContent = "";

  const nom = form.nom.value.trim();
  const type = form.type.value;

  form.nom.classList.toggle("invalid", !nom);
  form.type.classList.toggle("invalid", !type);
  if (!nom || !type) {
    errorBox.textContent = "Merci d'indiquer votre nom et le type d'événement.";
    return;
  }

  if (!WHATSAPP_NUMBER) {
    errorBox.textContent = "Le numéro WhatsApp n'est pas encore configuré sur ce site.";
    return;
  }

  const services = [...form.querySelectorAll('input[name="services"]:checked')].map((c) => c.value);
  const date = form.date.value
    ? new Date(form.date.value + "T00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "";

  const invites = form.invites.value;
  const lieu = form.lieu.value.trim();
  const message = form.message.value.trim();

  // Message mis en forme pour WhatsApp (*texte* = gras), ton formel
  const lignes = [
    "Bonjour *Mawulolo Services Pro*,",
    "",
    `Je m'appelle *${nom}* et je me permets de vous contacter afin d'obtenir un devis pour l'organisation de mon événement, dont voici les détails :`,
    "",
    `🎉 *Type d'événement :* ${type}`,
    date ? `📅 *Date prévue :* ${date}` : null,
    invites ? `👥 *Nombre d'invités :* ${invites} ${invites === "1" ? "personne" : "personnes"}` : null,
    lieu ? `📍 *Lieu :* ${lieu}` : null,
  ];
  if (services.length) {
    lignes.push("", "📋 *Prestations souhaitées :*", ...services.map((s) => `✅ ${s}`));
  }
  if (message) {
    lignes.push("", "📝 *Informations complémentaires :*", message);
  }
  lignes.push(
    "",
    "Je reste à votre disposition pour tout complément d'information et vous remercie par avance pour votre retour.",
    "",
    "Cordialement,",
    `*${nom}*`
  );

  const texte = lignes.filter((l) => l !== null).join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texte)}`, "_blank", "noopener");
});

// Bouton « Voir plus de réalisations »
const gallery = document.getElementById("gallery");
const moreBtn = document.getElementById("more-btn");
moreBtn.addEventListener("click", () => {
  const open = gallery.classList.toggle("show-all");
  moreBtn.textContent = open ? "Voir moins" : "Voir plus de réalisations";
  moreBtn.setAttribute("aria-expanded", open);
  if (!open) document.getElementById("galerie").scrollIntoView();
});

// Visionneuse : toutes les photos du site (galerie et souvenirs)
const items = [...document.querySelectorAll(".g-item")];
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
let current = 0;

function showPhoto(i) {
  current = (i + items.length) % items.length;
  const img = items[current].querySelector("img");
  lbImg.src = items[current].dataset.full;
  lbImg.alt = img.alt;
}
function openLightbox(i) {
  showPhoto(i);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lb-close").focus();
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  items[current].focus();
}

items.forEach((item, i) => item.addEventListener("click", () => openLightbox(i)));
document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", () => showPhoto(current - 1));
document.getElementById("lb-next").addEventListener("click", () => showPhoto(current + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhoto(current - 1);
  if (e.key === "ArrowRight") showPhoto(current + 1);
});

// Glisser à gauche / à droite sur téléphone
let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
  touchX = null;
});
