// Matrix Tissues logo (red ring with "M" + wordmark). Swap for <img src="/logo.png"> to use your own file.
export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-[0.35rem] ${className}`}>
   <img src="/logo.webp" alt="logo" width={350} height={280}/>
    </span>
  );
}
