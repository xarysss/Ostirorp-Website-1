/* Ostiro RP : liens configurables, compteur de joueurs, défilement fluide et animations. */
(function () {
  "use strict";
  var cfg = window.OSTIRO || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Liens configurables ---- */
  function setHref(sel, url) {
    if (!url) return;
    document.querySelectorAll(sel).forEach(function (a) { a.href = url; });
  }
  setHref('[data-discord="main"]', cfg.discord);
  document.querySelectorAll("[data-discord]").forEach(function (a) {
    var key = a.getAttribute("data-discord");
    if (key === "main") return;
    var url = cfg.companies && cfg.companies[key];
    a.href = url || cfg.discord || a.href;
  });
  setHref("[data-play]", cfg.connect || cfg.discord);
  setHref('[data-rules="legal"]', cfg.rules && cfg.rules.legal);
  setHref('[data-rules="illegal"]', cfg.rules && cfg.rules.illegal);
  setHref("[data-staff]", cfg.staffForm);
  if (cfg.connect && cfg.connect.indexOf("http") !== 0) {
    document.querySelectorAll("[data-play]").forEach(function (a) { a.removeAttribute("target"); });
  }

  /* ---- Nombre de joueurs (réel, via l'API FiveM) ---- */
  var players = document.querySelector("[data-players]");
  if (players && cfg.cfxCode) {
    fetch("https://servers-frontend.fivem.net/api/servers/single/" + encodeURIComponent(cfg.cfxCode))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.Data) return;
        players.querySelector("[data-players-count]").textContent = d.Data.clients;
        players.hidden = false;
      })
      .catch(function () {});
  }

  /* ---- Copier l'e-mail ---- */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      var done = function () { b.textContent = "Copié"; setTimeout(function () { b.textContent = "Copier"; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { window.prompt("Copie l'adresse :", text); });
    });
  });

  /* ---- En-tête : bordure au défilement ---- */
  var header = document.querySelector(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Commutateur légales / illégales ---- */
  var sw = document.querySelectorAll(".switch a");
  if (sw.length && "IntersectionObserver" in window) {
    var zones = [document.getElementById("legales"), document.getElementById("illegales")];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        sw.forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    zones.forEach(function (z) { if (z) io.observe(z); });
  }

  if (reduce) return;

  /* ---- Défilement fluide ---- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1 });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = document.querySelector(a.getAttribute("href"));
        if (!t) return;
        e.preventDefault();
        lenis.scrollTo(t, { offset: -90 });
        history.replaceState(null, "", a.getAttribute("href"));
      });
    });
  }

  if (!window.gsap) {
    if (lenis) (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    return;
  }
  var gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  if (lenis) {
    if (window.ScrollTrigger) lenis.on("scroll", window.ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---- Le moment d'entrée : la photo du héros se pose ---- */
  var heroImg = document.querySelector(".hero-media img, .page-head:not(.plain) img");
  if (heroImg) {
    gsap.fromTo(heroImg, { scale: 1.08 }, { scale: 1, duration: 2.2, ease: "expo.out" });
    if (window.ScrollTrigger) {
      gsap.to(heroImg, {
        yPercent: 8, ease: "none",
        scrollTrigger: { trigger: heroImg.closest("section, header"), start: "top top", end: "bottom top", scrub: true }
      });
    }
  }

  /* ---- Bandeau communauté : légère parallaxe ---- */
  var bandImg = document.querySelector(".band img");
  if (bandImg && window.ScrollTrigger) {
    gsap.fromTo(bandImg, { yPercent: -6 }, {
      yPercent: 6, ease: "none",
      scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: true }
    });
  }

  /* ---- Index des entreprises : la photo suit la souris ---- */
  var peek = document.querySelector(".peek");
  var list = document.querySelector(".roster-index");
  if (peek && list && window.matchMedia("(hover: hover) and (min-width: 861px)").matches) {
    var pImg = peek.querySelector("img");
    gsap.set(peek, { xPercent: -50, yPercent: -50 });
    var xTo = gsap.quickTo(peek, "x", { duration: 0.5, ease: "power3.out" });
    var yTo = gsap.quickTo(peek, "y", { duration: 0.5, ease: "power3.out" });
    list.addEventListener("pointermove", function (e) { xTo(e.clientX + 40); yTo(e.clientY); });
    list.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("pointerenter", function () {
        pImg.src = a.getAttribute("data-peek");
        gsap.to(peek, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" });
      });
    });
    list.addEventListener("pointerleave", function () {
      gsap.to(peek, { opacity: 0, scale: 0.9, duration: 0.25, ease: "power2.in" });
    });
  }
})();
