"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function AboutBlock() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && el.classList.add("is-in"),
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="aboutSection">
      <div ref={ref} className="aboutInner">
        <div className="aboutLeft">
          <div className="aboutKickerRow">
        <span className="aboutKicker">WE ARE</span>
        </div>


          <h2 className="aboutHeadline">
            Stanford University’s first and only student-run design studio.
          </h2>

          <a className="aboutBtn" href="#team">
            MEET THE TEAM
          </a>
        </div>

        <div className="aboutRight">
          <div className="aboutImage">
            <Image
              src="/about.jpg"
              alt="The Design Kids presenting at a campus event"
              fill
              priority
              className="aboutImageImg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
