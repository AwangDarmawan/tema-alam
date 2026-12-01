import sally1 from "../assets/Img/sally1.webp";
import sally8 from "../assets/Img/sally8.webp";
import sally9 from "../assets/Img/sally9.webp";

const weddingData = {
  backgroundImage: "/images/event-background.jpg",

  gallery: {
    main: sally1,
    left: sally8,
    right: sally9,
  },

  // Format ISO 8601
  targetDate: "2026-12-27T10:00:00+07:00",

  events: [
    {
      id: "akad",
      title: "Akad",
      dateTime: "2026-12-27",
      dateLabel: "Minggu, 27 Desember 2026",
      time: "08.00 WIB",
      venue: "Acara di kediaman mempelai wanita.",
      address:
        "Kp. Blender RT/RW 02/01, Desa Padajaya, Cikalongkulon, Cianjur.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Kp+Blender+Padajaya+Cikalongkulon+Cianjur",
    },
    {
      id: "resepsi",
      title: "Resepsi",
      dateTime: "2026-12-27",
      dateLabel: "Minggu, 27 Desember 2026",
      time: "08.30 WIB - Selesai",
      venue: "Acara di kediaman mempelai wanita.",
      address:
        "Kp. Blender RT/RW 02/01, Desa Padajaya, Cikalongkulon, Cianjur.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Kp+Blender+Padajaya+Cikalongkulon+Cianjur",
    },
  ],
};

export default weddingData;
