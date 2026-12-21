// Small caps label with a coral rule (line before or after the text).
export default function Eyebrow({ children, line = "before", light = false, className = "" }) {
  const rule = <span aria-hidden="true" className={`h-px w-[1.4rem] ${light ? "bg-white/80" : "bg-coral"}`} />;
  return (
    <p className={`flex items-center gap-[0.55rem] text-[0.7rem] font-bold uppercase tracking-[0.18em] ${light ? "text-white" : "text-ink"} ${className}`}>
      {line === "before" && rule}
      {children}
      {line === "after" && rule}
    </p>
  );
}
