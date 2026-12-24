/* ============================================================
   LYZER — interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---------- product data ---------- */
  var PRODUCTS = {
    pulse: {
      cat: "True wireless earbuds",
      name: "Lyzer Pulse",
      price: "$79",
      desc: "Adaptive noise cancelling that reads the room and tunes itself in milliseconds. A case small enough to forget, and a fit light enough to wear from the morning commute to the last call of the day.",
      specs: [
        ["Noise cancelling", "Adaptive ANC, up to −42 dB"],
        ["Battery", "8h buds / 32h with case"],
        ["Bluetooth", "5.3, multipoint"],
        ["Weight", "4.8 g per bud"],
        ["Water resistance", "IPX5"],
        ["Charging", "USB-C, 10-min quick charge = 2h"]
      ]
    },
    beam: {
      cat: "Portable speaker",
      name: "Lyzer Beam",
      price: "$99",
      desc: "360° audio with real bass, wrapped in a fabric shell that shrugs off rain, sand and pool days. Pair two for true stereo, or one for everywhere.",
      specs: [
        ["Sound", "360° dual-driver array"],
        ["Battery", "24h playtime"],
        ["Water resistance", "IPX7, fully submersible"],
        ["Pairing", "Stereo link, two speakers"],
        ["Weight", "620 g"],
        ["Charging", "USB-C fast charge"]
      ]
    },
    core: {
      cat: "65W GaN charger",
      name: "Lyzer Core",
      price: "$49",
      desc: "Charges a laptop, a phone and your earbuds at once — and slips into the same pocket as them. Third-generation GaN keeps it cool and compact.",
      specs: [
        ["Output", "65W total, smart power split"],
        ["Ports", "2× USB-C + 1× USB-A"],
        ["Technology", "GaN III"],
        ["Size", "52 × 52 × 30 mm"],
        ["Weight", "112 g"],
        ["Safety", "Over-current / thermal protection"]
      ]
    },
    link: {
      cat: "USB-C braided cable",
      name: "Lyzer Link",
      price: "$19",
      desc: "240W of power delivery, 480Mbps data, and a braided jacket rated for 25,000 bends. The last cable you'll need to buy twice.",
      specs: [
        ["Power", "240W USB-C PD 3.1"],
        ["Data", "480Mbps USB 2.0"],
        ["Durability", "25,000-bend rated"],
        ["Length", "2 m"],
        ["Connectors", "Aluminium housings"],
        ["Warranty", "2 years"]
      ]
    },
    vault: {
      cat: "20,000mAh power bank",
      name: "Lyzer Vault",
      price: "$59",
      desc: "Enough for four phone charges, with a smart display that tells you exactly what's left. Airplane-safe, pocket-friendly, and ready before you are.",
      specs: [
        ["Capacity", "20,000mAh / 74Wh"],
        ["Output", "65W USB-C PD"],
        ["Display", "Digital percentage + wattage"],
        ["Devices", "Charge two at once"],
        ["Weight", "398 g"],
        ["Travel", "Airplane cabin approved"]
      ]
    },
    grip: {
      cat: "Magnetic phone stand",
      name: "Lyzer Grip",
      price: "$29",
      desc: "A magnetic stand that folds flat, grips hard, and looks right at home on a desk or a dashboard. One hand, one motion, any angle.",
      specs: [
        ["Compatibility", "MagSafe & magnetic cases"],
        ["Rotation", "360° ball joint"],
        ["Fold", "Folds to 14 mm flat"],
        ["Body", "CNC aluminium"],
        ["Magnets", "N52 array"],
        ["Weight", "128 g"]
      ]
    }
  };

  /* ---------- nav scroll state ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  function closeMenu() {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- product modal ---------- */
  var modal = document.getElementById("modal");
  var mArt = document.getElementById("mArt");
  var mCat = document.getElementById("mCat");
  var mName = document.getElementById("mName");
  var mDesc = document.getElementById("mDesc");
  var mSpecs = document.getElementById("mSpecs");
  var mPrice = document.getElementById("mPrice");
  var lastFocus = null;

  function openModal(key) {
    var data = PRODUCTS[key];
    if (!data) return;

    var art = document.querySelector('.product-card[data-product="' + key + '"] .product-art');
    mArt.innerHTML = art ? art.innerHTML : "";

    mCat.textContent = data.cat;
    mName.textContent = data.name;
    mDesc.textContent = data.desc;
    mPrice.textContent = data.price;
    mSpecs.innerHTML = data.specs.map(function (s) {
      return "<li><span>" + s[0] + "</span><span>" + s[1] + "</span></li>";
    }).join("");

    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      openModal(opener.getAttribute("data-open"));
      return;
    }
    if (e.target.closest("[data-close]")) {
      var link = e.target.closest("a[href^='#']");
      closeModal();
      if (link) {
        var target = document.querySelector(link.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  /* ---------- hero product slider (fully automatic) ---------- */
  var slider = document.getElementById("heroSlider");
  if (slider) {
    var slides = slider.querySelectorAll(".slide");
    var current = 0;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function nextSlide() {
      slides[current].classList.remove("is-active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
    }

    if (!reduceMotion && slides.length > 1) {
      setInterval(nextSlide, 5200);
    }
  }
})();
