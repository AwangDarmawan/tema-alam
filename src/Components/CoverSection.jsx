
import { Mail } from "lucide-react";
import { useParams } from "react-router-dom";
import coverImage from "../assets/Img/sally1.webp";

const CoverSection = ({ isOpen, onOpen }) => {
  const { nama } = useParams();

  return (
    <section
      className={`
        fixed inset-0 z-50
        flex min-h-dvh w-full
        items-start justify-center
        overflow-hidden bg-black
        transition-transform duration-1000 ease-in-out
        ${isOpen ? "-translate-y-full pointer-events-none" : "translate-y-0"}
      `}
    >
      {/* Background */}
      <img
        src={coverImage}
        alt="Prewedding Sally dan Adit"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

      {/* Content */}
      <div className="relative z-10 flex min-h-dvh w-full max-w-[600px] flex-col items-center justify-between px-4 py-12 text-center text-white xs:py-10 xe:py-12 sm:px-8 sm:py-16">

        {/* Header */}
        <div className="mt-2">
          <p className="font-roboto text-[9px] font-medium uppercase tracking-[0.22em] xs:text-[9px] xe:text-[10px] sm:text-xs">
            Wedding Invitation
          </p>

          <h1 className="mt-2 font-leborn text-2xl leading-tight xs:text-2xl xe:text-3xl sm:text-4xl">
            Sally & Adit
          </h1>
        </div>

        {/* Bottom */}
        <div className="mb-2 flex flex-col items-center sm:mb-5">

          {/* Guest Information */}
          <div className="mt-5 flex flex-col items-center">
            <div className="mt-1 inline-block rounded-lg border border-white/20 bg-white/10 px-4 py-1 backdrop-blur-md">

              <p className="font-roboto text-sm font-normal italic tracking-wide xs:text-sm xe:text-base sm:text-base md:text-lg">
                Kepada Yth.
              </p>

              <p className="mt-1 font-roboto text-base font-semibold tracking-wide xs:text-base xe:text-lg sm:text-lg md:text-xl">
                {nama}
              </p>

            </div>

            {/* Open Invitation Button */}
            <button
              type="button"
              onClick={onOpen}
              disabled={isOpen}
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-black px-7 py-3 font-roboto text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-lg transition-all duration-300 hover:bg-neutral-800 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xs:px-7 xs:text-xs xe:px-8 xe:text-sm sm:min-h-14 sm:px-10 sm:text-sm md:px-12 md:text-base"
            >
              <Mail
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Buka Undangan
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CoverSection;
