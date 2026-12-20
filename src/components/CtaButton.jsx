import Icon from "@/components/Icon";

export default function CtaButton({ href, children, className = "" }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-[0.4rem] rounded-full bg-coral px-[1.05rem] py-[0.5rem] text-[0.62rem] font-semibold text-white shadow-[0_0.4rem_0.8rem_-0.3rem_rgb(245_106_102/0.7)] transition hover:bg-coral-dark ${className}`}
    >
      {children}
      <Icon name="arrowRight" className="h-[0.75rem] w-[0.75rem]" strokeWidth={2.2} />
    </a>
  );
}
