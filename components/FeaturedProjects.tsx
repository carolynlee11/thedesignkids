"use client";

import { useMemo, useRef, useState } from "react";

type Project = {
  title: string;
  type: string;        // e.g. "Creative Client"
  desc: string;        // 1–2 liner
  year?: string;       // optional; can be blank if you don’t want it
  image: string;       // path in /public
  href?: string;
};

export default function FeaturedProjects() {
  const projects: Project[] = useMemo(
    () => [
      {
        title: "Aardvark Design Labs",
        type: "Creative Client",
        desc:
          "Needfinding research to understand the increasingly critical role video plays in education and design more effective human-centered learning experiences.",
        year: "2025",
        image: "/aardvark.jpg",
        href: "#",
      },
      {
        title: "The Stanford Designathon",
        type: "Design Hackathon",
        desc:
          "100+ students. 4 bold prompts. 48 hours to build. Last May, we hosted Stanford’s first-ever Design Hackathon with partners Adobe Substance, Partiful, Corner, and Pika.",
        year: "2025",
        image: "/designathon.jpg",
        href: "#",
      },
      {
        title: "Neighborhood Logos",
        type: "Creative Client",
        desc:
          "Building the official brand suite for Stanford University’s housing “Neighborhood” system.",
        year: "2024",
        image: "/neighborhood.jpg",
        href: "#",
      },
    ],
    []
  );

  const [active, setActive] = useState<Project | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement | null>(null);

  function onMove(e: React.MouseEvent) {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();

    setPos({
      x: e.clientX - r.left,
      y: e.clientY - r.top,
    });
  }

  return (
    <section className="featuredWork" onMouseMove={onMove} id="projects">
      <div className="featuredWorkInner" ref={wrapRef}>
        <div className="featuredWorkHeader">
          <span className="featuredWorkLabel">Featured work</span>
        </div>

        <div className="featuredWorkList" role="list">
          {projects.map((p) => {
            const RowTag: any = p.href ? "a" : "div";
            return (
              <RowTag
                key={p.title}
                href={p.href}
                className="featuredWorkRow"
                role="listitem"
                onMouseEnter={() => setActive(p)}
                onMouseLeave={() => setActive(null)}
              >
                <div className="featuredWorkRowTop">
                  <span className="featuredWorkTitle">{p.title}</span>
                  {p.year ? <span className="featuredWorkYear">{p.year}</span> : null}
                </div>

                <div className="featuredWorkMeta">{p.type}</div>
                <div className="featuredWorkDesc">{p.desc}</div>
              </RowTag>
            );
          })}
        </div>

        {/* cursor-follow image */}
        <div
          className={`hoverFloat ${active ? "is-on" : ""}`}
          style={{ left: pos.x, top: pos.y }}
          aria-hidden="true"
        >
          <div
            className="hoverFloatImg"
            style={{ backgroundImage: active ? `url(${active.image})` : "none" }}
          />
        </div>
      </div>
    </section>
  );
}