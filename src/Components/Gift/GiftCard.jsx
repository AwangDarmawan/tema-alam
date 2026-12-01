
import { Landmark, Copy, Check } from "lucide-react";

export default function GiftCard({
  account,
  status,
  onCopy,
}) {
  const RoleIcon = account.icon;
  const isCopied = status === "success";
  const hasError = status === "error";

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/30 bg-white/15 p-5 shadow-lg shadow-black/10 backdrop-blur-md transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:bg-white/20 motion-reduce:transform-none motion-reduce:transition-none sm:p-6 md:p-7">

      {/* Decorative Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full border border-white/15"
      />

      {/* Account Role */}
      <div className="relative flex min-w-0 items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 sm:h-12 sm:w-12">
          <RoleIcon
            size={21}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0">
          <p className="font-roboto text-[10px] uppercase tracking-[0.2em] text-white sm:text-xs">
            Wedding Gift
          </p>

          <h3 className="mt-1 font-reem text-sm font-semibold tracking-wide sm:text-base">
            {account.role}
          </h3>
        </div>

      </div>

      {/* Divider */}
      <div
        aria-hidden="true"
        className="my-5 h-px w-full bg-white/25"
      />

      {/* Bank Information */}
      <div className="relative flex items-center gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15">
          <Landmark
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0">
          <p className="font-roboto text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            Nama Bank
            </p>

          <p className="mt-1 font-roboto text-sm font-semibold tracking-wide sm:text-base">
            {account.bank}
          </p>
        </div>

      </div>

      {/* Account Number */}
      <div className="relative mt-5 rounded-xl border border-white/20 bg-black/10 p-3 sm:p-4">

        <p className="font-roboto text-[10px] tracking-wide text-white sm:text-xs">
          Nomor Rekening
        </p>

        <p className="mt-2 break-all font-roboto text-base font-semibold tabular-nums tracking-wider sm:text-xl">
          {account.accountNumber}
        </p>

      </div>

      {/* Account Holder */}
      <div className="relative mt-4">
        <p className="font-roboto text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            Atas Nama
            </p>

        <p className="my-1 break-words font-roboto text-sm font-medium tracking-wide sm:text-base">
          {account.name}
        </p>
      </div>

      {/* Copy Button */}
      <button
        type="button"
        onClick={() => onCopy(account)}
        className="relative mt-auto flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/40 bg-white px-4 py-3 mt-6 font-roboto text-xs font-semibold text-neutral-800 transition-colors duration-200 hover:bg-white/85 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent motion-reduce:transition-none sm:text-sm"
        aria-label={`Salin nomor rekening ${account.role}`}
      >
        {isCopied ? (
          <>
            <Check
              size={17}
              aria-hidden="true"
            />
            Berhasil Disalin
          </>
        ) : (
          <>
            <Copy
              size={17}
              aria-hidden="true"
            />
            Salin Nomor Rekening
          </>
        )}
      </button>

      {/* Copy Feedback */}
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="relative mt-2 min-h-4 text-center font-roboto text-[10px] text-white/80 sm:text-xs"
      >
        {hasError
          ? "Gagal menyalin. Silakan salin secara manual."
          : isCopied
            ? "Nomor rekening berhasil disalin."
            : ""}
      </p>

    </article>
  );
}
