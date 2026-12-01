
import InstagramIcon from "./InstagramIcon";

const CoupleCard = ({ person, title }) => {
  if (!person) return null;

  return (
    <article className="flex w-full flex-col items-center text-center">

      {/* Profile Title */}
      <p className="mb-3 font-roboto text-[10px] uppercase tracking-[0.3em] sm:mb-4 sm:text-xs">
        {title}
      </p>

      {/* Profile Photo */}
      <figure className="w-[75%] max-w-[250px] xs:w-[70%] xe:w-[65%] sm:w-[55%] sm:max-w-[270px]">
        <div className="aspect-[3/4] overflow-hidden shadow-xl bg-black/10">
          <img
            src={person.image}
            alt={`Foto ${person.name}`}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              console.error("Gagal memuat foto:", person.image);
            }}
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />
        </div>
      </figure>

      {/* Couple Name */}
      <h3 className="mt-4 px-2 font-signate text-2xl leading-tight xs:text-[26px] xe:text-[28px] sm:mt-5 sm:text-4xl md:text-5xl lg:text-[3.25rem]">
        {person.name}
      </h3>

      {/* Birth Order */}
      <p className="mt-2 px-2 font-serif text-sm leading-relaxed tracking-wide sm:text-base md:text-lg">
        {person.birthOrder}
      </p>

      {/* Parents */}
      <p className="mt-1 max-w-[300px] px-2 font-serif text-base italic leading-relaxed sm:max-w-[360px] sm:text-lg md:max-w-[400px] md:text-xl">
        {person.parents}
      </p>

      {/* Instagram */}
      {person.instagram && (
        <a
          href={person.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${person.name}`}
          className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 text-white transition-all duration-300 hover:bg-white hover:text-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <InstagramIcon />
        </a>
      )}

    </article>
  );
};

export default CoupleCard;
