
import { Heart } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

const HeroSection = () => {
  return (
    <section className="relative mx-auto flex min-h-dvh w-full max-w-[600px] justify-center overflow-hidden text-white">

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-dvh w-full flex-col items-center px-5 pt-14 text-center xs:px-4 xs:pt-12 xe:px-5 xe:pt-14 sm:px-8 sm:pt-16 md:pt-20">

        {/* Wedding Label */}
        <p className="font-roboto text-[9px] font-semibold uppercase tracking-[0.22em] xs:text-[9px] xe:text-[10px] sm:text-xs">
          The Wedding Of
        </p>

        {/* Couple Names */}
        <h1 className="mt-2 whitespace-nowrap font-leborn text-4xl leading-tight xs:text-4xl xe:text-5xl sm:text-6xl md:text-7xl">
          Sally & Adit
        </h1>

        {/* Wedding Date */}
        <div className="mt-4 flex w-full max-w-[280px] items-center justify-center gap-3 xs:mt-3 xe:mt-4 sm:mt-5">
          <span className="h-px flex-1 bg-white/80" />

          <p className="font-roboto text-[10px] font-medium tracking-[0.15em] xs:text-[10px] xe:text-xs sm:text-sm">
            27.12.2026
          </p>

          <span className="h-px flex-1 bg-white/80" />
        </div>
      <div className="mt-5 w-full max-w-[310px] px-3 xs:mt-4 xe:mt-5 sm:mt-7 sm:max-w-[420px] md:max-w-[480px] lg:max-w-[520px]">
        <p className="font-roboto text-[11px] font-medium italic leading-[1.9] tracking-wide text-white/90 sm:text-sm md:text-base">
          <span className="mr-1">"</span>

        <TypeAnimation
          sequence={[
            1200,
            "Aku senantiasa menjagamu, bersyukur kepada Allah karena telah mempertemukan kita dalam kisah yang indah ini. Semoga cinta kita selalu dalam lindungan-Nya.",
            2000,
            "",
            800,
          ]}
          wrapper="span"
          speed={25}
          deletionSpeed={60}
          cursor={true}
          repeat={Infinity}
        />

        <span className="ml-1">"</span>
      </p>
    </div>
    <div className="mt-5 flex flex-col items-center xs:mt-4 xe:mt-5 sm:mt-7">
      <Heart
        size={13}
        strokeWidth={1}
        className="mt-2"
        aria-hidden="true"
      />
    </div>
      </div>
    </section>
  );
};

export default HeroSection;
