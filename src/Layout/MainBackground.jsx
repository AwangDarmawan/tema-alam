
import backgroundVideo from "../../assets/Img/Vdsally.mp4";

const MainBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 h-dvh w-full overflow-hidden bg-black">

      {/* Main Background Video */}
      <video
        src={backgroundVideo}
        autoPlay
        muted
        defaultMuted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/20" />

    </div>
  );
};

export default MainBackground;
