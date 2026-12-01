
import loveStoryData from "../../Data/loveStoryData";
import LoveStoryCard from "./LoveStoryCard";

export default function LoveStory() {
  return (
    <section
      className="
        relative isolate
        overflow-hidden
        px-5 py-16
        xs:py-14
        sm:py-20
        md:py-24
      "
    >
      {/* Background Overlay */}
      <div
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-black/20
          backdrop-blur-[2px]
        "
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-2xl">

        {/* Heading */}
        <header className="mb-12 text-center sm:mb-16">
          <p className="font-roboto text-[10px] uppercase tracking-[0.35em] text-white/80 sm:text-xs">
            Our Journey Together
          </p>

          <h2 className="mt-3 font-leborn text-4xl text-white xs:text-4xl xe:text-5xl sm:text-6xl">
            Love Story
          </h2>

          <p className="mx-auto mt-4 max-w-sm font-roboto text-xs leading-relaxed text-white/80 sm:text-sm">
            Setiap pertemuan memiliki cerita, setiap perjalanan memiliki
            makna, dan setiap waktu membawa kami menuju satu tujuan.
          </p>
        </header>

        {/* Timeline */}
        <div className="relative">

          {/* Timeline Line */}
          <div
            className="
              absolute bottom-5 left-[13px] top-5
              w-px bg-white/40
              sm:left-[17px]
            "
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-10">
            {loveStoryData.map((story) => (
              <LoveStoryCard
                key={story.year}
                story={story}
              />
            ))}
          </div>
        </div>

        {/* Closing */}
        <footer className="mt-12 text-center sm:mt-16">
          <p className="font-roboto text-xs italic leading-relaxed text-white/80 sm:text-sm">
            "Bukan tentang seberapa cepat sebuah cerita dimulai,
            tetapi tentang bagaimana dua hati memilih untuk
            tetap bersama hingga akhir."
          </p>
        </footer>

      </div>
    </section>
  );
}
