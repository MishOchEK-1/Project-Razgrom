const body = document.body;
const heroSection = document.querySelector("#hero");
const parallaxRoot = document.querySelector("[data-parallax-root]");
const joinForm = document.querySelector('[data-form="join-request"]');
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let heroSceneReady = !heroSection;
let heroBootFailsafe = null;

const revealHeroImmediately = () => {
  if (heroBootFailsafe !== null) {
    window.clearTimeout(heroBootFailsafe);
    heroBootFailsafe = null;
  }

  body.classList.remove("is-hero-boot", "is-hero-entering", "is-hero-stage-2");
  body.classList.add("is-hero-revealed");
  heroSceneReady = true;
};

if (joinForm) {
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}

if (heroSection) {
  heroBootFailsafe = window.setTimeout(() => {
    if (!heroSceneReady || body.classList.contains("is-hero-boot")) {
      revealHeroImmediately();
    }
  }, 4200);

  if (reduceMotion) {
    revealHeroImmediately();
  } else {
    heroSceneReady = false;

    const startHeroEntrance = () => {
      body.classList.add("is-hero-entering");
      body.classList.remove("is-hero-boot");

      window.setTimeout(() => {
        body.classList.add("is-hero-stage-2");
      }, 860);

      window.setTimeout(() => {
        body.classList.add("is-hero-revealed");
        body.classList.remove("is-hero-entering", "is-hero-stage-2");
        if (heroBootFailsafe !== null) {
          window.clearTimeout(heroBootFailsafe);
          heroBootFailsafe = null;
        }
        heroSceneReady = true;
        body.dispatchEvent(new CustomEvent("hero:revealed"));
      }, 2250);
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(startHeroEntrance, 40);
    });
  }
} else {
  heroSceneReady = true;
}

if (parallaxRoot && !reduceMotion) {
  const mainImage = parallaxRoot.querySelector(".hero__main-image");
  const accentImage = parallaxRoot.querySelector(".hero__accent-image");

  if (mainImage && accentImage) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;
    const settleThreshold = 0.001;

    const render = () => {
      mainImage.style.transform = `translate(${currentX * 14}px, ${14 + currentY * 10}px)`;
      accentImage.style.transform = `translate(calc(-50% + ${currentX * 24}px), calc(-50% + ${
        currentY * 18
      }px))`;
    };

    const stopTick = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      render();

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);

      if (dx < settleThreshold && dy < settleThreshold) {
        currentX = targetX;
        currentY = targetY;
        render();
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startTick = () => {
      if (rafId === null && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    parallaxRoot.addEventListener("pointermove", (event) => {
      if (!heroSceneReady) {
        return;
      }

      const rect = parallaxRoot.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      targetX = px;
      targetY = py;
      startTick();
    });

    parallaxRoot.addEventListener("pointerleave", () => {
      if (!heroSceneReady) {
        return;
      }

      targetX = 0;
      targetY = 0;
      startTick();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopTick();
        return;
      }

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);
      if (dx >= settleThreshold || dy >= settleThreshold) {
        startTick();
      }
    });

    body.addEventListener(
      "hero:revealed",
      () => {
        targetX = 0;
        targetY = 0;
        startTick();
      },
      { once: true }
    );

    render();
  }
}

const glitchTargets = [...document.querySelectorAll("[data-glitch]")];

if (glitchTargets.length && !reduceMotion) {
  let glitchPulseTimeoutId = null;
  let glitchCleanupTimeoutId = null;
  let glitchRunning = false;

  const stopGlitchPulse = () => {
    glitchRunning = false;

    if (glitchPulseTimeoutId !== null) {
      window.clearTimeout(glitchPulseTimeoutId);
      glitchPulseTimeoutId = null;
    }

    if (glitchCleanupTimeoutId !== null) {
      window.clearTimeout(glitchCleanupTimeoutId);
      glitchCleanupTimeoutId = null;
    }

    glitchTargets.forEach((target) => target.classList.remove("is-glitching"));
  };

  const pulseGlitch = () => {
    if (!glitchRunning || document.hidden) {
      return;
    }

    const target = glitchTargets[Math.floor(Math.random() * glitchTargets.length)];
    if (!target) {
      return;
    }

    target.classList.add("is-glitching");
    glitchCleanupTimeoutId = window.setTimeout(() => {
      target.classList.remove("is-glitching");
    }, 210);

    const nextDelay = 1400 + Math.random() * 2400;
    glitchPulseTimeoutId = window.setTimeout(pulseGlitch, nextDelay);
  };

  const startGlitchPulse = () => {
    if (glitchRunning || document.hidden) {
      return;
    }

    glitchRunning = true;
    glitchPulseTimeoutId = window.setTimeout(pulseGlitch, 380);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopGlitchPulse();
      return;
    }

    if (heroSceneReady) {
      startGlitchPulse();
    }
  });

  if (heroSceneReady) {
    startGlitchPulse();
  } else {
    body.addEventListener("hero:revealed", startGlitchPulse, { once: true });
  }
}
