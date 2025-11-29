import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { assets } from "../assets/assets";

const TABS = [
  {
    id: "what",
    label: "What is Upsell AI?",
    heading: "What is Upsell AI?",
    body: "Upsell AI is a post‑purchase upsell app that shows personalized offers after checkout so you can increase average order value without redesigning your store.",
    image: assets.SS1,
  },
  {
    id: "why",
    label: "Why use Upsell AI?",
    heading: "Why use Upsell AI?",
    body: "It turns every order into an opportunity to recommend relevant add‑ons, boosting revenue from the same traffic with minimal setup and no extra ads.",
    image: assets.SS2,
  },
  {
    id: "how",
    label: "How it works?",
    heading: "How does Upsell AI work?",
    body: "Install the app, define simple funnels, and Upsell AI automatically shows, tracks, and optimizes upsell offers on the thank‑you and post‑purchase pages.",
    image: assets.SS3,
  },
];

const Need = () => {
  const [activeId, setActiveId] = useState("what");
  const activeTab = TABS.find((t) => t.id === activeId);

  return (
    <section className="w-full bg-gradient-to-b from-[#f5f7ff] via-white to-white py-20">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#051234]">
            Why you need <span className="text-[#3b5bff]">Upsell AI?</span>
          </h2>
        </div>

        {/* Tabs row (centered, minimal) */}
        <div className="flex justify-center mb-10">
          <div className="flex gap-10 border-b border-[#e2e6f5] w-full max-w-3xl">
            {TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className="relative pb-3 text-sm md:text-base mx-auto text-center flex-1"
                >
                  <span
                    className={`font-medium transition-colors ${
                      isActive ? "text-[#051234]" : "text-[#9aa3c4]"
                    }`}
                  >
                    {tab.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="need-tabs-underline"
                      className="absolute left-1/2 -bottom-[1px] h-[3px] w-16 rounded-full bg-[#18a77b]"
                      style={{ translateX: "-50%" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: mockup card with soft glow */}
          <div className="flex justify-center">
            {/* NOTE: removed changing `key` from the outer card so it doesn't remount the whole card
                when switching tabs. Instead only the image will animate. Also added a fixed height
                (and padding) for the image container to avoid layout shifts while images load.
            */}
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-xl rounded-[32px] bg-white border border-[#e3e7ff] shadow-[0_24px_70px_rgba(15,23,42,0.12)] overflow-hidden"
            >
              {/* Browser top bar */}
              <div className="flex items-center gap-1 px-4 py-3 border-b border-[#edf0ff] bg-[#f7f8ff]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#fb7185]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                <span className="ml-3 text-[11px] text-[#8b96c6]">
                  Upsell AI demo · {activeTab.heading}
                </span>
              </div>

              {/* Screenshot with fade/slide */}
              {/* fixed height + center to prevent layout shift */}
              <div className="relative bg-[#f4f6ff] h-[420px] flex items-center justify-center p-6">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeTab.id}
                    src={activeTab.image}
                    alt={activeTab.heading}
                    className="max-w-full max-h-full object-contain"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Right: text with subtle motion */}
          <div className="flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id + "-text"}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4 min-h-[180px]"
              >
                <h3 className="text-2xl md:text-3xl font-semibold text-[#051234]">
                  {activeTab.heading}
                </h3>
                <p className="text-sm md:text-base text-[#4b587c] leading-relaxed max-w-md">
                  {activeTab.body}
                </p>

                <ul className="space-y-2 text-sm text-[#5a6794]">
                  {activeId === "what" && (
                    <>
                      <li>• Built for post‑purchase and thank‑you experiences.</li>
                      <li>• Fits seamlessly into your existing Shopify storefront.</li>
                    </>
                  )}
                  {activeId === "why" && (
                    <>
                      <li>• Capture extra revenue from every order without more ads.</li>
                      <li>• Show only relevant offers based on what customers buy.</li>
                    </>
                  )}
                  {activeId === "how" && (
                    <>
                      <li>• Set triggers, pick products, and launch funnels in minutes.</li>
                      <li>• Track conversions and refine offers as performance grows.</li>
                    </>
                  )}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Need;
