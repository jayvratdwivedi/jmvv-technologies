"use strict";

import { starsConfig } from "./starsConfig.js";

export function sporeCanvas(
  targetElementClassName,
  particleCount = starsConfig.particleCount,
  particleMinSize = starsConfig.particleMinSize,
  particleMaxSize = starsConfig.particleMaxSize,
  particleMinSpeed = starsConfig.particleMinSpeed,
  particleMaxSpeed = starsConfig.particleMaxSpeed,
  particleWobbleSpeed = starsConfig.particleWobbleSpeed,
  particleWobble = starsConfig.particleWobble,
  canvasSize = starsConfig.canvasSize,
  sizeScale = 0.5,
  densityScale = 0.5,
) {
  const particleColors = starsConfig.particleColors;

  // Reduce particle density and canvas size on mobile devices
  if (window.innerWidth < 768) {
    particleCount =
      particleCount > 20
        ? 10
        : Math.max(1, Math.round(particleCount * densityScale));
    canvasSize = canvasSize > 1000 ? 1000 : canvasSize;
  } else {
    particleCount = Math.max(1, Math.round(particleCount * densityScale));
  }

  const minSize = particleMinSize * sizeScale;
  const maxSize = Math.max(minSize, particleMaxSize * sizeScale);

  const canvasElements = document.querySelectorAll(targetElementClassName);

  canvasElements.forEach((canvas) => {
    const ctx = canvas.getContext("2d");
    canvas.width = canvasSize;
    canvas.height = canvasSize;

    const particles = [];
    let rotX = 0;
    let rotY = 0;
    const baseTiltZ = Math.PI / 4; // Matches <group rotation={[0, 0, Math.PI / 4]}>
    let lastTime = performance.now();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Give each spore a virtual depth so rotation.x and rotation.y parallax naturally
        this.z = (Math.random() - 0.5) * canvas.width * 0.4;
        this.size = Math.random() * (maxSize - minSize) + minSize;
        this.speedY =
          Math.random() * (particleMaxSpeed - particleMinSpeed) -
          particleMaxSpeed;
        this.wobble = Math.random() * particleWobble;
        this.wobbleSpeed = Math.random() * particleWobbleSpeed;
        this.color =
          particleColors[Math.floor(Math.random() * particleColors.length)];
      }

      update(delta) {
        this.y += this.speedY * (delta * 60);
        this.x +=
          Math.sin(this.y * this.wobbleSpeed) * this.wobble * (delta * 60);

        if (this.y < -20) {
          this.y = canvas.height + Math.random() * 20;
          this.x = Math.random() * canvas.width;
          this.z = (Math.random() - 0.5) * canvas.width * 0.4;
          this.color =
            particleColors[Math.floor(Math.random() * particleColors.length)];
        }
      }

      draw(cx, cy, cosX, sinX, cosY, sinY, cosZ, sinZ) {
        // Center coordinates around canvas middle
        const px = this.x - cx;
        const py = this.y - cy;
        const pz = this.z;

        // Rotate around X axis (matches ref.current.rotation.x -= delta / 10)
        const y1 = py * cosX - pz * sinX;
        const z1 = py * sinX + pz * cosX;

        // Rotate around Y axis (matches ref.current.rotation.y -= delta / 15)
        const x2 = px * cosY + z1 * sinY;
        const z2 = -px * sinY + z1 * cosY;

        // Apply group Z tilt (Math.PI / 4)
        const rx = x2 * cosZ - y1 * sinZ;
        const ry = x2 * sinZ + y1 * cosZ;

        // Subtle perspective scale from virtual Z depth
        const fov = canvas.width;
        const perspective = fov / Math.max(120, fov + z2);
        const screenX = cx + rx * perspective;
        const screenY = cy + ry * perspective;
        const screenRadius = Math.max(0.25, this.size * perspective);

        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(screenX, screenY, screenRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate(now) {
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Exact match to StarBackground's useFrame rotation speeds & direction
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

  window.addEventListener("resize", () => {
    canvasElements.forEach((canvas) => {
      canvas.width = canvasSize;
      canvas.height = canvasSize;
    });
  });
}