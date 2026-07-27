"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What's the difference between laparoscopic and robotic surgery?",
    answer:
      "Both use small incisions instead of a large open cut. Laparoscopic surgery is guided directly by the surgeon's hands on long instruments; robotic surgery adds a magnified 3D view and wristed instruments controlled by the surgeon at a console, which can help with precision in delicate areas.",
  },
  {
    question:
      "How long is the hospital stay after gallbladder or hernia surgery?",
    answer:
      "Recovery time varies by procedure and the individual patient's condition. Your surgeon will give you a specific estimate for your case during your consultation.",
  },
  {
    question: "Do I need a referral to book a consultation?",
    answer:
      "No referral is required. You can call or book directly, and bring any prior scans, reports or prescriptions to your first visit.",
  },
  {
    question: "Is bariatric surgery only for extreme obesity?",
    answer:
      "Bariatric and metabolic surgery is generally considered for patients with severe obesity or obesity-related conditions that haven't responded to other treatment.",
  },
  {
    question: "What should I bring to a GI emergency visit?",
    answer:
      "Bring any ID, insurance details, current medications, and prior medical records if available — but don't delay coming in to gather these if symptoms are severe.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative bg-white py-16 lg:py-20 overflow-hidden">
      {/* --- PREMIUM GRID BACKGROUND (Faded Edges) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div
          className="w-full h-full opacity-[0.4]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #e2e8f0 1px, transparent 1px),
              linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(circle at center, black 20%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="container mx-auto px-4 xl:max-w-[900px] relative z-10">
        {/* --- HEADER --- */}
        <div className="text-center mb-20">
          <span className="text-[#EC691F] font-bold text-[12px] uppercase tracking-[0.4em] mb-4 block">
            Information Console
          </span>
          <h2 className="text-[#000] font-[700] leading-[120%] text-[24px] mb-4">
            FAQ Common Questions
          </h2>
          <p className="text-slate-400 font-[400] leading-[170%] text-[16px]">
            Technical details for your first clinical visit.
          </p>
        </div>

        {/* --- MINIMALIST ACCORDION --- */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={index}
                className={`transition-all duration-500 border-b border-slate-100 ${
                  isActive
                    ? "bg-slate-50/50 rounded-2xl px-4 lg:px-8"
                    : "bg-transparent px-4 lg:px-8"
                }`}
              >
                <button
                  onClick={() => setActiveIndex(isActive ? null : index)}
                  className="w-full flex items-center justify-between py-6 text-left outline-none"
                >
                  <span
                    className={`font-medium transition-colors duration-300 pr-8
                    text-[16px] md:text-[18px]
                    ${isActive ? "text-[#299FB1]" : "text-[#000]/60"}
                  `}
                  >
                    {faq.question}
                  </span>

                  <div
                    className={`shrink-0 transition-transform duration-800 ${isActive ? "rotate-180" : ""}`}
                  >
                    {isActive ? (
                      <Minus size={20} className="text-[#299FB1]" />
                    ) : (
                      <Plus size={20} className="text-slate-600" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.04, 0.62, 0.23, 0.98],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8">
                        <p className="text-slate-500 font-[400] leading-[170%] text-[16px]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* --- PREMIUM FOOTER BUTTON (47px Height) --- */}
        <div className="mt-20 flex justify-center">
          <a
            href="tel:04025552555"
            className="h-[47px] px-10 bg-[#299FB1] hover:bg-[#EC691F] text-white rounded-full font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl shadow-[#0F3D56]/10"
          >
            <HelpCircle size={16} />
            Speak to a Specialist
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
