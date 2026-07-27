"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Plus } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Hepato-Pancreato-Biliary (HPB) Surgery",
    desc: "Complex liver, pancreas, and bile duct procedures handled by fellowship-trained HPB surgeons.",
  },
  {
    id: "02",
    title: "GI Cancer Surgery",
    desc: "Specialised surgical treatment for liver, stomach, pancreatic and colorectal cancers.",
  },
  {
    id: "03",
    title: "Acute & Chronic Pancreatitis",
    desc: "Medical and surgical management of pancreatitis, from first flare-up to recurring disease.",
  },
  {
    id: "04",
    title: "Gallbladder Stones & Complications",
    desc: "Laparoscopic gallbladder removal and management of stone-related complications.",
  },
  {
    id: "05",
    title: "Obstructive Jaundice",
    desc: "Treatment for CBD stones and pancreatic head tumours causing bile duct blockage.",
  },
  {
    id: "06",
    title: "All Types of Hernia",
    desc: "Inguinal, umbilical and incisional hernia repair, including complex and recurrent cases.",
  },
  {
    id: "07",
    title: "GERD & Hiatus Hernia",
    desc: "Long-term relief for chronic acid reflux and hiatus hernia through surgical correction.",
  },
  {
    id: "08",
    title: "Bariatric Surgery",
    desc: "Weight-loss and metabolic surgery for patients living with severe or complicated obesity.",
  },
  {
    id: "09",
    title: "GI Emergencies",
    desc: "Appendicitis, intestinal obstruction and abdominal trauma, evaluated and treated urgently.",
  },
];

const ScopeOfServices = () => {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  return (
    <section className="bg-[#FFFFF] w-full py-8 lg:py-10">
      <div className="container mx-auto px-6 xl:max-w-[1320px]">
        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8 border-b border-slate-200 pb-12">
          <div className="max-w-2xl">
            <span className="text-[#EC691F] font-bold text-[14px] uppercase tracking-[0.3em] mb-4 block">
              Precision Oncology & Gastro
            </span>
            <h2
              className="text-[#0F3D56] font-[500] leading-[100%] 
              text-[18px] md:text-[24px] lg:text-[32px]"
            >
              Scope of <span className="text-[#299FB1]">Services</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-slate-500 font-[400] leading-[170%] text-[16px]">
              Surgical answers for the conditions that are{" "}
              <br className="hidden lg:block" />
              <span className="text-[#0F3D56] font-medium">
                hardest to sit with.
              </span>
            </p>
          </div>
        </div>

        {/* --- GRID SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-slate-200">
          {services.map((service) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredIndex(service.id)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative p-8 lg:p-12 border-r border-b border-slate-200 bg-white overflow-hidden transition-all duration-500 cursor-pointer min-h-[400px] flex flex-col"
            >
              {/* Background Color Fill on Hover */}
              <motion.div
                initial={false}
                animate={{
                  height: hoveredIndex === service.id ? "100%" : "0%",
                }}
                className="absolute top-0 left-0 w-full bg-[#299FB1] z-0 transition-all duration-500 ease-in-out"
              />

              <div className="relative z-10 flex flex-col h-full">
                {/* ID & Status Indicator */}
                <div className="flex justify-between items-start mb-10">
                  <span
                    className={`text-[12px] font-bold tracking-widest transition-colors duration-300 
                    ${hoveredIndex === service.id ? "text-white/70" : "text-slate-300"}`}
                  >
                    ID // {service.id}
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-500 
                    ${hoveredIndex === service.id ? "bg-[#EC691F] shadow-[0_0_12px_#EC691F]" : "bg-slate-200"}`}
                  />
                </div>

                {/* Title: 32px Desktop scale with Min-Height for alignment */}
                <div className="min-h-[80px] lg:min-h-[100px] flex items-start">
                  <h3
                    className={`font-[500] leading-[110%] transition-colors duration-500 
                    text-[18px] md:text-[24px] lg:text-[32px]
                    ${hoveredIndex === service.id ? "text-white" : "text-[#0F3D56]"}`}
                  >
                    {service.title}
                  </h3>
                </div>

                {/* Description: 16px font with 170% height */}
                <p
                  className={`font-[400] leading-[170%] text-[16px] transition-colors duration-500 mb-10 flex-grow
                  ${hoveredIndex === service.id ? "text-slate-100" : "text-slate-500"}`}
                >
                  {service.desc}
                </p>

                {/* Fixed Height CTA Button: 47px */}
                <div className="h-[47px] flex items-center">
                  <AnimatePresence mode="wait">
                    {hoveredIndex === service.id ? (
                      <motion.button
                        key="consult"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="h-[47px] px-6 bg-[#FAFAFA] rounded-lg font-medium text-[14px] text-[#299FB1] flex items-center justify-center gap-2 shadow-lg"
                      >
                        Consult Specialist <ChevronRight size={16} />
                      </motion.button>
                    ) : (
                      <motion.div
                        key="plus"
                        initial={{ opacity: 100 }}
                        animate={{ opacity: 1 }}
                        className="text-[#299FB1]"
                      >
                        <Plus size={28} strokeWidth={1.5} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- EMERGENCY FOOTER --- */}
        <div className="mt-16 flex justify-center w-full px-4">
          <div
            className="
    flex flex-col lg:flex-row items-center 
    w-full lg:w-fit lg:max-w-none max-w-[450px]
    gap-5 lg:gap-6 
    p-6 lg:px-8 lg:py-4 
    bg-white border border-slate-100 md:rounded-full lg:rounded-full 
    shadow-[0_10px_30px_rgba(15,61,86,0.08)]
  "
          >
            {/* Avatar Stack */}
            <div className="flex -space-x-3 lg:-space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 lg:w-8 lg:h-8 rounded-full border-2 border-white bg-[#F8FAFC] overflow-hidden shadow-sm"
                >
                  <img
                    src={`https://i.pravatar.cc/100?u=omega${i}`}
                    alt="Specialist"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Vertical Divider - Hidden on Mobile */}
            <div className="hidden lg:block w-px h-6 bg-slate-200" />

            {/* Text Content */}
            <div className="text-center lg:text-left">
              <p className="text-[15px] lg:text-[14px] text-slate-600 font-medium leading-tight">
                <span className="text-[#0F3D56] font-bold block lg:inline mb-1 lg:mb-0">
                  GI Emergency?
                </span>{" "}
                Our surgical team is active 24/7.
              </p>
            </div>

            {/* Phone Action - Button on mobile, Link on desktop */}
            <a
              href="tel:04025552555"
              className="
        flex items-center justify-center gap-2
        w-full lg:w-auto
        py-3 lg:py-0 px-6 lg:px-0
        bg-[#299FB1]/10 lg:bg-transparent 
        text-[#299FB1] font-bold text-[15px] lg:text-[14px] 
        rounded-xl lg:rounded-none
        hover:text-[#0F3D56] hover:underline transition-all
      "
            >
              {/* Phone Icon only shows on mobile button */}
              <svg
                className="w-4 h-4 lg:hidden"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              040 2555 2555
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScopeOfServices;
