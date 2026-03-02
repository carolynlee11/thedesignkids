"use client";

import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    const cursorEl = document.getElementById("cursor");
    if (!cursorEl) return;

    // ✅ From here on, TypeScript knows this is NOT null
    const cursor = cursorEl as HTMLElement;

    let x = -999;
    let y = -999;
    let targetX = -999;
    let targetY = -999;

    let shown = false;
    const speed = 0.18;

    function animate() {
      x += (targetX - x) * speed;
      y += (targetY - y) * speed;

      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    }

    animate();

    function onMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!shown) {
        cursor.classList.add("is-visible");
        shown = true;
      }
    }

    function isInteractive(el: Element | null) {
      if (!el) return false;
      return Boolean(
        el.closest("a, button, [role='button'], [data-cursor='hover']")
      );
    }

    function onOver(e: MouseEvent) {
      const t = e.target as Element | null;
      if (isInteractive(t)) cursor.classList.add("is-hover");
    }

    function onOut(e: MouseEvent) {
      const t = e.target as Element | null;
      if (isInteractive(t)) cursor.classList.remove("is-hover");
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, []);

  return null;
}