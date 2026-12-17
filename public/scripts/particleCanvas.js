"use strict";

import { starsConfig } from "./starsConfig.js";

const toNum = (val, fallback) => {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
};

export function sporeCanvas(
  targetElementClassName,
  particleCount = starsConfig?.particleCount,
  particleMinSize = starsConfig?.particleMinSize,
  particleMaxSize = starsConfig?.particleMaxSize,
  particleMinSpeed = starsConfig?.particleMinSpeed,
  particleMaxSpeed = starsConfig?.particleMaxSpeed,
  particleWobbleSpeed = starsConfig?.particleWobbleSpeed,
  particleWobble = starsConfig?.particleWobble,
  canvasSize = starsConfig?.canvasSize,
  sizeScale = 0.75,
  densityScale = 0.7,
) {
  const run = () => {
    const selector = targetElementClassName.startsWith(".") ||
      targetElementClassName.startsWith("#") ||
      targetElementClassName.includes("[")
      ? targetElementClassName
      : `.${targetElementClassName}`;

    const canvasElements = document.querySelectorAll(selector);
    if (!canvasElements.length) {
      console.warn(`[sporeCanvas] No canvas elements matched "${selector}".`);
      return;
    }

    const rawColors = starsConfig?.particleColors;
    const particleColors =
      Array.isArray(rawColors) && rawColors.length > 0
        ? rawColors
        : ["#ffffff"];

    let count = Math.max(10, Math.round(toNum(particleCount, 80)));
    let size = Math.max(200, Math.round(toNum(canvasSize, 800)));

    if (window.innerWidth < 768) {
      count = count > 30 ? 15 : Math.max(5, Math.round(count * toNum(densityScale, 0.7)));
      size = size > 1000 ? 1000 : size;
    } else {
      count = Math.max(10, Math.round(count * toNum(densityScale, 0.7)));
    }

    const baseMin = Math.max(0.5, toNum(particleMinSize, 1.5));
    const baseMax = Math.max(baseMin + 0.5, toNum(particleMaxSize, 3.5));
    const sScale = Math.max(0.1, toNum(sizeScale, 0.75));

    const minSize = Math.max(1, baseMin * sScale);
    const maxSize = Math.max(minSize + 0.5, baseMax * sScale);

    const minSpeed = toNum(particleMinSpeed, 0.2);
    const maxSpeed = Math.max(minSpeed, toNum(particleMaxSpeed, 0.8));
    const wobbleAmp = toNum(particleWobble, 0.5);
    const wobbleFreq = toNum(particleWobbleSpeed, 0.02);

    canvasElements.forEach((canvas) => {
      if (canvas.dataset.sporeInitialized === "true") return;
      canvas.dataset.sporeInitialized = "true";

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = size;
      canvas.height = size;

      const particles = [];
      let rotX = 0;
      let rotY = 0;
      const baseTiltZ = Math.PI / 4; // Matches <group rotation={[0, 0, Math.PI / 4]}>
      let lastTime = null;

      class Particle {
        constructor(randomY = true) {
          this.reset(randomY);
        }

        reset(randomY = false) {
          const spread = Math.min(canvas.width, canvas.height) * 0.42;
          this.x = (Math.random() * 2 - 1) * spread;
          this.y = randomY
            ? (Math.random() * 2 - 1) * spread
            : spread + Math.random() * 20;
          this.z = (Math.random() * 2 - 1) * spread * 0.65;

          this.size = Math.random() * (maxSize - minSize) + minSize;
          const speedMag =
            Math.random() * (maxSpeed - minSpeed) + minSpeed;
          this.speedY = -Math.max(0.15, Math.abs(speedMag));
          this.wobble = Math.random() * wobbleAmp;
          this.wobbleSpeed = Math.random() * wobbleFreq;
          this.color =
            particleColors[Math.floor(Math.random() * particleColors.length)];
        }

        update(delta) {
          const spread = Math.min(canvas.width, canvas.height) * 0.42;
          this.y += this.speedY * (delta * 60);
          this.x +=
            Math.sin(this.y * (this.wobbleSpeed || 0.02)) *
            this.wobble *
            (delta * 60);

          if (this.y < -spread - 20) {
            this.reset(false);
          }
        }

        draw(cx, cy, cosX, sinX, cosY, sinY, cosZ, sinZ) {
          // 1. Rotate around X axis (matches ref.current.rotation.x -= delta / 10)
          const y1 = this.y * cosX - this.z * sinX;
          const z1 = this.y * sinX + this.z * cosX;

          // 2. Rotate around Y axis (matches ref.current.rotation.y -= delta / 15)
          const x2 = this.x * cosY + z1 * sinY;
          const z2 = -this.x * sinY + z1 * cosY;

          // 3. Apply Z tilt (matches <group rotation={[0, 0, Math.PI / 4]}>)
          const rx = x2 * cosZ - y1 * sinZ;
          const ry = x2 * sinZ + y1 * cosZ;

          // 4. Gentle perspective projection around canvas center
          const cameraDist = Math.max(300, canvas.width * 1.2);
          const depthFactor = cameraDist / Math.max(100, cameraDist + z2);

          const screenX = cx + rx * depthFactor;
          const screenY = cy + ry * depthFactor;
          const radius = Math.max(1, this.size * depthFactor);

          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < count; i++) {
        particles.push(new Particle(true));
      }

      function animate(now) {
        if (lastTime === null) lastTime = now;
        const delta = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        rotX -= delta / 10;
        rotY -= delta / 15;

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosZ = Math.cos(baseTiltZ);
        const sinZ = Math.sin(baseTiltZ);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
          particles[i].update(delta);
          particles[i].draw(cx, cy, cosX, sinX, cosY, sinY, cosZ, sinZ);
        }

        requestAnimationFrame(animate);
      }

      requestAnimationFrame(animate);
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }

  document.addEventListener("astro:page-load", run);
}