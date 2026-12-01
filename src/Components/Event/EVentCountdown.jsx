
import { useEffect, useState } from "react";

// Menghitung sisa waktu menuju acara
const getTimeLeft = (targetDate) => {
  const difference = new Date(targetDate).getTime() - Date.now();

  if (!Number.isFinite(difference) || difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(difference / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
};

const EventCountdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(
    () => getTimeLeft(targetDate)
  );

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(getTimeLeft(targetDate));
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const items = [
    { value: timeLeft.days, label: "Hari" },
    { value: timeLeft.hours, label: "Jam" },
    { value: timeLeft.minutes, label: "Menit" },
    { value: timeLeft.seconds, label: "Detik" },
  ];

  return (
    <div
      className="relative z-30 mx-auto mt-5 flex w-full max-w-[320px] items-center justify-center gap-5 text-white xs:gap-4 xe:gap-5 sm:mt-7 sm:gap-9"
      role="timer"
      aria-label="Hitung mundur menuju acara dalam waktu WIB"
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex min-w-[48px] flex-col items-center"
        >
          <span
            className="font-serif text-2xl leading-none tabular-nums xs:text-2xl xe:text-3xl sm:text-4xl"
          >
            {String(item.value).padStart(2, "0")}
          </span>

          <span className="mt-1 font-roboto text-[9px] tracking-wide xs:text-[10px] sm:text-xs">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default EventCountdown;
