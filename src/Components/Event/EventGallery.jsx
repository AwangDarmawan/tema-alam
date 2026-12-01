
const EventGallery = ({ images }) => {
  if (!images) return null;

  return (
    <div className="relative mx-auto mt-5 w-full max-w-[560px]">

      {/* Side Left Photo */}
      <figure className="absolute left-0 top-[20%] z-10 w-[29%] -translate-y-0 overflow-hidden border-[3px] border-white shadow-lg sm:border-4">
        <div className="aspect-[3/4]">
          <img
            src={images.left}
            alt="Foto pasangan kiri"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      {/* Side Right Photo */}
      <figure className="absolute right-0 top-[20%] z-10 w-[29%] overflow-hidden border-[3px] border-white shadow-lg sm:border-4">
        <div className="aspect-[3/4]">
          <img
            src={images.right}
            alt="Foto pasangan kanan"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      {/* Main Photo */}
      <figure className="relative z-20 mx-auto w-[48%] overflow-hidden border-[4px] border-white shadow-xl sm:border-[5px]">
        <div className="aspect-[3/4]">
          <img
            src={images.main}
            alt="Foto utama kedua mempelai"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

    </div>
  );
};

export default EventGallery;
