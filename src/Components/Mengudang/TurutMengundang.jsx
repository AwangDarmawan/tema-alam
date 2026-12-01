
const femaleGuests = [
  "Umsana (Kakak)",
  "Fani Desdiani (Kakak)",
  "Mansyur (Keluarga)",
];
const maleGuests = [
  "Septian Bahtiyar (Kakak Pertama)",
  "Fadli Muhamad Buchory, S.H. (Kakak Kedua)",
  "Ibu yusnaeni (kakak)",
  "Ratna Sumirah (Bibi)",
];



function GuestCard({ title, guests }) {
  return (
    <div
      className="
        w-full
        rounded-xl
        border border-white/20
        bg-white/5
        px-4 py-5
        backdrop-blur-sm
        xs:px-4 xs:py-4
        sm:px-5 sm:py-6
        md:px-6
      "
    >
      <h3
        className="
          mb-4
          border-b border-white/20
          pb-3
          font-motterdam
          text-sm
          font-bold
          tracking-wide
          text-white
          sm:text-base
        "
      >
        {title}
      </h3>

      <ol
  className="
    list-decimal
    space-y-3
    pl-5
    font-roboto
    text-sm
    leading-relaxed
    text-white
    marker:font-semibold
    marker:text-white/70
    xs:text-xs
    xe:text-sm
    sm:text-base
    md:text-base
    lg:text-lg
  "
>
        {guests.map((guest) => (
          <li key={guest} className="break-words pl-1">
            {guest}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function TurutMengundang() {
  return (
    <section
      id="turut-mengundang"
      className="
        relative isolate
        w-full overflow-hidden
        px-5 py-10
        xs:px-4 xs:py-8
        sm:px-8 sm:py-12
        md:py-14
        lg:py-16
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
          mx-auto w-full
          max-w-2xl
        "
      >
        {/* Heading */}
     <h2
  className="
    mb-7
    flex flex-wrap
    items-center
    justify-center
    gap-x-2
    text-center
    leading-tight
    text-white
    sm:mb-9
  "
>
  <span
    className="
      font-leborn
      text-4xl
      font-normal
      xs:text-4xl
      xe:text-5xl
      sm:text-6xl
      md:text-7xl
    "
  >
    Turut
  </span>

  <span
    className="
      font-motterdam
      text-4xl
      font-normal
      xs:text-4xl
      xe:text-5xl
      sm:text-6xl
      md:text-7xl
    "
  >
    Mengundang
  </span>
</h2>
        {/* Cards */}
        <div
          className="
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            sm:gap-5
            md:gap-6
          "
        >
            <GuestCard
            title="Pihak Perempuan"
            guests={femaleGuests}
          />
          <GuestCard
            title="Pihak Laki-laki"
            guests={maleGuests}
          />
        </div>
      </div>
    </section>
  );
}
