
export default function Footer() {
  return (
    <footer
      className="
        relative isolate
        w-full overflow-hidden
        px-5 py-8
        xs:px-4 xs:py-7
        sm:px-8 sm:py-10
        md:py-12
      "
    >
      {/* Background Overlay */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          z-0
          bg-black/10
          backdrop-blur-md
        "
        aria-hidden="true"
      />

      <div
        className="
          relative z-10
          mx-auto
          flex w-full
          max-w-2xl
          flex-col
          items-center
          text-center
        "
      >
        {/* Made By */}
        <p
          className="
            font-roboto
            text-[10px]
            font-medium
            uppercase
            tracking-[0.3em]
            text-white/70
            sm:text-xs
          "
        >
          Made By
        </p>

        {/* Brand */}
        <h2
          className="
            mt-1
            font-leborn
            text-3xl
            font-normal
            leading-tight
            text-white
            xs:text-3xl
            xe:text-4xl
            sm:text-5xl
            md:text-6xl
          "
        >
          4daDigital
        </h2>

        {/* Divider */}
        <div
          className="
            my-4
            h-px w-12
            bg-white/40
            sm:my-5 sm:w-16
          "
        />

        {/* Promo */}
        <p
          className="
            font-roboto
            text-xs
            font-semibold
            text-white
            xs:text-xs
            sm:text-sm
             animate-pulse
             italic
          "
        >
          🎉 Promo Spesial Bulan Ini!
        </p>

        <p
          className="
            mt-2
            max-w-sm
            font-roboto
            italic
            text-[10px]
            leading-relaxed
            text-white/80
            xs:text-[11px]
            sm:text-sm
          "
        >
          Diskon hingga{" "}
          <span className="font-bold text-white">
            60%
          </span>{" "}
          untuk seluruh template website undangan digital.
        </p>

        {/* CTA */}
        <a
          href="https://web-4dadigital.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="
            mt-5
            inline-flex
            items-center
            justify-center
            rounded-full
            border border-white/40
            bg-white/10
            px-5 py-2.5
            font-roboto
            text-[10px]
            font-semibold
            tracking-wide
            text-white
            shadow-sm
            transition-all
            duration-300
            hover:scale-105
            hover:bg-white/20
            active:scale-95
            xs:text-[11px]
            sm:mt-6 sm:px-7 sm:py-3
            sm:text-xs
          "
        >
          Lihat Semua Template
        </a>

        {/* Copyright */}
        <p
          className="
            mt-7
            font-roboto
            text-[9px]
            tracking-wide
            text-white/50
            sm:mt-9 sm:text-[10px]
          "
        >
          © {new Date().getFullYear()} 4daDigital. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
