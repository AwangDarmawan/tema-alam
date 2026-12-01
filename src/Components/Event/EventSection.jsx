
import EventGallery from "./EventGallery";
import EventCountdown from "./EVentCountdown";
import EventCard from "./EventCard";

const EventSection = ({ data }) => {
  if (!data) return null;

  const { backgroundImage, gallery, targetDate, events = [] } = data;

  return (
    <section
      id="event"
      aria-labelledby="event-heading"
      className="relative isolate w-full overflow-hidden"
    >

      

      {/* Background Overlay */}
      <div className="absolute inset-0 -z-10 " />

      {/* Main Content */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-12 pt-8 xs:pt-7 xe:pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-12 lg:pt-16">

        {/* Heading */}
        <div className="relative z-20 text-center text-white">
          <h2
            id="event-heading"
            className="font-serif text-4xl leading-none sm:text-5xl md:text-6xl"
          >
            Wedding
          </h2>

          <p className="-mt-1 ml-12 font-signate text-4xl leading-none sm:ml-16 sm:text-5xl md:text-6xl">
            Event
          </p>
        </div>

        {/* Gallery */}
        <div className="w-full">
          <EventGallery images={gallery} />
        </div>

        {/* Countdown */}
        {targetDate && (
          <EventCountdown targetDate={targetDate} />
        )}

        {/* Event Cards */}
        {events.length > 0 && (
          <div className="mt-6 grid w-full max-w-[520px] grid-cols-1 gap-5 sm:mt-8 sm:gap-7 lg:max-w-5xl lg:grid-cols-2 lg:gap-8">

            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
              />
            ))}

          </div>
        )}

      </div>
    </section>
  );
};

export default EventSection;
