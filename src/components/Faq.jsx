"use client";

import { useEffect, useId, useRef, useState } from "react";

const DESIGN_WIDTH = 1672;
const MOBILE_ZOOM = 0.8;
const DEFAULT_OPEN = 0; // first question

const CARD_IMAGE = "/industries/3.webp";
const PRODUCT_IMAGE = "/images/cat-kitchen_.webp";

const EASE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function Svg({ children, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

function TissueIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3.5 13h17v7.5h-17z" />
      <path d="M8 13l-.6-4.8 4-1.7.9 6.5" />
      <path d="M12.3 13l.9-6.2 4.1.9-1.1 5.3" />
      <path d="M8.5 16.8h7" />
    </Svg>
  );
}

function LeafIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </Svg>
  );
}

function PackageIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m7.5 4.27 9 5.15" />
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </Svg>
  );
}

function TruckIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </Svg>
  );
}

function RecycleIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
      <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
      <path d="m14 16-3 3 3 3" />
      <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
      <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
      <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
    </Svg>
  );
}

function HeadsetIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
      <path d="M21 19v.5a2.5 2.5 0 0 1-2.5 2.5H14" />
    </Svg>
  );
}

const faqs = [
  {
    q: "What types of tissues do you offer?",
    a: "We offer a wide range of high-quality tissue products including facial tissues, kitchen towels, napkins, and specialty tissues, suitable for homes, offices, hotels, restaurants, and industrial use.",
    Icon: TissueIcon,
  },
  {
    q: "Are your tissues safe and hygienic?",
    a: "Placeholder answer: replace this with your own text about the safety and hygiene of your tissues.",
    Icon: LeafIcon,
  },
  {
    q: "Do you provide bulk supply for businesses?",
    a: "Placeholder answer: replace this with your own text about bulk supply for businesses.",
    Icon: PackageIcon,
  },
  {
    q: "What are the delivery timelines?",
    a: "Placeholder answer: replace this with your own text about delivery timelines.",
    Icon: TruckIcon,
  },
  {
    q: "Are your tissue products eco-friendly?",
    a: "Placeholder answer: replace this with your own text about eco-friendly products.",
    Icon: RecycleIcon,
  },
];

function Chevron({ open }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 block h-[13px] w-[13px] border-b-[2.5px] border-r-[2.5px] border-[#14231a] transition-all ${EASE} ${
        open
          ? "right-[24px] top-[32px] translate-y-0 rotate-[225deg] lg:right-[38px] lg:top-[28px]"
          : "right-[26px] top-1/2 -translate-y-[70%] rotate-45 lg:right-[36px]"
      }`}
    />
  );
}

export default function Faq() {
  const sectionRef = useRef(null);
  const baseId = useId();
  const [zoom, setZoom] = useState(MOBILE_ZOOM);
  const [openIndex, setOpenIndex] = useState(DEFAULT_OPEN);

  useEffect(() => {
    const section = sectionRef.current;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => setZoom(desktop.matches ? section.clientWidth / DESIGN_WIDTH : MOBILE_ZOOM);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const toggle = (i) => {
    setOpenIndex((cur) => (cur === i ? DEFAULT_OPEN : i));
  };

  return (
    <section ref={sectionRef} id="faq" className="relative overflow-hidden bg-[#f7f4ef]">
      <div
        style={{ zoom }}
        className="relative flex flex-col gap-[28px] px-[24px] py-[32px] lg:min-h-[941px] lg:w-[1672px] lg:flex-row lg:gap-0 lg:p-0"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="absolute left-[470px] top-[-330px] h-[1500px] w-[1500px] rounded-full bg-[radial-gradient(circle_at_40%_40%,#fbf9f5,#f8f5f0)]" />
          <div className="absolute left-0 top-[405px] h-[115px] w-[105px] rounded-r-full bg-[linear-gradient(160deg,#e3ecdc,#cfe0c7)]" />
          <div className="absolute left-[-260px] top-[640px] h-[500px] w-[600px] rounded-full bg-[linear-gradient(135deg,#dfead7,#c9dcc0)] opacity-80" />
          <div className="absolute left-[525px] top-[742px] h-[155px] w-[225px] rounded-[0_100%_0_100%] bg-[linear-gradient(135deg,#dbe8d3,#c5d9bb)]" />
          <div className="absolute left-[1500px] top-[-190px] h-[300px] w-[300px] rounded-full bg-[linear-gradient(135deg,#dfead7,#c9dcc0)] opacity-80" />
          <div className="absolute left-[1520px] top-[790px] h-[300px] w-[300px] rounded-full bg-[linear-gradient(135deg,#dfead7,#c9dcc0)] opacity-80" />
        </div>

        {PRODUCT_IMAGE && (
          <div className="pointer-events-none absolute bottom-[20px] left-0 hidden h-[350px] w-[500px] lg:block">
            <img src={PRODUCT_IMAGE} alt="" className="h-full w-full object-contain object-left-bottom" />
          </div>
        )}

        <div className="relative z-10 lg:w-[566px] lg:shrink-0 lg:pl-[96px] lg:pt-[72px]">
          <div className="lg:sticky lg:top-[40px]">
            <div className="flex items-center gap-[20px] lg:ml-[9px] lg:gap-[20px]">
              <p className="text-[23px] font-bold leading-[30px] tracking-[0.42em] text-[#14231a]">FAQ</p>
              <span aria-hidden="true" className="block h-[2px] w-[108px] bg-[#2e7a45]" />
            </div>

            <h2
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              className="mt-[16px] text-[56px] font-bold leading-[56px] tracking-[-0.01em] text-[#0b0b0b] lg:mt-[30px] lg:text-[60px] lg:leading-[76px]"
            >
              <span className="block">Frequently</span>
              <span className="block">Asked</span>
              <span className="block italic text-[#2e7a34]">Questions</span>
            </h2>

            <span
              aria-hidden="true"
              className="hidden h-[14px] w-[230px] rounded-[0_0_50%_50%/0_0_100%_100%] border-b-[3px] border-[#2e7a34] lg:mt-[6px] lg:ml-[129px] lg:block"
            />

            <p className="mt-[16px] text-[22px] leading-[29px] text-[#1b1f1b] lg:ml-[9px] lg:mt-[20px] lg:w-[420px]">
              <span className="block">Find quick answers to the most</span>
              <span className="block">common questions about</span>
              <span className="block">our tissues, products, and services.</span>
            </p>
          </div>
        </div>

        <div className="relative z-10 lg:w-[1044px] lg:shrink-0 lg:pb-[31px] lg:pt-[72px]">
          <div
            role="list"
            className="relative flex flex-col gap-[15px] rounded-[40px] p-[16px] lg:rounded-[56px] lg:px-[20px] lg:pb-[26px] lg:pt-[24px]"
          >
            {faqs.map((item, i) => {
              const isOpen = i === openIndex;
              const { Icon } = item;
              const buttonId = `${baseId}-q-${i}`;
              const panelId = `${baseId}-a-${i}`;

              return (
                <div
                  key={item.q}
                  role="listitem"
                  className={`relative overflow-hidden border-[1.5px] transition-[border-radius,margin,border-color] ${EASE} ${
                    isOpen
                      ? "mb-[3px] rounded-[30px] border-[#e0ebda] lg:rounded-[40px]"
                      : "rounded-[33px] border-[#cfd3cb] hover:border-[#a9bba3] lg:mx-[3px]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 bg-[#f8f6f1] transition-opacity ${EASE} ${isOpen ? "opacity-0" : "opacity-100"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 bg-[linear-gradient(90deg,#e4eedd,#dbe9d4)] transition-opacity ${EASE} ${isOpen ? "opacity-100" : "opacity-0"}`}
                  />

                  <span
                    aria-hidden="true"
                    className={`absolute grid place-items-center rounded-full text-[#1b4d36] transition-all ${EASE} ${
                      isOpen
                        ? "left-[20px] top-[24px] h-[56px] w-[56px] translate-y-0 bg-[#cfe0c8] lg:left-[24px] lg:top-[27px] lg:h-[80px] lg:w-[80px]"
                        : "left-[14px] top-1/2 h-[48px] w-[48px] -translate-y-1/2 bg-[#e1ebda] lg:left-[27px] lg:h-[64px] lg:w-[64px]"
                    }`}
                  >
                    <Icon
                      className={`transition-all ${EASE} ${
                        isOpen ? "h-[30px] w-[30px] lg:h-[44px] lg:w-[44px]" : "h-[26px] w-[26px] lg:h-[35px] lg:w-[35px]"
                      }`}
                    />
                  </span>

                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    style={{
                      outline: "none",
                      boxShadow: "none",
                      WebkitTapHighlightColor: "transparent",
                    }}
                    className={`relative z-20 block w-full cursor-pointer appearance-none rounded-[inherit] border-0 bg-transparent text-left font-bold tracking-[-0.005em] text-[#14231a] focus:outline-none focus-visible:outline-none transition-[padding,line-height] ${EASE} ${
                      isOpen
                        ? "pb-0 pl-[92px] pr-[80px] pt-[24px] text-[22px] leading-[30px] lg:pl-[134px] lg:pt-[28px] lg:text-[27px] lg:leading-[36px]"
                        : "py-[16px] pl-[84px] pr-[60px] text-[20px] leading-[28px] lg:py-[25px] lg:pl-[131px] lg:text-[27px] lg:leading-[28px]"
                    }`}
                  >
                    {item.q}
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`relative grid transition-[grid-template-rows,opacity,visibility] ${EASE} ${
                      isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={`text-pretty pb-[24px] pl-[92px] pr-[56px] pt-[14px] text-[19px] leading-[27px] text-[#2a3a2d] transition-transform ${EASE} lg:pb-[28px] lg:pl-[134px] lg:pr-[190px] lg:pt-[16px] lg:text-[22px] lg:leading-[29px] ${
                          isOpen ? "translate-y-0" : "-translate-y-[10px]"
                        }`}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>

                  <Chevron open={isOpen} />

                  {CARD_IMAGE && (
                    <div
                      className={`absolute bottom-0 right-0 hidden h-[131px] w-[239px] overflow-hidden rounded-tl-[130px] transition-[opacity,transform] ${EASE} lg:block ${
                        isOpen ? "translate-y-0 opacity-100" : "translate-y-[40px] opacity-0"
                      }`}
                    >
                      {/* <img src={CARD_IMAGE} alt="" className="h-full w-full object-cover" /> */}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative mt-[28px] flex flex-wrap items-center gap-[20px] rounded-[57px] bg-[#faf8f4]/90 p-[20px] shadow-[0_10px_34px_rgba(70,80,60,0.1)] lg:ml-[161px] lg:mt-[34px] lg:h-[114px] lg:w-[820px] lg:flex-nowrap lg:gap-0 lg:p-0 lg:pl-[44px]">
            <span
              aria-hidden="true"
              className="grid h-[78px] w-[78px] shrink-0 place-items-center rounded-full bg-[#176239] text-white"
            >
              <HeadsetIcon className="h-[40px] w-[40px]" />
            </span>

            <div className="lg:ml-[29px] lg:w-[349px]">
              <p className="text-[29px] font-bold leading-[36px] text-[#14231a]">Still have a question?</p>
              <p className="text-[21px] leading-[28px] text-[#2a3a2d]">Our team is here to help you.</p>
            </div>

            <span aria-hidden="true" className="hidden h-[48px] w-[2px] shrink-0 bg-[#c9ccc5] lg:block" />

            <a
              href="#contact"
              className="flex h-[54px] w-[220px] shrink-0 items-center justify-center gap-[12px] rounded-full bg-[#0e4d32] text-[22.5px] font-bold text-white outline-none transition-colors duration-200 hover:bg-[#0b3d28] focus-visible:ring-2 focus-visible:ring-[#1d5338] focus-visible:ring-offset-2 lg:ml-[56px]"
            >
              Contact Us
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[26px] w-[26px]">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}