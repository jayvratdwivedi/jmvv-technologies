/* global gsap, ScrollTrigger, Lenis */
import { sporeCanvas } from "./particleCanvas.js";

(function () {
  "use strict";

  // Hero Video Showcase: GSAP 3D scroll tilt
  // On XL: starts scaled 0.8, rotationX 10, top -250 → scrolls to normal
  // On < XL: starts scaled 0.8, rotationX 15 → scrolls to normal
  function heroVideo() {
    const mm = gsap.matchMedia();
    const gsapVideoShowcase = document.querySelectorAll(
      "[data-gsap-video-showcase]",
    );
    if (!gsapVideoShowcase.length) return;

    gsapVideoShowcase.forEach((el) => {
      mm.add("(min-width: 1280px)", () => {
        gsap.set(el, { scale: 0.8, rotationX: 10, top: -250 });
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: "20% 95%",
            end: "0% 30%",
            scrub: true,
            markers: false,
          },
          scale: 1,
          rotationX: 0,
          top: 0,
          ease: "none",
        });
      });

      mm.add("(max-width: 1279px)", () => {
        gsap.set(el, { scale: 0.8, rotationX: 15 });
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: "20% 95%",
            end: "0% 40%",
            scrub: true,
          },
          scale: 1,
          rotationX: 0,
          ease: "none",
        });
      });
    });
  }

  // Trusted Partners: animated cycling brand logos
  function updateTrustedPartners() {
    const partners = document.querySelector("[data-trusted-brands-images]");
    if (!partners) return;

    const images = JSON.parse(partners.dataset.trustedBrandsImages);
    const MAX = 7;

    function getRandomImages(list) {
      return [...list].sort(() => 0.5 - Math.random()).slice(0, MAX);
    }

    function render(list) {
      partners.textContent = "";
      const frag = document.createDocumentFragment();
      list.forEach((src) => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Trusted Brand";
        img.draggable = false;
        frag.appendChild(img);
      });
      partners.appendChild(frag);
    }

    function animate() {
      const selected = getRandomImages(images);
      render(selected);
      const imgs = partners.children;

      gsap.fromTo(
        imgs,
        { opacity: 0, filter: "blur(10px)", y: -30 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.9, stagger: 0.15 },
      );

      gsap.to(imgs, {
        opacity: 0,
        filter: "blur(10px)",
        y: 20,
        duration: 0.9,
        delay: 3,
        stagger: 0.15,
        onComplete: animate,
      });
    }

    animate();
  }

  // Particle spore canvas effect
  function sporesEffect() {
    const targetElementClassName = ".heroSporeCanvas";
    sporeCanvas(
      targetElementClassName,
      140, // particle count
      0.2, // min size
      1.6, // max size
      0.0, // min speed
      0.1, // max speed
      800, // canvas size
    );
  }

  // Count-up animation for stat numbers (e.g. "50+", "99.9%", "40%")
  function countUpStats() {
    const elements = Array.from(document.querySelectorAll("[data-countup]"));
    if (!elements.length) return;

    const parseValue = (raw) => {
      const text = (raw || "").trim();
      const match = text.match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
      if (!match) return null;
      const [, prefix, numberStr, suffix] = match;
      const decimals = numberStr.includes(".")
        ? numberStr.split(".")[1].length
        : 0;
      return {
        prefix,
        suffix,
        target: parseFloat(numberStr),
        decimals,
      };
    };

    const formatValue = (value, meta) => {
      const fixed = value.toFixed(meta.decimals);
      // Preserve original decimal style (no locale changes) to avoid surprises.
      return `${meta.prefix}${fixed}${meta.suffix}`;
    };

    const animate = (el) => {
      if (el.dataset.countupDone === "true") return;
      const raw = el.getAttribute("data-countup-value") || el.textContent || "";
      const meta = parseValue(raw);
      if (!meta) return;
      // Skip non-numeric / not-meaningful-to-animate values (e.g. "24/7")
      if (!Number.isFinite(meta.target)) return;

      el.dataset.countupDone = "true";
      const start = 0;
      const obj = { value: start };
      const duration = Math.min(2.8, Math.max(1.4, meta.target / 60 + 1.2));

      // Set initial display to 0 in the same format.
      el.textContent = formatValue(0, meta);

      gsap.to(obj, {
        value: meta.target,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = formatValue(obj.value, meta);
        },
        onComplete: () => {
          el.textContent = formatValue(meta.target, meta);
        },
      });
    };

    // Fallback if IntersectionObserver is unavailable
    if (!("IntersectionObserver" in window)) {
      elements.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 },
    );

    elements.forEach((el) => observer.observe(el));
  }

  function init() {
    gsap.registerPlugin(ScrollTrigger);
    // Init Lenis smooth scroll
    new Lenis({ autoRaf: true });

    heroVideo();
    updateTrustedPartners();
    sporesEffect();
    countUpStats();
  }

  // Run immediately — module scripts are deferred, DOM is already ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Refresh ScrollTrigger on resize (debounced)
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }, 250);
  });
})();
