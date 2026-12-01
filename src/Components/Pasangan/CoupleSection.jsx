import { useId } from "react";
import CoupleCard from "./CoupleCard";

const CoupleSection = ({ data }) => {
  const arcId = useId();

  if (!data?.bride || !data?.groom) return null;

  const { bride, groom } = data;

  return (
    <section
      id="couple"
      aria-labelledby="couple-heading"
      className="relative isolate min-h-screen w-full overflow-hidden text-white"
    >

      {/* Background Overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/20 backdrop-blur-md" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center px-4 py-8 xs:py-7 xe:py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">

        {/* Heading */}
        <div className="mb-1 h-20 w-52 xs:w-48 xe:w-52 sm:mb-2 sm:h-24 sm:w-60 md:h-28 md:w-72">
          <svg
            viewBox="0 0 300 130"
            className="h-full w-full overflow-visible"
            role="img"
            aria-labelledby="couple-heading"
          >
            <title id="couple-heading">
              The Wedding Of
            </title>

            <defs>
              <path
                id={arcId}
                d="M 35,112 A 115,115 0 0,1 265,112"
                fill="none"
              />
            </defs>

            <text
              fill="white"
              fontSize="25"
              fontFamily="Roboto, sans-serif"
              fontWeight="400"
              letterSpacing="2.5"
            >
              <textPath
                href={`#${arcId}`}
                startOffset="50%"
                textAnchor="middle"
              >
                THE WEDDING OF
              </textPath>
            </text>
          </svg>
        </div>

        {/* Bride */}
        <CoupleCard
          person={bride}
          title="The Bride"
        />

        {/* Separator */}
        <div
          className="my-5 flex items-center gap-4 sm:my-6 sm:gap-5"
          aria-hidden="true"
        >
          <span className="h-px w-10 bg-white/50 sm:w-14" />

          <span className="font-signate text-3xl sm:text-4xl">
            &
          </span>

          <span className="h-px w-10 bg-white/50 sm:w-14" />
        </div>

        {/* Groom */}
        <CoupleCard
          person={groom}
          title="The Groom"
        />

      </div>
    </section>
  );
};

export default CoupleSection;