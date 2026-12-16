const basvuruFormu = document.getElementById("basvuru");
const basvuruIleti = document.getElementById("basvuru-ileti");

basvuruFormu.addEventListener("submit", function (olay) {
  // Form gönderildiğinde sayfanın yenilenmesini engeller
  olay.preventDefault();

  // Mesajı ekrana yazar ve formu sıfırlar
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();
});