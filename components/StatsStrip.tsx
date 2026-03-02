"use client";

export default function StatsStrip() {
  const sponsors = [
    "Adobe",
    "Figma",
    "Notion",
    "Google",
    "Meta",
    "Stripe",
    "Apple",
    "IDEO",
  ];

  return (
    <section className="statsStrip">
      <div className="marquee">
        <div className="marqueeInner">
          {[...sponsors, ...sponsors].map((name, i) => (
            <span key={i} className="marqueeItem">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
