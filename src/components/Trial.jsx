import React from "react";

const Trial = () => {
  return (
    <section className="relative py-20 bg-gradient-to-br from-[#f5f7ff] via-white to-[#f9f2ff] overflow-hidden">
      {/* Soft background blobs */}
      <span className="pointer-events-none absolute -top-10 -left-10 w-60 h-60 bg-[#3b5bff]/10 rounded-full blur-3xl" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 bg-[#a855ff]/15 rounded-full blur-3xl" />
      <span className="pointer-events-none absolute top-1/2 left-1/2 w-48 h-48 -translate-x-1/2 bg-[#22c1c3]/10 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center gap-8 text-center px-4">
        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#051234] leading-tight">
          Ready to boost sales with{" "}
          <span className="bg-gradient-to-r from-[#3b5bff] to-[#a855ff] bg-clip-text text-transparent">
            Upsell AI?
          </span>
        </h2>

        {/* Pills row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-2">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm md:text-base shadow-sm border border-[#dde5ff] text-[#3b5bff]">
            <i className="ri-sparkling-fill text-xl text-[#3b5bff]" />
            AI‑powered upsell suggestions
          </span>

          <span className="hidden md:inline text-2xl text-[#d2d7f2]">•</span>

          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm md:text-base shadow-sm border border-[#c9f0d7] text-[#0f9f5c]">
            <i className="ri-thumb-up-line text-xl text-[#16a34a]" />
            No credit card required
          </span>

          <span className="hidden md:inline text-2xl text-[#d2d7f2]">•</span>

          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm md:text-base shadow-sm border border-[#e5d9ff] text-[#7c3aed]">
            <i className="ri-flashlight-fill text-xl text-[#8b5cf6]" />
            24/7 friendly support
          </span>
        </div>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-sm md:text-base text-[#4b587c]">
          Start your free trial and see how intelligent upsells can lift your
          average order value, increase repeat purchases, and grow revenue
          automatically.
        </p>

        {/* CTA button */}
        <a
          href="#get-started"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#3b5bff] via-[#5865ff] to-[#a855ff] hover:brightness-110 text-white px-10 md:px-12 py-3.5 md:py-4 rounded-full text-base md:text-lg font-semibold  border border-[#dbe3ff] transition-all"
        >
          <i className="ri-rocket-2-fill text-xl md:text-2xl" />
          Start your free trial
        </a>

        {/* Small reassurance line */}
        <p className="text-xs md:text-sm text-[#8b96c6] mt-2">
          Takes minutes to install on Shopify. Cancel anytime.
        </p>
      </div>
    </section>
  );
};

export default Trial;
