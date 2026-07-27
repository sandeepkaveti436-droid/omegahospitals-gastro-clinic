"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronRight, ChevronLeft } from "lucide-react";

const doctors = [
  {
    id: "01",
    name: "Dr. Rajesh Vunnamatla",
    role: "Lead Consultant",
    specialties: "Surgical Gastro & Robotic Surgeon",
    rating: "4.9",
    exp: "24+ Yrs",
    patients: "8k+",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80",
  },
  {
    id: "02",
    name: "Dr. Kiran Yelkur",
    role: "Consultant",
    specialties: "Advanced Laparoscopic Surgeon",
    rating: "4.8",
    exp: "18+ Yrs",
    patients: "5k+",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80",
  },
  {
    id: "03",
    name: "Dr. Haritha Garantla",
    role: "Jr. Consultant",
    specialties: "Surgical Gastro & HPB Surgeon",
    rating: "4.8",
    exp: "12+ Yrs",
    patients: "3.5k+",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80",
  },
];

const SurgicalTeam = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextDoctor = () => {
    setCurrentIndex((prev) => (prev + 1) % doctors.length);
  };

  const prevDoctor = () => {
    setCurrentIndex((prev) => (prev - 1 + doctors.length) % doctors.length);
  };

  // Reusable Doctor Card UI
  const DoctorCard = ({
    doc,
    idx,
  }: {
    doc: (typeof doctors)[0];
    idx: number;
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: idx * 0.1 }}
      className="relative group aspect-[3/4] md:aspect-[3/4] lg:aspect-[3/4] rounded-[1.2rem] md:rounded-[1.2rem] overflow-hidden bg-[#0F3D56] w-full"
    >
      <img
        src={doc.image}
        alt={doc.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-[#000]/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 lg:p-10 flex flex-col justify-end h-full">
        <div className="mb-2 lg:mb-2">
          <h3 className="text-white font-[500] leading-tight text-[20px] md:text-[20px] lg:text-[24px]">
            {doc.name}
          </h3>
          <p className="text-white/70 text-[12px] md:text-[14px] lg:text-[16px] mt-1 line-clamp-1">
            {doc.specialties}
          </p>
        </div>
        <div className="flex items-center justify-between py-2 lg:py-4 border-y border-white/10 mb-4 lg:mb-6">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1">
              <Star size={12} className="fill-[#EC691F] text-[#EC691F]" />
              <span className="text-white font-bold text-[14px] lg:text-[16px]">
                {doc.rating}
              </span>
            </div>
            <span className="text-white/40 text-[10px] lg:text-[11px] uppercase font-bold mt-1">
              Rating
            </span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-[14px] lg:text-[16px]">
              {doc.exp}
            </span>
            <span className="text-white/40 text-[10px] lg:text-[11px] uppercase font-bold mt-1">
              Exp.
            </span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-[14px] lg:text-[16px]">
              {doc.patients}
            </span>
            <span className="text-white/40 text-[10px] lg:text-[11px] uppercase font-bold mt-1">
              Patients
            </span>
          </div>
        </div>
        <div className="flex flex-row gap-2 lg:gap-3">
          <button className="flex-1 h-[47px] bg-[#299FB1] text-white text-[12px] lg:text-[14px] font-medium rounded-xl flex items-center justify-center gap-1">
            View Profile <ChevronRight size={14} className="hidden sm:block" />
          </button>
          <button className="flex-1 h-[47px] bg-[#EC691F] text-white text-[12px] lg:text-[14px] font-medium rounded-xl flex items-center justify-center gap-1">
            Book Appointment{" "}
            <ChevronRight size={14} className="hidden sm:block" />
          </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section className="bg-white py-4 lg:py-6">
      <div className="container mx-auto px-4 md:px-4 xl:max-w-[1320px]">
        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 lg:mb-16 gap-8 text-center lg:text-left">
          <div className="max-w-xl">
            <span className="text-[#EC691F] font-bold text-[12px] uppercase tracking-[0.3em] mb-3 block">
              Meet Our Specialists
            </span>
            <h2 className="text-[#0F3D56] font-[500] leading-[120%] text-[24px]">
              The Core Surgical Team. <br className="hidden lg:block" />
              <span className="text-[#299FB1]">
                Coordinated care for every case.
              </span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-slate-500 font-[400] leading-[170%] text-[16px]">
              Every complex case is reviewed by our lead consultants to ensure
              the highest surgical precision.
            </p>
          </div>
        </div>

        {/* --- MOBILE SLIDER (lg:hidden) --- */}
        <div className="lg:hidden relative px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <DoctorCard doc={doctors[currentIndex]} idx={currentIndex} />
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <button
            onClick={prevDoctor}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F3D56] text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextDoctor}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F3D56] text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          >
            <ChevronRight size={24} />
          </button>

          {/* Progress Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {doctors.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "w-6 bg-[#299FB1]" : "w-2 bg-slate-200"}`}
              />
            ))}
          </div>
        </div>

        {/* --- DESKTOP GRID (hidden until lg) --- */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {doctors.map((doc, idx) => (
            <DoctorCard key={doc.id} doc={doc} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SurgicalTeam;
