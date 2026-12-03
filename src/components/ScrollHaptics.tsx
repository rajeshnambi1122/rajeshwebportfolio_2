"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const HAPTIC_COOLDOWN_MS = 180;
const HAPTIC_DURATION_MS = 6;

export default function ScrollHaptics() {
  const pathname = usePathname();
  const hasInteracted = useRef(false);
  const lastPulseAt = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined" || typeof navigator === "undefined") return;
    if (!("vibrate" in navigator)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const markInteracted = () => {
      hasInteracted.current = true;
    };

    window.addEventListener("touchstart", markInteracted, { passive: true });
    window.addEventListener("pointerdown", markInteracted, { passive: true });

    const triggerMicroHaptic = () => {
      if (!hasInteracted.current) return;
      const now = Date.now();
      if (now - lastPulseAt.current < HAPTIC_COOLDOWN_MS) return;
      lastPulseAt.current = now;
      try {
        navigator.vibrate(HAPTIC_DURATION_MS);
      } catch {
        // Ignore browsers that block vibrate()
      }
    };

    const targets = Array.from(
      document.querySelectorAll(
        "section, .project-card, .timeline-item, .cert-section, .bookshelf-container"
      )
    );

    let initialPass = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (initialPass) {
          initialPass = false;
          return;
        }
        const newlyVisible = entries.some((entry) => entry.isIntersecting);
        if (newlyVisible) {
          triggerMicroHaptic();
        }
      },
      { threshold: 0.25 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      window.removeEventListener("touchstart", markInteracted);
      window.removeEventListener("pointerdown", markInteracted);
    };
  }, [pathname]);

  return null;
}
