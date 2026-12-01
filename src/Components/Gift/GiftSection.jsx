
import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

import GiftCard from "./GiftCard";
import giftData from "../../Data/giftData";

const COPY_FEEDBACK_DURATION = 2000;

export default function GiftSection() {
  const [copyStatus, setCopyStatus] = useState(null);

  const timerRef = useRef(null);

  // Clear timer when component unmounts
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Copy account number
  const handleCopy = useCallback(async (account) => {
    // Clear previous timer
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    setCopyStatus({
      id: account.id,
      status: "loading",
    });

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API tidak tersedia");
      }

      await navigator.clipboard.writeText(
        account.accountNumber
      );

      setCopyStatus({
        id: account.id,
        status: "success",
      });

    } catch (error) {
      console.error("Gagal menyalin nomor rekening:", error);

      setCopyStatus({
        id: account.id,
        status: "error",
      });
    }

    // Reset feedback
    timerRef.current = window.setTimeout(() => {
      setCopyStatus(null);
      timerRef.current = null;
    }, COPY_FEEDBACK_DURATION);

  }, []);

  return (
    <section
      id="gift"
      aria-labelledby="gift-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
    >

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">

        {/* Heading */}
        <header className="mb-10 flex flex-col items-center text-center sm:mb-12">

          <div className="mb-3 flex items-center gap-2 text-white/80">

            <Sparkles
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span className="font-roboto text-[10px] uppercase tracking-[0.3em] sm:text-xs">
              A Little Gift of Love
            </span>

            <Sparkles
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <h2
            id="gift-title"
            className="font-leborn text-[clamp(2.5rem,8vw,4rem)] leading-none drop-shadow-md"
          >
            Love
          </h2>

          <span
            aria-hidden="true"
            className="-mt-1 font-motterdam text-[clamp(3rem,10vw,5rem)] leading-[0.85] drop-shadow-md"
          >
            Gift
          </span>

          <p className="mt-5 max-w-[310px] font-roboto italic text-[11px] leading-relaxed tracking-wide text-white/85 drop-shadow-md sm:max-w-md sm:text-sm">
            Doa restu Anda merupakan hadiah terindah bagi kami.
            Namun, apabila ingin memberikan tanda kasih,
            dapat melalui rekening berikut.
          </p>

        </header>

        {/* Gift Cards */}
        <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:max-w-3xl sm:gap-6 md:grid-cols-2">

          {giftData.map((account) => (
            <GiftCard
              key={account.id}
              account={account}
              status={
                copyStatus?.id === account.id
                  ? copyStatus.status
                  : null
              }
              onCopy={handleCopy}
            />
          ))}

        </div>

        {/* Footer
        <footer className="mt-10 flex flex-col items-center text-center sm:mt-12">

          <Heart
            size={20}
            strokeWidth={1.3}
            className="mb-3 fill-white/20"
            aria-hidden="true"
          />

          <p className="font-motterdam text-2xl sm:text-3xl">
            Thank You
          </p>

          <p className="mt-2 font-roboto text-[10px] tracking-widest text-white/70 sm:text-xs">
            WITH LOVE
          </p>

        </footer> */}

      </div>
    </section>
  );
}
