"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  User,
  ChevronRight,
  Activity,
  Mail,
  Stethoscope,
  Calendar,
  Clock,
} from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[100dvh] lg:min-h-[95vh] flex items-center overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="robotic-knee-surgery-project.jpg"
          alt="Omega Hospitals"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient: Bottom-to-top on Mobile, Left-to-right on Desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F3D56]/60 via-[#0F3D56]/95 to-[#0F3D56] lg:bg-gradient-to-r lg:from-[#000] lg:via-[#000]/45 lg:to-transparent" />
      </div>

      <div className="container mx-auto px-6 md:px-10 xl:max-w-[1440px] relative z-10 py-12 lg:py-20">
        {/* Grid: 1 Column for Mobile/Tablet, 2 Columns for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-60 items-center lg:items-cover">
          {/* LEFT CONTENT: Centered on Mobile/Tablet, Left-aligned on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left text-white w-full max-w-[540px] mx-auto lg:ml-auto lg:mr-0"
          >
            {/* Badge & Location */}
            <div className="flex flex-col items-center lg:items-start gap-4 mb-8">
              <div className="inline-flex items-center gap-2 w-fit px-3 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                <Activity size={14} className="text-[#299FB1]" />
                <span className="font-[100] leading-[150%] uppercase tracking-widest text-[12px] lg:text-[14px]">
                  Robotic Surgical Gastro & Bariatric Surgery
                </span>
              </div>

              <div className="flex items-center gap-2 text-[#FAFAFA]">
                <div className="w-6 h-[2px] bg-[#EC691F]" />
                <span className="font-[500] leading-[150%] uppercase tracking-tight text-[12px] lg:text-[14px]">
                  Omega Hospitals, Gachibowli
                </span>
              </div>
            </div>

            {/* Hero Heading */}
            <h1 className="font-[500] leading-[110%] mb-6 text-[24px] md:text-[28px] lg:text-[34px] xl:text-[42px]">
              When something's wrong <br className="hidden md:block" /> with
              your gut,{" "}
              <span className="text-[#299FB1] block lg:inline">
                get an expert answer.
              </span>
            </h1>

            {/* Description */}
            <p className="font-[400] leading-[170%] text-slate-300 mb-10 text-[16px] md:text-[18px] lg:text-[18px] max-w-[420px] lg:max-w-[480px]">
              Advanced laparoscopic and robotic surgery for gallbladder, hernia,
              GI cancer, pancreatic and bariatric conditions, led by
              fellowship-trained HPB surgeons.
            </p>

            {/* Action Group: Side-by-Side Mobile Buttons */}
            <div className="flex flex-row items-center justify-center lg:justify-start gap-2 md:gap-6 mt-4 w-full">
              {/* 1. Book Consultation Button */}
              <button className="flex-1 lg:flex-none group flex items-center justify-center gap-2 px-3 md:px-8 rounded-xl font-[500] transition-all hover:scale-[1.02] active:scale-95 shadow-lg h-[46px] md:h-[56px] bg-[#299FB1] text-white text-[13px] md:text-[16px] whitespace-nowrap">
                <span>Book Consultation</span>
                <ChevronRight
                  size={16}
                  className="xs:block group-hover:translate-x-1 transition-transform"
                />
              </button>

              {/* 2. Call Action Button (Ghost Style) */}
              <a
                href="tel:04025552555"
                className="flex-1 lg:flex-none group flex items-center justify-center gap-2 md:gap-4 px-3 md:px-6 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition-all h-[46px] md:h-[56px] whitespace-nowrap"
              >
                {/* Icon inside the button */}
                <div className="shrink-0">
                  <Phone
                    size={16}
                    className="text-[#299FB1] group-hover:scale-110 transition-transform"
                  />
                </div>

                {/* Text inside the button */}
                <div className="flex flex-col items-start justify-center leading-none">
                  <span className="hidden xs:block font-[500] text-slate-400 uppercase tracking-widest text-[8px] md:text-[10px] mb-0.5">
                    Available 24/7
                  </span>
                  <span className="font-bold text-[13px] md:text-[20px] text-white tracking-tight">
                    040 2555 2555
                  </span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* RIGHT CONTENT: LEAD FORM (Centered on all screens) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center lg:justify-start"
          >
            <div className="bg-white rounded-[24px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] w-full max-w-[540px]">
              <div className="p-8 pb-4 bg-slate-50 border-b border-slate-100 text-center">
                <h3 className="font-[500] leading-[100%] text-[#EC691F] mb-1 text-[18px] md:text-[22px] lg:text-[24px]">
                  Quick Callback
                </h3>
                <p className="font-[400] leading-[160%] text-slate-500 text-[14px]">
                  We'll call you back within 15 minutes.
                </p>
              </div>

              <form className="p-8 pt-6 space-y-4">
                {/* Inputs match previous symmetrical design */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1 text-left">
                    <label className="font-[500] text-slate-400 uppercase tracking-wider text-[11px] ml-1">
                      Name
                    </label>
                    <div className="relative">
                      <User
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#299FB1]"
                        size={16}
                      />
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full h-[48px] bg-slate-50 border border-slate-100 rounded-lg pl-10 pr-4 focus:border-[#299FB1] outline-none text-[14px] text-slate-900"
                      />
                    </div>
                  </div>
                  <div className="space-y-1 text-left">
                    <label className="font-[500] text-slate-400 uppercase tracking-wider text-[11px] ml-1">
                      Contact
                    </label>
                    <div className="relative">
                      <Phone
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#299FB1]"
                        size={16}
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full h-[48px] bg-slate-50 border border-slate-100 rounded-lg pl-10 pr-4 focus:border-[#299FB1] outline-none text-[14px] text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="font-[500] text-slate-400 uppercase tracking-wider text-[11px] ml-1">
                    Email ID
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#299FB1]"
                      size={16}
                    />
                    <input
                      type="email"
                      placeholder="example@mail.com"
                      className="w-full h-[48px] bg-slate-50 border border-slate-100 rounded-lg pl-10 pr-4 focus:border-[#299FB1] outline-none text-[14px] text-slate-900"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="font-[500] text-slate-400 uppercase tracking-wider text-[11px] ml-1">
                    Services
                  </label>
                  <div className="relative">
                    <Stethoscope
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#299FB1]"
                      size={16}
                    />
                    <select className="w-full h-[48px] bg-slate-50 border border-slate-100 rounded-lg pl-10 pr-4 focus:border-[#299FB1] outline-none text-[14px] text-slate-900 appearance-none">
                      <option>Select Service</option>
                      <option>Robotic Gastro Surgery</option>
                      <option>Bariatric Surgery</option>
                      <option>GI Cancer Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1 text-left">
                    <label className="font-[500] text-slate-400 uppercase tracking-wider text-[11px] ml-1">
                      Date
                    </label>
                    <div className="relative">
                      <Calendar
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#299FB1]"
                        size={16}
                      />
                      <input
                        type="date"
                        className="w-full h-[48px] bg-slate-50 border border-slate-100 rounded-lg pl-10 pr-2 focus:border-[#299FB1] outline-none text-[13px] text-slate-900"
                      />
                    </div>
                  </div>
                  <div className="space-y-1 text-left">
                    <label className="font-[500] text-slate-400 uppercase tracking-wider text-[11px] ml-1">
                      Time
                    </label>
                    <div className="relative">
                      <Clock
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#299FB1]"
                        size={16}
                      />
                      <input
                        type="time"
                        className="w-full h-[48px] bg-slate-50 border border-slate-100 rounded-lg pl-10 pr-2 focus:border-[#299FB1] outline-none text-[13px] text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-[46px] bg-[#EC691F] text-white rounded-xl font-[600] text-[16px] hover:bg-[#299FB1] shadow-xl transition-all active:scale-95 mt-2"
                >
                  Request Callback
                </button>

                <div className="flex items-center justify-center gap-2 pt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <p className="font-[400] text-slate-400 uppercase tracking-tighter text-[11px]">
                    Specialists are currently online
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
