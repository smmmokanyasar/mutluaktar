/* Mutlu Aktar — etkileşimler (harici kütüphane yok) */
(function () {
  "use strict";
  var doc = document;

  /* Yıl */
  var yil = doc.getElementById("yil");
  if (yil) yil.textContent = new Date().getFullYear();

  /* Header kaydırma durumu */
  var header = doc.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobil menü */
  var menuBtn = doc.querySelector(".menu-btn");
  var nav = doc.getElementById("nav");
  function closeMenu() {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Menüyü aç");
  }
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Ürün filtresi */
  var chips = doc.querySelectorAll(".chip");
  var cards = doc.querySelectorAll(".pcard");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-selected", String(on));
      });
      var i = 0;
      cards.forEach(function (card) {
        var show = f === "tumu" || card.dataset.cat === f;
        card.classList.toggle("is-hidden", !show);
        card.classList.remove("is-entering");
        if (show) {
          void card.offsetWidth;
          card.style.animationDelay = (i++ * 50) + "ms";
          card.classList.add("is-entering");
        }
      });
    });
  });

  /* Kaydırınca görünme */
  var reveals = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Aktif menü bağlantısı */
  var sections = ["hakkimizda", "urunler", "neden", "iletisim"].map(function (id) { return doc.getElementById(id); });
  var links = nav.querySelectorAll("a");
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle("is-current", l.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) so.observe(s); });
  }

  /* Şu an açık mı? (Her gün 08:30–20:30, Türkiye saati) */
  var openEl = doc.getElementById("open-now");
  if (openEl) {
    try {
      var parts = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var h = +parts.find(function (p) { return p.type === "hour"; }).value;
      var m = +parts.find(function (p) { return p.type === "minute"; }).value;
      var t = h * 60 + m;
      var open = t >= 510 && t < 1230;
      openEl.textContent = open ? "Şu an açık" : "Şu an kapalı · 08:30'da açılıyoruz";
      openEl.classList.add(open ? "on" : "off");
      openEl.hidden = false;
    } catch (e) { /* sessizce geç */ }
  }

  /* Harita — yalnızca kullanıcı isterse Google'dan yüklenir */
  var mapBtn = doc.getElementById("map-load");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var box = doc.getElementById("map-box");
      var f = doc.createElement("iframe");
      f.src = "https://www.google.com/maps?q=40.2573084,28.9634009&z=17&output=embed";
      f.title = "Mutlu Aktar konumu — Google Haritalar";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      box.innerHTML = "";
      box.appendChild(f);
    });
  }

  /* Modallar */
  doc.querySelectorAll("[data-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = doc.getElementById("modal-" + btn.dataset.modal);
      if (d && d.showModal) d.showModal();
    });
  });
  doc.querySelectorAll(".modal").forEach(function (d) {
    d.querySelector(".modal-close").addEventListener("click", function () { d.close(); });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  });
})();
