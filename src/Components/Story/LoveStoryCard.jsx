
export default function LoveStoryCard({ story }) {
  return (
    <article className="relative pl-10 sm:pl-12">

      {/* Timeline Dot */}
      <span
        className="
          absolute left-[7px] top-5
          h-3.5 w-3.5
          rounded-full
          border-2 border-white
          bg-[#9b9b70]
          shadow-[0_0_12px_rgba(255,255,255,0.5)]
          sm:left-[11px]
        "
      />

      {/* Story Card */}
      <div
        className="
          rounded-xl
          border border-white/20
          bg-black/25
          p-5
          shadow-lg
          backdrop-blur-md
          sm:p-7
        "
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-roboto text-[10px] uppercase tracking-[0.2em] text-white/70 sm:text-xs">
            {story.label}
          </span>

          <span className="font-signate text-3xl text-white sm:text-4xl">
            {story.year}
          </span>
        </div>

        <h3 className="mt-3 font-leborn text-2xl text-white sm:text-3xl">
          {story.title}
        </h3>

        <p className="mt-3 font-roboto text-xs leading-[1.9] tracking-wide text-white/85 sm:text-sm">
          {story.description}
        </p>
      </div>
    </article>
  );
}
