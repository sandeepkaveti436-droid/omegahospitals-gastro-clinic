"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const advantages = [
  {
    id: "01",
    title: "Less trauma to the body",
    desc: "Smaller incisions typically mean less post-operative pain and blood loss than open surgery.",
    image: "Less trauma to the body.jpg",
  },
  {
    id: "02",
    title: "Shorter hospital stays",
    desc: "Many minimally invasive procedures allow patients to recover and return home sooner.",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80",
  },
  {
    id: "03",
    title: "Greater surgical precision",
    desc: "Magnified 3D visualisation supports more accurate dissection in delicate areas.",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80",
  },
  {
    id: "04",
    title: "Faster return to daily life",
    desc: "Reduced scarring and quicker mobilisation support an earlier return to normal activity.",
    image:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80",
  },
];

const PrecisionAdvantage = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Manual switch handler
  const handleItemClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="relative bg-white py-16 lg:py-32 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#299FB1_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="container mx-auto px-6 xl:max-w-[1320px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-start">
          {/* --- LEFT SIDE: HEADER & IMAGE --- */}
          <div className="lg:col-span-5 flex flex-col h-full lg:sticky lg:top-24">
            <div className="text-center lg:text-left">
              <span className="text-[#EC691F] font-bold text-[12px] uppercase tracking-[0.4em] mb-4 block">
                Engineering Recovery
              </span>

              <h2 className="text-[#0F3D56] font-[500] leading-[110%] mb-8 lg:mb-16 text-[24px]">
                Smaller incisions. Steadier hands. <br />
                <span className="text-[#299FB1]">
                  Faster days back on your feet.
                </span>
              </h2>

              <p className="hidden lg:block text-slate-500 font-[400] leading-[170%] text-[16px] mb-12 max-w-md">
                Robotic and advanced laparoscopic techniques let our surgeons
                operate through small incisions with magnified, high-definition
                visualisation.
              </p>
            </div>

            {/* --- IMAGE FRAME (Top on Mobile, Bottom on Desktop) --- */}
            <div className="relative order-first lg:order-last mb-10 lg:mb-0">
              <div className="relative w-full aspect-[16/10] lg:aspect-[5/3] rounded-2xl overflow-hidden border border-slate-100 shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeIndex}
                    src={advantages[activeIndex].image}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* HUD Scan Line */}
                <motion.div
                  animate={{ top: ["-10%", "110%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[1.5px] bg-[#299FB1]/30 shadow-[0_0_15px_#299FB1] z-10 pointer-events-none"
                />

                <div className="absolute bottom-4 left-4 px-3 py-1 bg-[#0F3D56]/80 backdrop-blur-md rounded-md border border-white/10 z-20">
                  <span className="text-white text-[10px] font-bold tracking-widest uppercase">
                    Visual Proof // 0{activeIndex + 1}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: INTERACTIVE LIST --- */}
          <div className="lg:col-span-7 relative">
            {/* Surgical Trace Line (Desktop Only) */}
            <div className="absolute left-[20px] top-4 bottom-4 w-[1px] bg-slate-100 hidden lg:block">
              <motion.div
                animate={{
                  height: `${((activeIndex + 1) / advantages.length) * 100}%`,
                }}
                className="w-full bg-[#299FB1] transition-all duration-700"
              />
            </div>

            <div className="space-y-6 lg:space-y-12">
              {advantages.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(index)}
                    className={`group relative pl-0 lg:pl-16 cursor-pointer transition-all duration-500 rounded-xl lg:rounded-none p-4 lg:p-0 
                    ${isActive ? "bg-slate-50 lg:bg-transparent opacity-100" : "opacity-50 hover:opacity-80"}`}
                  >
                    {/* Surgical Node Dot (Desktop Only) */}
                    <div
                      className={`absolute left-[14px] top-0 w-3 h-3 rounded-full transition-all duration-500 z-10 hidden lg:block
                      ${isActive ? "bg-[#EC691F] scale-150 shadow-[0_0_12px_#EC691F]" : "bg-white border-2 border-slate-200"}`}
                    />

                    <div className="flex flex-col gap-2">
                      <span
                        className={`text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] mb-1 transition-colors duration-500
                        ${isActive ? "text-[#EC691F]" : "text-[#299FB1]"}`}
                      >
                        Precision Metric // {item.id}
                      </span>

                      <h4
                        className={`text-[#0F3D56] font-bold text-[16px] lg:text-[18px] transition-transform duration-500 
                        ${isActive && "lg:translate-x-2"}`}
                      >
                        {item.title}
                      </h4>

                      <p className="text-slate-500 font-[400] leading-[170%] text-[14px] lg:text-[16px] max-w-lg">
                        {item.desc}
                      </p>
                    </div>

                    {/* Interaction Bar */}
                    {isActive && (
                      <motion.div
                        layoutId="activeBar"
                        className="mt-4 h-[2px] w-12 bg-[#299FB1] rounded-full"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Helper Text */}
            <p className="lg:hidden text-center text-slate-400 text-[11px] mt-8 uppercase tracking-widest font-bold">
              Tap a metric to view detail
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrecisionAdvantage;
