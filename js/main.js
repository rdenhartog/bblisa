(function () {
  "use strict";

  var doc = document.documentElement;

  /* ---------- Header: solid background after scrolling ---------- */
  var header = document.querySelector(".site-header");
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.classList.remove("is-active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menu openen");
    document.body.classList.remove("no-scroll");
  }

  function openNav() {
    if (!nav || !toggle) return;
    nav.classList.add("is-open");
    toggle.classList.add("is-active");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Menu sluiten");
    document.body.classList.add("no-scroll");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960) closeNav();
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (revealItems.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealItems.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    }
  }

  /* ---------- Current year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Gallery lightbox ---------- */
  var dialog = document.getElementById("lightbox");
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));

  if (dialog && triggers.length && typeof dialog.showModal === "function") {
    var lightboxImg = dialog.querySelector(".lightbox__img");
    var lightboxCaption = dialog.querySelector(".lightbox__caption");
    var lightboxCounter = dialog.querySelector(".lightbox__counter");
    var btnPrev = dialog.querySelector(".lightbox__nav--prev");
    var btnNext = dialog.querySelector(".lightbox__nav--next");
    var btnClose = dialog.querySelector(".lightbox__close");
    var current = 0;

    var items = triggers.map(function (trigger) {
      var thumb = trigger.querySelector("img");
      return {
        src: trigger.getAttribute("data-lightbox") || (thumb ? thumb.src : ""),
        caption: trigger.getAttribute("data-caption") || (thumb ? thumb.alt : ""),
        alt: thumb ? thumb.alt : ""
      };
    });

    var show = function (index) {
      current = (index + items.length) % items.length;
      var item = items[current];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt || item.caption;
      lightboxCaption.textContent = item.caption;
      lightboxCounter.textContent = current + 1 + " / " + items.length;
    };

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        show(index);
        dialog.showModal();
        document.body.classList.add("no-scroll");
      });
    });

    btnPrev.addEventListener("click", function () {
      show(current - 1);
    });
    btnNext.addEventListener("click", function () {
      show(current + 1);
    });
    btnClose.addEventListener("click", function () {
      dialog.close();
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      document.body.classList.remove("no-scroll");
    });
  }

  /* ---------- Omgeving: activity filters ---------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var activityCards = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
  var filterStatus = document.getElementById("filter-status");

  if (filterButtons.length && activityCards.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filters = button.getAttribute("data-filter").split(" ");

        filterButtons.forEach(function (other) {
          var active = other === button;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });

        var visible = 0;
        activityCards.forEach(function (card) {
          var categories = card.getAttribute("data-category").split(" ");
          var show = filters.indexOf("all") !== -1 || filters.some(function (filter) {
            return categories.indexOf(filter) !== -1;
          });
          card.classList.toggle("is-hidden", !show);
          if (show) visible += 1;
        });

        if (filterStatus) {
          filterStatus.textContent = visible + (visible === 1 ? " tip getoond" : " tips getoond");
        }
      });
    });
  }

  /* ---------- Contact: reservation form (opens e-mail with all details) ---------- */
  var form = document.getElementById("reserveringsformulier");

  if (form) {
    var params = new URLSearchParams(window.location.search);
    var prefill = params.get("accommodatie");
    var accommodationSelect = form.querySelector("#accommodatie");

    if (prefill && accommodationSelect) {
      var wanted = prefill.toLowerCase();
      Array.prototype.forEach.call(accommodationSelect.options, function (option) {
        if (option.value.toLowerCase() === wanted) accommodationSelect.value = option.value;
      });
    }

    var arrival = form.querySelector("#aankomst");
    var departure = form.querySelector("#vertrek");
    if (arrival && departure) {
      var today = new Date().toISOString().slice(0, 10);
      arrival.min = today;
      departure.min = today;
      arrival.addEventListener("change", function () {
        departure.min = arrival.value || today;
        if (departure.value && arrival.value && departure.value < arrival.value) {
          departure.value = arrival.value;
        }
      });
    }

    var status = form.querySelector(".form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var get = function (key) {
        return (data.get(key) || "").toString().trim();
      };

      var accommodation = get("accommodatie") || "Geen voorkeur";
      var subject = "Reserveringsaanvraag B&B Lisa – " + accommodation;
      var lines = [
        "Naam: " + get("naam"),
        "E-mail: " + get("email"),
        get("telefoon") ? "Telefoon: " + get("telefoon") : null,
        "Accommodatie: " + accommodation,
        "Aankomst: " + get("aankomst"),
        "Vertrek: " + get("vertrek"),
        "Aantal gasten: " + get("gasten"),
        "",
        "Bericht:",
        get("bericht") || "-",
        "",
        "Verzonden via de website van B&B Lisa"
      ].filter(function (line) {
        return line !== null;
      });

      var mailto =
        "mailto:info@bblisa.nl?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));

      if (status) {
        status.textContent =
          "Je e-mailprogramma opent nu met je aanvraag. Geen e-mailprogramma? Mail ons dan direct op info@bblisa.nl of bel 06 – 212 68 656.";
        status.classList.add("is-visible");
      }

      window.location.href = mailto;
    });
  }
})();
