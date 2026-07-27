"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Clock, Users } from "lucide-react";

// --- Number Counter ---
const Counter = ({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const incrementTime = duration / end;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const StatItem = ({
  icon: Icon,
  value,
  suffix,
  title,
  subline,
  delay,
}: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="relative flex flex-col items-start p-4 lg:p-6 group transition-all duration-500"
    >
      {/* --- CORNER DESIGN --- */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-slate-200 group-hover:border-[#299FB1] transition-all duration-500" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-slate-200 group-hover:border-[#EC691F] transition-all duration-500" />

      {/* Icon Area */}
      <div className="mb-6 text-slate-300 group-hover:text-[#299FB1] transition-colors duration-500">
        <Icon size={28} strokeWidth={1.5} />
      </div>

      {/* Number Area (Using your updated sizes) */}
      <div className="text-[#0F3D56] font-medium text-[24px] lg:text-[32px] leading-none mb-4 tracking-tighter">
        {typeof value === "number" ? (
          <Counter value={value} suffix={suffix} />
        ) : (
          value
        )}
      </div>

      {/* Title - Fixed height ensures horizontal alignment across columns */}
      <div className="min-h-[50px] flex items-center">
        <h4 className="text-[#299FB1] font-bold text-[15px] lg:text-[17px] uppercase leading-tight tracking-[0.1em]">
          {title}
        </h4>
      </div>

      {/* Subline */}
      <p className="text-slate-500 font-normal text-[14px] leading-[160%] mt-3 max-w-[200px]">
        {subline}
      </p>
    </motion.div>
  );
};

const StatsSection = () => {
  const stats = [
    {
      icon: Users,
      value: 3,
      suffix: "",
      title: "Specialist GI Surgeons",
      subline: "Board-certified surgical experts.",
      delay: 0.1,
    },
    {
      icon: Activity,
      value: 9,
      suffix: "+",
      title: "Conditions Treated",
      subline: "Comprehensive robotic gastro care.",
      delay: 0.2,
    },
    {
      icon: ShieldCheck,
      value: "HPB",
      suffix: "",
      title: "Fellowship Expertise",
      subline: "Elite level minimally invasive training.",
      delay: 0.3,
    },
    {
      icon: Clock,
      value: 24,
      suffix: "/7",
      title: "GI Emergency Support*",
      subline: "Immediate critical response unit.",
      delay: 0.4,
    },
  ];

  return (
    <section className="w-full bg-[#FAFAFA] py-14 lg:py-18 overflow-hidden">
      <div className="container mx-auto px-6 xl:max-w-[1320px]">
        {/* --- Grid Update: grid-cols-2 for Mobile, grid-cols-4 for Desktop --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 lg:gap-4">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </div>

        {/* --- BRAND CERTIFICATION FOOTER --- */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between border-t border-slate-200 pt-10 gap-4">
          <div className="flex flex-row justify-center md:justify-start gap-2 lg:gap-10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#299FB1] shadow-[0_0_8px_rgba(41,159,177,0.6)]" />
              <span className="text-[#0F3D56] text-[12px] font-bold uppercase tracking-widest">
                Robotic Certified
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#EC691F] shadow-[0_0_8px_rgba(236,105,31,0.6)]" />
              <span className="text-[#0F3D56] text-[12px] font-bold uppercase tracking-widest">
                Fellowship Trained
              </span>
            </div>
          </div>

          <p className="text-slate-400 text-[11px] font-medium uppercase tracking-[0.2em] text-center md:text-right">
            *Emergency Response Unit | Gachibowli Main Unit
          </p>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
