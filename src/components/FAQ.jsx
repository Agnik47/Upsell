import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi"; // npm i react-icons (optional)

const faqs = [
  {
    question: "What is a post‑purchase upsell offer?",
    answer:
      "A post‑purchase upsell offer is an additional product or bundle shown right after checkout, letting customers add it to the same order with one click and no extra payment steps.",
  },
  {
    question: "Do customers need to re‑enter payment details for upsells?",
    answer:
      "No. Upsell AI securely uses the existing checkout authorization, so customers can accept an upsell in one click and the charge is added automatically to their original order.",
  },
  {
    question: "How many upsell funnels can I create?",
    answer:
      "You can build multiple funnels targeting different products, collections, or cart conditions, and Upsell AI will trigger the right funnel based on what each customer buys.",
  },
  {
    question: "Can I customize the upsell offers and design?",
    answer:
      "Yes. You can control the products, discounts, copy, and images in each upsell, and match the look and feel of your Shopify theme for a seamless experience.",
  },
  {
    question: "Will Upsell AI slow down my store?",
    answer:
      "Upsell AI is optimized to load after the main checkout flow and uses lightweight scripts, so it keeps your store fast while still showing high‑converting post‑purchase offers.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); // first one open by default

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-center text-3xl md:text-4xl font-semibold text-[#051234] mb-8">
          FAQ
        </h2>

        {/* Accordion container */}
        <div className="divide-y divide-[#eceff7] border border-[#eceff7] rounded-2xl overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.08)] bg-white">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="group">
                {/* Question row */}
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-6 md:px-8 py-4 md:py-5 text-left bg-white hover:bg-[#f8f9ff] transition-colors"
                >
                  <span className="flex items-start gap-3">
                    <span className="mt-1 h-4 w-4 rounded-full border border-[#18a77b] flex items-center justify-center text-[10px] text-[#18a77b]">
                      ▸
                    </span>
                    <span className="text-sm md:text-base font-medium text-[#111827]">
                      {item.question}
                    </span>
                  </span>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="ml-4 text-xl text-[#9aa3c4]"
                  >
                    <FiChevronDown />
                  </motion.span>
                </button>

                {/* Answer section with smooth height + fade */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-12 md:px-16 pb-5 text-sm md:text-base text-[#4b587c] leading-relaxed bg-white">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
