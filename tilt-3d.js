/**
 * LPU University Portal - 3D Interactive Parallax & Dynamic Specular Tilt Engine
 * Provides authentic hardware-accelerated 3D perspective tilt and dynamic cursor sheen reflection.
 */

(function() {
  const MAX_TILT = 7; // Max tilt degrees
  const PERSPECTIVE = 850; // Viewport distance

  function initTilt(el) {
    if (el._tiltInitialized) return;
    el._tiltInitialized = true;

    // Append dynamic specular glare element if not already present
    if (!el.querySelector(".specular-glare")) {
      const glare = document.createElement("div");
      glare.className = "specular-glare";
      el.appendChild(glare);
    }

    let rafId = null;

    function onMouseMove(e) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const dx = (x - rect.width / 2) / (rect.width / 2);
        const dy = (y - rect.height / 2) / (rect.height / 2);

        const tiltX = (-dy * MAX_TILT).toFixed(2);
        const tiltY = (dx * MAX_TILT).toFixed(2);

        el.style.setProperty("--mouse-x", `${x}px`);
        el.style.setProperty("--mouse-y", `${y}px`);
        el.style.transform = `perspective(${PERSPECTIVE}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px) translateZ(12px)`;
      });
    }

    function onMouseLeave() {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = `perspective(${PERSPECTIVE}px) rotateX(0deg) rotateY(0deg) translateY(0) translateZ(0)`;
      el.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
    }

    function onMouseEnter() {
      el.style.transition = "transform 0.1s ease-out";
    }

    el.addEventListener("mouseenter", onMouseEnter);
    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);
  }

  function scanAndBind() {
    const selectors = [
      ".card-3d-elevated",
      ".kpi-3d",
      ".id-card-3d",
      ".book-3d-card",
      ".feature-card-3d",
      ".company-3d-card",
      "[data-tilt-3d]"
    ];

    document.querySelectorAll(selectors.join(", ")).forEach(initTilt);
  }

  // Bind on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scanAndBind);
  } else {
    scanAndBind();
  }

  // Observe DOM for newly rendered dynamic cards
  const observer = new MutationObserver((mutations) => {
    let shouldScan = false;
    for (const m of mutations) {
      if (m.addedNodes.length > 0) {
        shouldScan = true;
        break;
      }
    }
    if (shouldScan) scanAndBind();
  });

  observer.observe(document.body, { childList: true, subtree: true });

  window.initInteractive3DTilt = scanAndBind;
})();
