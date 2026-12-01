
const MapIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
    <path d="M9 3v15M15 6v15" />
    <path d="M12 8a2.5 2.5 0 0 0-2.5 2.5c0 1.8 2.5 4 2.5 4s2.5-2.2 2.5-4A2.5 2.5 0 0 0 12 8z" />
  </svg>
);

const EventCard = ({ event }) => {
  if (!event) return null;

  return (
    <article className="flex min-h-[240px] w-full flex-col items-center rounded-2xl bg-white px-5 py-6 text-center text-[#806c52] shadow-[0_4px_18px_rgba(0,0,0,0.20)] sm:min-h-[260px] sm:px-8 sm:py-7">

      {/* Event Title */}
      <h3 className="font-signate text-3xl leading-tight sm:text-4xl">
        {event.title}
      </h3>

      {/* Date */}
      <time
        dateTime={event.dateTime}
        className="mt-3 font-serif text-sm tracking-[0.12em] sm:text-base md:text-lg"
      >
        {event.dateLabel}
      </time>

      {/* Time */}
      <p className="mt-3 font-serif text-sm tracking-[0.12em] sm:text-base">
        {event.time}
      </p>

      {/* Location */}
      <div className="mt-5 max-w-[290px] font-serif text-xs leading-relaxed sm:max-w-[360px] sm:text-sm">
        <p>{event.venue}</p>
        {event.address && <p>{event.address}</p>}
      </div>

      {/* Map Link */}
      {event.mapsUrl && (
        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lihat lokasi ${event.title} di Google Maps`}
          className="mt-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full pt-4 text-[#806c52] transition-transform duration-300 hover:scale-110 hover:text-[#a68b65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806c52]"
        >
          <MapIcon />
        </a>
      )}

    </article>
  );
};

export default EventCard;
