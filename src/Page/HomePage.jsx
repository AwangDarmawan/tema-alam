
import { useState, useRef } from "react";
import { Radio, X } from "lucide-react";

import CoverSection from "../Components/CoverSection";
import MainBackground from "../Layout/MainBackground";

import Closing from "../Components/Closing";
import EventGallery from "../Components/Event/EventGallery";
import EventSection from "../Components/Event/EventSection";
import Footer from "../Components/Footer";
import Gallery from "../Components/Gallery/Gallery";
import GiftSection from "../Components/Gift/GiftSection";
import HeroSection from "../Components/Hero/HeroSection";
import TurutMengundang from "../Components/Mengudang/TurutMengundang";
import CoupleSection from "../Components/Pasangan/CoupleSection";
import Wishes from "../Components/RSVP/WishSection";

import invitationData from "../Data/invitationData";
import weddingData from "../Data/weddingData";

import Lagu from "../assets/Img/raim.mp3";
import LoveStory from "../Components/Story/LoveStory";

function HomePage() {
  const [open, setOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  // Buka Undangan + Play Musik
  const handleOpenInvitation = async () => {
    setOpen(true);

    const audio = audioRef.current;

    if (!audio) return;

    try {
      await audio.play();
    } catch (error) {
      console.error("Musik gagal diputar:", error);
      setIsPlaying(false);
    }
  };

  // Toggle Musik
  const handleToggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Musik gagal diputar:", error);
        setIsPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      {/* Background */}
      <MainBackground />

      {/* Main Invitation */}
      <main className="relative z-0 w-full overflow-hidden">
        <HeroSection />

        <CoupleSection data={invitationData} />

        <EventSection data={weddingData} />

        <EventGallery />

        <Gallery />

        <LoveStory/>
        <GiftSection />

        <Wishes />

        <TurutMengundang />

        <Closing />

        <Footer />
      </main>

      {/* Animated Cover */}
      <CoverSection
        isOpen={open}
        onOpen={handleOpenInvitation}
      />

      {/* Button Musik */}
      {open && (
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={
            isPlaying ? "Matikan musik" : "Nyalakan musik"
          }
          aria-pressed={isPlaying}
          className="
           fixed
  bottom-20 right-4
  z-50
  flex
  h-11 w-11
  sm:bottom-24 sm:right-5
  sm:h-12 sm:w-12
  items-center justify-center
  rounded-full
  border 
  border-[#D4AF6E]
bg-[#B89B5E]
text-white
shadow-[0_6px_20px_rgba(184,155,94,0.35)]
  transition-all duration-300
  hover:scale-110
  active:scale-95
          "
        >
          {/* Ring ketika play */}
          {isPlaying && (
            <span
              className="
                absolute
                inset-[-3px]
                rounded-full
                border
                border-white/20
                animate-ping
              "
            />
          )}

          {/* Radio berputar saat play */}
          <Radio
            size={27}
            strokeWidth={1.7}
            className={`
              relative
              z-10
              transition-all
              duration-300
              ${
                isPlaying
                  ? "animate-spin opacity-100"
                  : "opacity-50"
              }
            `}
            style={{
              animationDuration: "3s",
            }}
          />

          {/* X saat pause */}
          {!isPlaying && (
            <span
              className="
                absolute
                -right-1
                -top-1
                z-20
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-full
                border
                border-red-950
                bg-white
                text-red-950
                shadow-md
              "
            >
              <X size={12} strokeWidth={2.8} />
            </span>
          )}
        </button>
      )}

      {/* Audio - Cukup Satu */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={Lagu} type="audio/mpeg" />
      </audio>
    </>
  );
}

export default HomePage;
