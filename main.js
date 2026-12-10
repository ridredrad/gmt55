/*
 * GMT 55 - Landing Page
 * Skrip kecil: tautan WhatsApp, formulir pendaftaran, dan tahun hak cipta.
 * Tanpa library, tanpa proses build.
 */
(function () {
  "use strict";

  // Nomor WhatsApp diambil dari atribut data-whatsapp pada <body> di index.html.
  // Format: nomor internasional tanpa "+" dan spasi, contoh 628123456789.
  var number = (document.body.dataset.whatsapp || "").replace(/\D/g, "");
  var waBase = number ? "https://wa.me/" + number : "https://wa.me/";

  function waUrl(text) {
    return waBase + "?text=" + encodeURIComponent(text);
  }

  // Tombol "Hubungi via WhatsApp" membuka chat bila nomor sudah diisi.
  // Bila belum, tombol tetap mengarah ke formulir (#daftar).
  if (number) {
    var links = document.querySelectorAll("[data-wa-link]");
    for (var i = 0; i < links.length; i++) {
      links[i].href = waUrl("Halo GMT 55, saya ingin bertanya tentang paket internet.");
      links[i].target = "_blank";
      links[i].rel = "noopener";
    }
  }

  // Formulir pendaftaran: karena situs ini statis (tanpa server), data
  // dikirim lewat WhatsApp dengan pesan yang sudah terisi otomatis.
  var form = document.getElementById("signup-form");
  var note = document.getElementById("form-note");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var data = new FormData(form);
      var message = [
        "Halo GMT 55, saya ingin cek area dan berlangganan.",
        "",
        "Nama: " + String(data.get("nama") || "").trim(),
        "WhatsApp: " + String(data.get("whatsapp") || "").trim(),
        "Alamat: " + String(data.get("alamat") || "").trim()
      ].join("\n");

      var url = waUrl(message);
      var win = window.open(url, "_blank");

      if (win) {
        win.opener = null;
      } else {
        // Pop-up diblokir browser: buka di tab yang sama.
        window.location.href = url;
      }

      if (note) {
        note.textContent = "Membuka WhatsApp dengan data Anda...";
      }
    });
  }

  // Tahun hak cipta otomatis.
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
