import React, { useState } from "react";
import { assets } from "../assets/assets";

// Data for the three steps/cards
const features = [
  {
    id: 0,
    label: "AI-Powered Upsells",
    title: "Post‑purchase upsell funnels",
    description: "Display offers at different stages after checkout.",
    image: assets.SS1,
  },
  {
    id: 1,
    label: "Easy Integration",
    title: "Customizable funnel offers",
    description: "Design funnels, edit copy, upload images, and add blocks.",
    image: assets.SS2,
  },
  {
    id: 2,
    label: "Proven Revenue Growth",
    title: "Upsell tracking",
    description: "Monitor revenue, conversion rate, and total views.",
    image: assets.SS3,
  },
];

const Showcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = features[activeIndex];

  return (
    <section className="w-full bg-gradient-to-br from-[#f5f7ff] via-white to-[#f9f2ff] py-20">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 flex flex-col lg:flex-row items-stretch gap-10">
        {/* Left side: section text + vertical cards */}
        <div className="w-full lg:w-1/3 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dde5ff] bg-white/70 px-3 py-1 text-xs font-medium text-[#3b5bff] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#6f4cff]" />
            Upsell AI in action
          </span>

          <div>
            <h2 className="text-2xl lg:text-3xl font-semibold text-[#051234] leading-snug">
              Visualize your{" "}
              <span className="text-[#6f4cff]">upsell funnels</span>
            </h2>
            <p className="mt-2 text-sm text-[#4b587c] max-w-md">
              Preview how Upsell AI surfaces offers after checkout and tracks
              performance in a clean, intuitive dashboard.
            </p>
          </div>

          <div className="space-y-3">
            {features.map((feature, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left rounded-2xl border px-4 py-3 transition-all duration-300 flex flex-col gap-1 bg-white/80 backdrop-blur-sm shadow-sm
                    ${
                      isActive
                        ? "border-[#3b5bff] shadow-[0_18px_45px_rgba(59,91,255,0.18)]"
                        : "border-[#e1e6f9] hover:border-[#c4cffc] hover:shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
                    }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8c9ad6]">
                    {feature.label}
                  </span>
                  <span className="text-sm font-semibold text-[#051234]">
                    {feature.title}
                  </span>
                  <span className="text-xs text-[#5a6794]">
                    {feature.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right side: screenshot mock card */}
        <div className="w-full lg:w-2/3 flex items-center">
          <div className="relative w-full rounded-[32px] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] border border-[#e3e7ff] overflow-hidden">
            {/* Top bar similar to hero video card */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#edf0ff] bg-gradient-to-r from-white via-[#f7f8ff] to-white">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-[#f1f3ff] flex items-center justify-center">
                  {/* small logo-like square */}
                  <div className="h-4 w-4 rounded-lg bg-gradient-to-br from-[#3b5bff] to-[#a855ff]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[#051234]">
                    Upsell Funnel Builder
                  </span>
                  <span className="text-[11px] text-[#7f8bb7]">
                    {activeFeature.title}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#e7f6ff] text-[11px] font-semibold text-[#0f9cf5] px-3 py-1">
                  +45% Revenue
                </span>
              </div>
            </div>

            {/* Image area */}
            <div className="relative bg-[#f4f6ff]">
              <img
                key={activeFeature.id}
                src={activeFeature.image}
                alt={activeFeature.title}
                className="w-full h-full object-cover lg:object-contain transition-all duration-500 ease-out"
              />

             
            </div>

            {/* Bottom bar */}
            <div className="flex items-center justify-between px-5 py-3 bg-white">
              <span className="text-[11px] text-[#8b96c6]">
                Click a feature on the left to preview its funnel.
              </span>
              <div className="flex gap-1.5">
                {features.map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "w-5 bg-[#3b5bff]"
                        : "w-2 bg-[#d4dbff]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
