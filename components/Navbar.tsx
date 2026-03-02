"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // ESC to close
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // lock scroll while menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="nav2">
      <div className="nav2Inner">
        <a className="nav2Contact" href="#connect">
          CONTACT
        </a>

        <div className="nav2Brand" aria-label="The Design Kids">
          DK
        </div>

        <button
          className={`nav2MenuBtn ${open ? "is-open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="site-menu"
        >
          <span className="nav2MenuIcon" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="nav2MenuLabel">{open ? "CLOSE" : "MENU"}</span>
        </button>
      </div>

      {/* Yellow overlay menu */}
<div id="site-menu" className={`menuOverlay ${open ? "is-open" : ""}`}>
  <button
    className="menuClose"
    aria-label="Close menu"
    onClick={() => setOpen(false)}
  >
    ×
  </button>

  <div className="menuOverlayInner">

          <nav className="menuLinks" aria-label="Site">
            <a onClick={() => setOpen(false)} href="#about">
              About
            </a>
            <a onClick={() => setOpen(false)} href="#projects">
              Projects
            </a>
            <a onClick={() => setOpen(false)} href="#connect">
              Connect
            </a>
            <a onClick={() => setOpen(false)} href="#join">
              Join
            </a>
          </nav>

          <div className="menuMeta">
            <div className="menuMetaCol">
              <div className="menuMetaLabel">Email</div>
              <a href="mailto:hello@thedesignkids.org">hello@thedesignkids.org</a>
            </div>
            <div className="menuMetaCol">
              <div className="menuMetaLabel">Social</div>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Instagram
              </a>
              <a href="#" onClick={(e) => e.preventDefault()}>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
