// Matrix Tissues logo (red ring with "M" + wordmark). Swap for <img src="/logo.png"> to use your own file.
export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-[0.35rem] ${className}`}>
      <svg viewBox="0 0 40 40" className="h-[2.1rem] w-[2.1rem]" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#fff" stroke="#e8262b" strokeWidth="3" />
        <path d="M9 28V13.5c0-1.4 1.6-2 2.6-1L20 21l8.4-8.5c1-1 2.6-.4 2.6 1V28" fill="none" stroke="#e8262b" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.5 28V19M25.5 28V19" stroke="#e8262b" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1.65rem] font-semibold tracking-tight text-ink">
          matri<span className="text-[#e8262b]">x</span>
        </span>
        <span className="mt-[0.15rem] text-[0.42rem] font-bold uppercase tracking-[0.42em] text-ink">Tissues</span>
      </span>
    </span>
  );
}
