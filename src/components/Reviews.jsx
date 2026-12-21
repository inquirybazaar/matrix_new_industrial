"use client";

import { useEffect, useRef, useState } from "react";

const DESIGN_WIDTH = 1586; // desktop artboard width in px (all sizes below are in these px)
const MOBILE_ZOOM = 0.8;

const tabs = [
  { label: "Hospitality", width: "lg:w-[148px]" },
  { label: "Healthcare", width: "lg:w-[146px]" },
  { label: "Corporate", width: "lg:w-[154px]" },
  { label: "Manufacturing", width: "lg:w-[188px]" },
];

/*
  3 testimonials per industry.
  - Hospitality is your original content.
  - The other industries use PLACEHOLDER text and photos: replace them with real ones.
*/
const testimonials = {
  Hospitality: [
    {
      quote:
        "Consistent quality, superior softness and excellent absorbency. Papyrus tissues have significantly enhanced the guest experience at our hotels.”",
      name: "Amit Khanna",
      title: "General Manager",
      org: "The Regent Hotel, Delhi",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk5bMJ0AWhh4fDVEqJbrBAtN9S-Ebc9_JrPT12WUEOMA&s=10",
    },
    {
      quote: "Reliable supply, great product range and excellent service. Perfect for our corporate offices.",
      name: "Priya Mehta",
      title: "Admin Head",
      org: "KBD Tech Solutions",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn3OpO4L4IpTWPE_PFouWtRsKuvluYHtByZcnqEOHwgg&s=10",
    },
    {
      quote: "A complete tissue solution for our restaurants. Great quality, value for money and always on time.",
      name: "Chef Arjun Rao",
      title: "F&B Head",
      org: "Urban Plate Restaurants",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMOmyknALYohUCSbLPkfaBrcP0ORwtP0Dszs2nRq9qjg&s=10",
    },
  ],
  Healthcare: [
    {
      quote:
        "Hygiene is non-negotiable for us. The tissues are soft, dependable and always delivered on schedule across our wards.”",
      name: "Dr. Neha Sharma",
      title: "Medical Director",
      org: "CarePoint Hospital",
      photo: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      quote: "Consistent quality and quick support. Our clinics never run short of supplies.",
      name: "Rohit Verma",
      title: "Procurement Head",
      org: "WellSpring Clinics",
      photo: "https://randomuser.me/api/portraits/men/52.jpg",
    },
    {
      quote: "Gentle on skin, highly absorbent and great value for our diagnostic centres.",
      name: "Anita Joshi",
      title: "Operations Lead",
      org: "LifeScan Diagnostics",
      photo: "https://randomuser.me/api/portraits/women/26.jpg",
    },
  ],
  Corporate: [
    {
      quote:
        "Our offices run smoothly because supplies just arrive on time. The washroom range has raised the standard across all our floors.”",
      name: "Karan Malhotra",
      title: "Facilities Head",
      org: "Nexa Business Park",
      photo: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      quote: "Reliable supply, great product range and excellent service for our offices.",
      name: "Sneha Kapoor",
      title: "Admin Manager",
      org: "Brightline Consulting",
      photo: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      quote: "One vendor for every washroom need. Quality is steady and billing is simple.",
      name: "Vikram Singh",
      title: "Purchase Manager",
      org: "Orion Towers",
      photo: "https://randomuser.me/api/portraits/men/22.jpg",
    },
  ],
  Manufacturing: [
    {
      quote:
        "Strong, absorbent wipes and rolls that hold up on the shop floor. Bulk deliveries have been consistent for over two years.”",
      name: "Suresh Patel",
      title: "Plant Manager",
      org: "Patel Auto Components",
      photo: "https://randomuser.me/api/portraits/men/64.jpg",
    },
    {
      quote: "Dependable bulk supply and sturdy products. Exactly what our plant needs.",
      name: "Meera Iyer",
      title: "Stores Head",
      org: "Southern Textiles",
      photo: "https://randomuser.me/api/portraits/women/33.jpg",
    },
    {
      quote: "Great value at volume and always on time. Our production never waits on supplies.",
      name: "Deepak Rathi",
      title: "Operations Head",
      org: "Rathi Steel Works",
      photo: "https://randomuser.me/api/portraits/men/85.jpg",
    },
  ],
};

// Vertical position of each number circle inside the 01/02/03 pill
const PILL_TOPS = [-1, 87, 167];

function QuoteMark({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 80" fill="currentColor" className={className}>
      <path d="M2 56C2 26 20 6 46 0v10C32 14 24 24 24 36ZM56 56C56 26 74 6 100 0v10C86 14 78 24 78 36Z" />
      <circle cx="24" cy="58" r="22" />
      <circle cx="78" cy="58" r="22" />
    </svg>
  );
}

/* 5 stars. Set the star size/gap/color with classes. */
function Stars({ className = "", star = "h-[26px] w-[26px]" }) {
  return (
    <div className={`flex ${className}`} aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={star}>
          <path d="M12 1.8l3.1 6.6 7.2.9-5.3 4.9 1.4 7.1L12 17.7l-6.4 3.6 1.4-7.1L1.7 9.3l7.2-.9z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const sectionRef = useRef(null);
  const [zoom, setZoom] = useState(MOBILE_ZOOM);
  const [activeTab, setActiveTab] = useState(tabs[0].label);
  const [activeIndex, setActiveIndex] = useState(0);

  // One value scales the whole section: 0.8 on mobile, fit-to-width on desktop.
  useEffect(() => {
    const section = sectionRef.current;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => setZoom(desktop.matches ? section.clientWidth / DESIGN_WIDTH : MOBILE_ZOOM);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const items = testimonials[activeTab];
  const total = items.length;
  const main = items[activeIndex];
  // The two cards below show the other two testimonials, in order
  const [pink, outlined] = [1, 2].map((offset) => items[(activeIndex + offset) % total]);

  const selectTab = (label) => {
    setActiveTab(label);
    setActiveIndex(0);
  };
  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  return (
    <section ref={sectionRef} id="testimonials" className="relative overflow-hidden bg-[#faf8f3]">
      <div
        style={{ zoom }}
        className="relative flex flex-col gap-[16px] pb-[28px] lg:block lg:h-[800px] lg:w-[1586px] lg:p-0"
      >
        <div className="relative bg-[linear-gradient(180deg,#6f9b84_0%,#4f8366_100%)] px-[28px] py-[28px] text-white rounded-b-[60px] lg:absolute lg:left-0 lg:top-0 lg:h-[800px] lg:w-[400px] lg:rounded-b-none lg:rounded-br-[210px] lg:py-0 lg:pl-[53px] lg:pr-0 lg:pt-[64px]">
          <div className="flex items-center gap-[23px]">
            <p className="text-[19px] font-bold uppercase leading-[25px] tracking-[0.28em]">
              <span className="block">What our</span>
              <span className="block">Partners say</span>
            </p>
            <span aria-hidden="true" className="mt-[9px] block h-[2px] w-[76px] bg-[#f0907f]" />
          </div>

          {/* <h2 className="-ml-[5px] mt-[32px] text-[76px] font-bold leading-[84px] tracking-[-0.02em] text-[#fffdf5]">
            <span className="block">Trust,</span>
            <span className="block">in every</span>
            <span className="block font-medium italic">sheet.</span>
          </h2> */}

          <QuoteMark className="-ml-[3px] mt-[28px] h-[88px] w-[111px] text-[#b3c9b7]/90" />

          <span aria-hidden="true" className="-ml-[3px] mt-[28px] block h-px w-[299px] bg-white/40" />

          <div className="mt-[24px] flex h-[56px] items-center">
            <span className="text-[56px] font-bold leading-[56px]">4.9</span>
            <span className="ml-[3px] mt-[12px] text-[34px] font-semibold leading-[34px]">/5</span>
            <Stars className="ml-[18px] text-[#f4958a]" star="h-[24px] w-[24px]" />
          </div>

          <p className="mt-[8px] text-[24px] leading-[29px] text-white/90">
            <span className="block">Loved by businesses</span>
            <span className="block">across India</span>
          </p>
        </div>

        {/* ───────── Top bar: label + industry tabs ───────── */}
        <div className="relative z-10 mx-[24px] flex flex-wrap items-center gap-x-[14px] gap-y-[16px] lg:absolute lg:left-[443px] lg:top-[28px] lg:mx-0 lg:h-[37px] lg:w-[1103px] lg:flex-nowrap lg:gap-0">
          <p className="whitespace-nowrap text-[14px] font-bold uppercase tracking-[0.28em] text-[#1d3a2c]">
            Trusted across industries
          </p>
          <span aria-hidden="true" className="ml-[17px] hidden h-px w-[75px] bg-[#1d3a2c] lg:block" />

          <div role="tablist" aria-label="Industries" className="flex flex-wrap gap-[14px] lg:ml-auto lg:flex-nowrap">
            {tabs.map((t) => {
              const isActive = t.label === activeTab;
              return (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(t.label)}
                  className={`flex h-[35px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#1d5338] px-[22px] text-[15px] font-medium uppercase tracking-[0.06em] transition-colors duration-200 lg:px-0 ${t.width} ${
                    isActive ? "bg-[#1d5338] text-white" : "bg-transparent text-[#1d3a2c] hover:bg-[#1d5338]/10"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ───────── Timeline (desktop only) ───────── */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1586 800"
          className="pointer-events-none absolute left-0 top-0 hidden h-[800px] w-[1586px] lg:block"
          fill="none"
        >
          <path
            d="M522 400 V414 Q522 425 511 425 H473 Q462 425 462 436 V743 Q462 764 483 764 H1280"
            stroke="#2b5a41"
            strokeWidth="1.3"
          />
          <circle cx="1280" cy="764" r="9" fill="#f4958a" />
        </svg>

        {/* 01 / 02 / 03 selector */}
        <div
          role="group"
          aria-label="Choose testimonial"
          className="absolute left-[433px] top-[460px] z-10 hidden h-[235px] w-[58px] rounded-full border border-[#2b5a41] bg-[#faf8f3] text-[22px] font-medium lg:block"
        >
          {PILL_TOPS.map((top, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(i)}
                style={{ top }}
                className={`absolute -left-px grid h-[58px] w-[58px] cursor-pointer place-items-center rounded-full transition-colors duration-200 ${
                  isActive ? "bg-[#1d5338] text-white" : "text-[#1d5338] hover:bg-[#1d5338]/10"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            );
          })}
        </div>

        {/* ───────── Main testimonial (pale green) ───────── */}
        {/* pink blob behind the photo */}
        <div
          aria-hidden="true"
          className="absolute left-[444px] top-[295px] hidden h-[105px] w-[200px] rounded-bl-[150px_105px] bg-[#f8b0a6] lg:block"
        />

        <div className="relative mx-[24px] flex flex-col overflow-hidden rounded-[30px] bg-[linear-gradient(100deg,#dfe9db_0%,#e6ede2_100%)] lg:absolute lg:left-[475px] lg:top-[84px] lg:mx-0 lg:block lg:h-[310px] lg:w-[1070px] lg:rounded-none lg:rounded-br-[30px] lg:rounded-tr-[125px]">
          {/* IMAGE SLOT 1: photo of the featured person */}
          <div className="h-[200px] w-full overflow-hidden bg-[#c9d6c4] lg:absolute lg:left-0 lg:top-0 lg:h-[310px] lg:w-[335px] lg:rounded-tr-[210px_200px]">
            <img
              key={main.photo}
              src={main.photo}
              alt={main.name}
              onError={(e) => (e.currentTarget.style.display = "none")}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-[24px] lg:p-0 lg:pl-[343px] lg:pr-[70px] lg:pt-[26px]">
            <QuoteMark className="relative -mb-[6px] h-[40px] w-[49px] text-[#3f7552]" />
            <p className="text-[25px] leading-[33px] text-[#1f2a24] mt-2">{main.quote}</p>
            <Stars className="mt-[14px] gap-[4px] text-[#f5a623]" star="h-[24px] w-[24px]" />
            <div className="mt-[18px] ml-px border-l-2 border-[#ee7b6b] pl-[20px]">
              <p className="text-[24px] font-bold leading-[24px] text-[#1f4d37]">{main.name}</p>
              <p className="mt-[6px] text-[18px] leading-[20px] text-[#2d3b34]">
                {main.title}, {main.org}
              </p>
            </div>
          </div>
        </div>

        {/* ───────── Pink testimonial ───────── */}
        <div className="relative mx-[24px] overflow-hidden rounded-[30px] bg-[linear-gradient(160deg,#fcc3bb_0%,#fbb6ae_100%)] p-[24px] lg:absolute lg:left-[528px] lg:top-[420px] lg:mx-0 lg:h-[328px] lg:w-[434px] lg:rounded-none lg:rounded-br-[90px] lg:rounded-tl-[90px] lg:p-0 lg:pl-[57px] lg:pr-[40px] lg:pt-[22px]">
          <QuoteMark className="h-[37px] w-[48px] text-white" />
          <p className="mt-[7px] text-[25px] leading-[28px] text-[#2a2a2a]">{pink.quote}</p>
          <Stars className="mt-[12px] gap-[4.5px] text-[#f5a623]" star="h-[22px] w-[22px]" />

          <div className="mt-[16px] flex items-center">
            {/* IMAGE SLOT 2 */}
            <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full border-[1.5px] border-[#2a3a33] bg-[#e8c9c3]">
              <img
                key={pink.photo}
                src={pink.photo}
                alt={pink.name}
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="h-full w-full object-cover"
              />
            </div>
            <span aria-hidden="true" className="ml-[20px] block h-[62px] w-[1.5px] shrink-0 bg-[#2a3a33]" />
            <div className="ml-[20px]">
              <p className="text-[23px] font-bold leading-[24px] text-[#1d2b24]">{pink.name}</p>
              <p className="mt-[4px] text-[17px] leading-[22px] text-[#2d3b34]">
                <span className="block">{pink.title},</span>
                <span className="block">{pink.org}</span>
              </p>
            </div>
          </div>
        </div>

        {/* ───────── Outlined testimonial ───────── */}
        <div className="relative mx-[24px] overflow-hidden rounded-[30px] border-[1.5px] border-[#1f4d37] p-[24px] lg:absolute lg:left-[1027px] lg:top-[412px] lg:mx-0 lg:h-[316px] lg:w-[518px] lg:rounded-none lg:rounded-br-[100px] lg:rounded-tr-[150px] lg:p-0 lg:pl-[44px] lg:pr-[40px] lg:pt-[20px]">
          <QuoteMark className="h-[32px] w-[44px] text-[#1f4d37]" />
          <p className="mt-[12px] text-[25px] leading-[28px] text-[#1f2a24]">{outlined.quote}</p>
          <Stars className="mt-[12px] gap-[4.5px] text-[#f5a623]" star="h-[22px] w-[22px]" />

          <div className="mt-[16px] flex items-center">
            {/* IMAGE SLOT 3 */}
            <div className="h-[92px] w-[92px] shrink-0 overflow-hidden rounded-full bg-[#d9d9d4]">
              <img
                key={outlined.photo}
                src={outlined.photo}
                alt={outlined.name}
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="h-full w-full object-cover"
              />
            </div>
            <span aria-hidden="true" className="ml-[20px] block h-[64px] w-[1.5px] shrink-0 bg-[#2a3a33]" />
            <div className="ml-[20px]">
              <p className="text-[23px] font-bold leading-[24px] text-[#1d2b24]">{outlined.name}</p>
              <p className="mt-[4px] text-[17px] leading-[22px] text-[#2d3b34]">
                <span className="block">{outlined.title},</span>
                <span className="block">{outlined.org}</span>
              </p>
            </div>
          </div>
        </div>

        {/* ───────── Prev / next ───────── */}
        <div className="relative z-10 mx-[24px] flex gap-[20px] lg:absolute lg:left-[1413px] lg:top-[736px] lg:mx-0">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={prev}
            className="grid h-[56px] w-[56px] cursor-pointer place-items-center rounded-full border-[1.5px] border-[#1f4d37] text-[#1f4d37] transition-colors duration-200 hover:bg-[#1f4d37]/10"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[26px] w-[26px]">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={next}
            className="grid h-[56px] w-[56px] cursor-pointer place-items-center rounded-full bg-[#1d5338] text-white transition-colors duration-200 hover:bg-[#164229]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[26px] w-[26px]">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}