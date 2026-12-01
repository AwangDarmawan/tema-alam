const weddingData = {
  backgroundImage: "/images/event-background.jpg",

  gallery: {
    main: "/src/assets/Img/sally1.jpeg",
    left: "/src/assets/Img/sally8.jpeg",
    right: "/src/assets/Img/sally9.jpeg",
  },

  // Format ISO 8601 dengan zona waktu WITA
  targetDate: "2026-12-27T10:00:00+08:00",

  events: [
    {
      id: "akad",
      title: "Akad",
      dateTime: "2026-12-27",
      dateLabel: "Minggu, 27 Desember 2026",
      time: "08.00 WIB",
      venue: "Acara di kediaman mempelai wanita.",
      address: "Kp. Blender rt/rw 02/01 desa padajaya cikalongkulon cianjur . ",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=GPIB+Alfa+Omega+Palopo",
    },
    {
      id: "resepsi",
      title: "Resepsi",
      dateTime: "2026-12-27",
      dateLabel: "Minggu, 27 Desember 2026",
      time: "08.30 WIB - Selesai",
      venue: "Acara di kediaman mempelai wanita.",
      address: "Kp. Blender rt/rw 02/01 desa padajaya cikalongkulon cianjur . ",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Soudara+Convention+Center+Palopo",
    },
  ],
};

export default weddingData;
