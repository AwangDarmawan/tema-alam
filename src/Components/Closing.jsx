
export default function Closing() {
  return (
    <section
      className="
        relative isolate
        flex w-full
        flex-col items-center justify-center
        overflow-hidden
        px-5 py-14
        xs:py-12
        sm:py-20
        md:py-24
      "
    >
      {/* Background Overlay */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          z-0
        "
        aria-hidden="true"
      />

      {/* Closing Content */}
      <div className="relative z-10 flex w-full max-w-[550px] flex-col items-center text-center">

        {/* Nama Pengantin */}
        <h2
          className="
            font-leborn
            text-3xl font-normal
            leading-tight text-white
            xs:text-3xl
            xe:text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
          "
        >
          Sally & Adit
        </h2>

        {/* Ucapan Penutup */}
        <p
          className="
            mt-6
            max-w-[480px]
            rounded-xl
            border border-white/15
            bg-black/20
            px-4 py-4
            font-roboto
            italic
            text-xs
            font-normal
            leading-relaxed
            tracking-wide
            text-white
            backdrop-blur-md
            xs:text-xs
            xe:text-sm
            sm:mt-8
            sm:px-6
            sm:py-5
            sm:text-base
          "
        >
          Merupakan kehormatan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk
          memberikan doa restu kepada kami.
        </p>
      </div>
    </section>
  );
}
