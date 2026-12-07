/*
  ===== KONFIGURASI KONTAK RIPALDI =====
  Ganti contoh berikut dengan data milik Anda.
  Nomor WhatsApp wajib format internasional 62 tanpa + atau spasi.
  Contoh nomor lokal 081234567890 menjadi 6281234567890.
*/
const EMAIL_RIPALDI = "emailanda@gmail.com";
const NOMOR_WHATSAPP = "628xxxxxxxxxx";

const emailLink = document.getElementById("emailLink");
emailLink.textContent = EMAIL_RIPALDI;
emailLink.href = "mailto:" + EMAIL_RIPALDI;

const phoneText = document.getElementById("phoneText");
phoneText.textContent = NOMOR_WHATSAPP.startsWith("62") ? "+" + NOMOR_WHATSAPP : NOMOR_WHATSAPP;
phoneText.href = "tel:+" + NOMOR_WHATSAPP;

document.getElementById("waLink").href = "https://wa.me/" + NOMOR_WHATSAPP;
document.getElementById("year").textContent = new Date().getFullYear();

const topButton = document.getElementById("topButton");
window.addEventListener("scroll", () => topButton.classList.toggle("show", window.scrollY > 300));
topButton.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("nav");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});
