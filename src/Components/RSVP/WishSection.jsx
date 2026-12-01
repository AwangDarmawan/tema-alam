
import { useEffect, useState } from "react";
import { Send } from "lucide-react";

import {
  getData,
  CreatePesan,
} from "../../Services/weddingServices";

import WishCard from "./WishCard";

export default function Wishes() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [attendance, setAttendance] = useState("");
  const [wishes, setWishes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  // ====================================
  // GET DATA DARI SUPABASE
  // ====================================

  useEffect(() => {
    const fetchWishes = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getData();

        console.log("DATA SUPABASE:", data);
        console.log("DATA PERTAMA:", data?.[0]);

        // Pastikan data berbentuk array
        setWishes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Gagal mengambil ucapan:", error);
        setError("Gagal memuat ucapan.");
      } finally {
        setLoading(false);
      }
    };

    fetchWishes();
  }, []);

  // ====================================
  // CREATE PESAN KE SUPABASE
  // ====================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage || sending) {
  return;
}

if (!attendance) {
  setError("KONFIRMASI KEHADIRAN DULU");
  return;
}

    try {
      setSending(true);
      setError("");

      const payload = {
        nama: trimmedName,
        pesan: trimmedMessage,
          kehadiran: attendance,
      };

      const result = await CreatePesan(payload);

      console.log("PESAN BERHASIL DISIMPAN:", result);

      if (result && result.length > 0) {
        // Masukkan pesan terbaru di urutan pertama
        setWishes((prev) => [...result, ...prev]);

        // Kembali ke halaman pertama
        setCurrentPage(1);

        // Kosongkan form
        setName("");
        setMessage("");
        setAttendance("Ya");
      }
    } catch (error) {
      console.error("Gagal mengirim ucapan:", error);
      setError("Ucapan gagal dikirim. Silakan coba lagi.");
    } finally {
      setSending(false);
    }
  };

  // ====================================
  // PAGINATION
  // ====================================

  const itemsPerPage = 3;

  const totalPages = Math.ceil(
    wishes.length / itemsPerPage
  );

  const paginatedWishes = wishes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  console.log("JUMLAH WISHES:", wishes.length);
  console.log("PAGINATED WISHES:", paginatedWishes);

  // ====================================
  // RENDER
  // ====================================

  return (
    <section
      id="wishes"
      className="
        relative isolate
        w-full overflow-hidden
        px-5 py-10
        xs:px-4 xs:py-8
        xe:px-5
        sm:px-8 sm:py-12
        md:py-14
        lg:py-16
      "
    >
      {/* Background Blur Overlay */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          z-0
          bg-black/10
          backdrop-blur-md
        "
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-2xl">

        {/* Heading */}
        <h2
          className="
            mb-6 text-center
            font-leborn
            text-5xl font-normal
            leading-none text-white
            xs:text-4xl
            xe:text-5xl
            sm:mb-9 sm:text-6xl
            lg:text-7xl
          "
        >
          Wishes
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="
            flex w-full flex-col
            gap-2
            sm:gap-3
          "
        >

          {/* Input Name */}
          <input
            type="text"
            name="name"
            placeholder="Nama"
            aria-label="Nama"
            autoComplete="name"
            maxLength={60}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
              h-11 w-full
              rounded-md
              border border-white/30
              bg-white
              px-4
              font-roboto
              text-xs
              text-gray-800
              placeholder:text-gray-400
              outline-none
              transition
              focus:ring-2 focus:ring-white/50
              xs:h-10 xs:text-[11px]
              xe:h-11 xe:text-xs
              sm:h-12 sm:px-4 sm:text-sm
              md:h-13
            "
          />

          {/* Textarea */}
          <textarea
            name="message"
            placeholder="Pesan anda sangat berarti"
            aria-label="Pesan untuk kedua mempelai"
            maxLength={500}
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="
              min-h-24 w-full
              resize-y
              rounded-md
              border border-white/30
              bg-white
              px-4 py-3
              font-roboto
              text-xs
              leading-relaxed
              text-gray-800
              placeholder:text-gray-400
              outline-none
              transition
              focus:ring-2 focus:ring-white/50
              xs:min-h-20 xs:text-[11px]
              xe:min-h-24 xe:text-xs
              sm:min-h-28 sm:text-sm
              md:min-h-32
            "
          />


{/* Pilihan Kehadiran */}
<div className="mt-2 w-full">

  <p
    className="
      mb-3
      font-roboto
      text-xs
      font-semibold
      tracking-wide
      text-white
      sm:text-sm
    "
  >
    Konfirmasi Kehadiran
  </p>

  <div
    className="
      flex flex-wrap
      items-center
      justify-center
      gap-3
      sm:gap-5
    "
  >
    {/* YA */}
    <label
      className="
        flex cursor-pointer
        items-center gap-2
        rounded-full
        border border-white-400/40
        bg-green-400/10
        px-4 py-2.5
        transition-all duration-200
        hover:bg-green-400/20
        has-[:checked]:border-white-400
        has-[:checked]:bg-green-400/25
        sm:px-5 sm:py-3
      "
    >
      <input
        type="radio"
        name="attendance"
        value="Ya"
        checked={attendance === "Ya"}
        onChange={(e) => setAttendance(e.target.value)}
        className="
          h-3.5 w-3.5
          accent-green-400
          required
        "
      />

      <span className="
        font-roboto
        text-xs font-semibold
        text-white
        sm:text-sm
      ">
        Ya
      </span>
    </label>

    {/* MUNGKIN */}
    <label
      className="
        flex cursor-pointer
        items-center gap-2
        rounded-full
        border border-white-400/40
        bg-yellow-400/10
        px-4 py-2.5
        transition-all duration-200
        hover:bg-yellow-400/20
        has-[:checked]:border-white-400
        has-[:checked]:bg-yellow-400/25
        sm:px-5 sm:py-3
        required
      "
    >
      <input
        type="radio"
        name="attendance"
        value="Mungkin"
        checked={attendance === "Mungkin"}
        onChange={(e) => setAttendance(e.target.value)}
        className="
          h-3.5 w-3.5
          accent-yellow-400
          required
        "
      />

      <span className="
        font-roboto
        text-xs font-semibold
        text-white
        sm:text-sm
      ">
        Mungkin
      </span>
    </label>

    {/* TIDAK */}
    <label
      className="
        flex cursor-pointer
        items-center gap-2
        rounded-full
        border border-white-400/40
        bg-red-400/10
        px-4 py-2.5
        transition-all duration-200
        hover:bg-red-400/20
        has-[:checked]:border-white-400
        has-[:checked]:bg-red-400/25
        sm:px-5 sm:py-3
      "
    >
      <input
        type="radio"
        name="attendance"
        value="Tidak"
        checked={attendance === "Tidak"}
        onChange={(e) => setAttendance(e.target.value)}
        className="
          h-3.5 w-3.5
          accent-red-400
        "
      />

      <span className="
        font-roboto
        text-xs font-semibold
        text-white
        sm:text-sm
      ">
        Tidak
      </span>
    </label>

  </div>
</div>


          {/* Submit Button */}
          <div className="mt-1 flex justify-center">
            <button
              type="submit"
              disabled={sending}
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-lg
                 border
                from-[#765323] via-[#B58B45] to-[#D9B96E]
                bg-gradient-to-r
                px-7 py-2.5
                font-roboto
                text-xs
                font-semibold
                tracking-wide
                text-white
                shadow-md shadow-black/10
                transition-all
                duration-300
                ease-out
                hover:scale-105
                hover:bg-neutral-600
                hover:shadow-lg
                active:scale-95
                disabled:cursor-not-allowed
                disabled:opacity-50
                xs:px-6 xs:py-2
                xs:text-[11px]
                sm:px-8 sm:py-3
                sm:text-sm
                md:px-9 md:py-3.5
              "
            >
              {sending ? "Sending..." : "Send"}

              <Send
                size={15}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <p
            className="
              mt-3
              text-center
              font-roboto
              text-xs
              text-red-200
            "
          >
            {error}
          </p>
        )}

        {/* Wishes List */}

{/* Wishes List */}
<div
  className="
    mt-9
    flex flex-col
    gap-4
    sm:mt-12 sm:gap-5
    md:mt-14
  "
  aria-label="Daftar ucapan"
  aria-live="polite"
>
  {loading ? (
    <p className="text-center font-roboto text-xs text-white">
      Memuat ucapan...
    </p>
  ) : paginatedWishes.length > 0 ? (
    paginatedWishes.map((wish) => (
      <WishCard
        key={wish.id}
        wish={wish}
      />
    ))
  ) : (
    <p className="text-center font-roboto text-xs text-white">
      Belum ada ucapan.
    </p>
  )}
</div>



        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div
            className="
              mt-6
              flex
              items-center
              justify-center
              gap-4
            "
          >
            {/* Previous */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((prev) => prev - 1)
              }
              className="
                rounded-md
                bg-white/20
                px-4 py-2
                font-roboto
                text-xs
                text-white
                transition
                hover:bg-white/30
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              Previous
            </button>

            {/* Page Number */}
            <span
              className="
                font-roboto
                text-xs
                text-white
              "
            >
              {currentPage} / {totalPages}
            </span>

            {/* Next */}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((prev) => prev + 1)
              }
              className="
                rounded-md
                bg-white/20
                px-4 py-2
                font-roboto
                text-xs
                text-white
                transition
                hover:bg-white/30
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              Next
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
