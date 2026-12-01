
export default function WishCard({ wish }) {
  const statusStyle = {
    Ya: "bg-green-400/15 text-green-300 border-green-400/30",
    Mungkin: "bg-yellow-400/15 text-yellow-300 border-yellow-400/30",
    Tidak: "bg-red-400/15 text-red-300 border-red-400/30",
  };

  const status = wish.kehadiran || "Belum dikonfirmasi";

  return (
    <article
      className="
        border-b border-white/15
        pb-4 last:border-b-0
        sm:pb-5
      "
    >
      {/* Header: Kehadiran + Nama */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">

        {/* Nama */}
        <h3
          className="
            font-roboto
            text-xs
            font-bold
            leading-relaxed
            text-white
            xs:text-xs
            xe:text-sm
            sm:text-sm
            md:text-base
          "
        >
          {wish.nama}
        </h3>
         {/* Badge Kehadiran */}
        <span
          className={`
            inline-flex items-center
            rounded-full border
            px-2.5 py-1
            font-roboto
            text-[9px] font-semibold
            leading-none
            tracking-wide
            sm:px-3 sm:py-1.5
            sm:text-[10px]
            md:text-xs
            ${statusStyle[wish.kehadiran] || "bg-white/10 text-white/70 border-white/20"}
          `}
        >
          <span
            className={`
              mr-1.5 h-1.5 w-1.5
              rounded-full
              ${
                wish.kehadiran === "Ya"
                  ? "bg-green-400"
                  : wish.kehadiran === "Mungkin"
                  ? "bg-yellow-400"
                  : wish.kehadiran === "Tidak"
                  ? "bg-red-400"
                  : "bg-white/50"
              }
            `}
          />
          {status}
        </span>
      </div>

      {/* Pesan */}
      <p
        className="
          mt-2
          whitespace-pre-line
          break-words
          font-roboto
          text-xs
          font-normal
          leading-relaxed
          text-white/95
          xs:text-xs
          xe:text-sm
          sm:text-sm
          md:text-base
        "
      >
        {wish.pesan}
      </p>
    </article>
  );
}
