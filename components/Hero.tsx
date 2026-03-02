import Image from "next/image";

export default function Hero() {
  return (
    <section className="landingHero">
      <div className="landingImage" aria-hidden="true">
        <Image
          src="/hero-left.jpg"
          alt=""
          width={520}
          height={260}
          priority
          className="landingImageImg"
        />
      </div>

      <div className="landingStar" aria-hidden="true">
        <div className="landingStarSpin">
          <Image src="/staricon.png" alt="" fill priority className="landingStarImg" />
        </div>
      </div>

      <div className="landingTitleWrap">
        <h1 className="landingTitle">THE DESIGN KIDS</h1>
      </div>
    </section>
  );
}