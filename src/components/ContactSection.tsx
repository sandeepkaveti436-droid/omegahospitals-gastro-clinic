"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import {
  MapPin,
  Phone,
  Activity,
  ArrowRight,
  ShieldCheck,
  Calendar,
  User,
  MessageSquare,
  Clock,
  AlertCircle,
} from "lucide-react";

// --- ANIMATION VARIANTS ---
const marqueeVariants: Variants = {
  animate: {
    x: [0, -1200],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop" as const,
        duration: 40,
        ease: "linear",
      },
    },
  },
};

const ContactSection = () => {
  return (
    <section className="relative bg-[#FAFAFA] py-24 lg:py-44 overflow-hidden">
      {/* --- LOOPING BACKGROUND TEXT --- */}
      <div className="absolute top-20 left-0 w-full whitespace-nowrap pointer-events-none select-none z-0 opacity-[0.04]">
        <motion.div
          variants={marqueeVariants}
          animate="animate"
          className="flex"
        >
          <h1 className="text-[180px] font-black leading-none text-[#0F3D56] pr-20 uppercase">
            GACHIBOWLI • OMEGA • GACHIBOWLI • OMEGA • GACHIBOWLI • OMEGA •
          </h1>
          <h1 className="text-[180px] font-black leading-none text-[#0F3D56] pr-20 uppercase">
            GACHIBOWLI • OMEGA • GACHIBOWLI • OMEGA • GACHIBOWLI • OMEGA •
          </h1>
        </motion.div>
      </div>

      {/* --- ANIMATED SURGICAL SIGNAL LINE --- */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M -100 200 Q 150 250 400 150 T 800 300 T 1400 200"
          fill="none"
          stroke="#299FB1"
          strokeWidth="1.5"
          strokeDasharray="10, 20"
          animate={{
            strokeDashoffset: [0, -100],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            strokeDashoffset: { repeat: Infinity, duration: 4, ease: "linear" },
            opacity: { repeat: Infinity, duration: 3, ease: "easeInOut" },
          }}
        />
      </svg>

      <div className="container mx-auto px-6 xl:max-w-[1320px] relative z-10">
        {/* items-stretch ensures Left and Right columns are the same height */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          {/* --- LEFT SIDE: THE CLINICAL INFO --- */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col h-full"
          >
            <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#299FB1]/10 rounded-md border border-[#299FB1]/20 mb-8 w-fit">
              <Activity size={14} className="text-[#299FB1]" />
              <span className="text-[#299FB1] font-bold text-[10px] uppercase tracking-[0.3em]">
                Unit Operational // Gachibowli
              </span>
            </div>

            <h2 className="text-[#0F3D56] font-[500] leading-[120%] text-[24px] md:text-[32px] lg:text-[42px] mb-6">
              Visit Us in Gachibowli. <br />
              <span className="text-[#299FB1] italic">
                Book a consultation.
              </span>
            </h2>

            <p className="text-slate-500 font-[400] leading-[170%] text-[16px] mb-8">
              Same-week appointments are typically available. For complex
              surgical reviews, our team provides comprehensive diagnostic
              mapping.
            </p>

            <div className="flex items-start gap-4 p-5 bg-[#EC691F]/5 border-l-4 border-[#EC691F] rounded-r-2xl mb-10">
              <AlertCircle
                className="text-[#EC691F] shrink-0 mt-0.5"
                size={20}
              />
              <p className="text-[#0F3D56] text-[14px] leading-relaxed font-medium">
                For urgent symptoms,{" "}
                <span className="font-bold underline">call directly</span>{" "}
                rather than booking online.
              </p>
            </div>

            {/* LOCATION DATA CARD - flex-grow makes this match the form height */}
            <div className="flex-grow relative p-8 lg:p-12 bg-white/70 backdrop-blur-sm border border-white rounded-[2.5rem] shadow-xl flex flex-col justify-between">
              <div className="space-y-8">
                {/* Address */}
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-[#299FB1]/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-[#299FB1]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-[#299FB1] font-bold text-[11px] uppercase tracking-[0.2em] mb-2">
                      Primary Address
                    </h4>
                    <p className="text-[#0F3D56] font-medium text-[16px] md:text-[18px] leading-relaxed">
                      Seven Hill Colony, Road No. 1, Adjacent to Flyover, <br />
                      Gachibowli, Hyderabad – 500032
                    </p>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <Phone size={14} className="text-[#299FB1]" />
                      <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                        Call Center
                      </span>
                    </div>
                    <span className="text-[#0F3D56] font-bold text-[20px]">
                      040 2555 2555
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={14} className="text-[#299FB1]" />
                      <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                        Consultations
                      </span>
                    </div>
                    <span className="text-[#0F3D56] font-bold text-[16px]">
                      Mon – Sat
                    </span>
                    <span className="text-slate-500 text-[13px] font-medium italic">
                      10:00 AM – 06:00 PM
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-50 opacity-40">
                <p className="font-mono text-[10px] tracking-[0.4em] text-[#0F3D56]">
                  GACHIBOWLI_UNIT_V2.0
                </p>
              </div>
            </div>
          </motion.div>

          {/* --- RIGHT SIDE: THE SURGICAL CONSOLE FORM --- */}
          <div className="flex flex-col h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-full bg-white/95 backdrop-blur-xl border border-white p-8 md:p-14 rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(15,61,86,0.15)] flex flex-col"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                  <h3 className="text-[#0F3D56] font-bold text-[20px] uppercase tracking-tighter">
                    Request an Appointment
                  </h3>
                  <div className="w-12 h-1 bg-[#299FB1] mt-2 rounded-full" />
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
                  <ShieldCheck size={14} className="text-[#299FB1]" />
                  <span className="text-slate-500 text-[11px] font-bold uppercase tracking-tight">
                    Privacy Secured
                  </span>
                </div>
              </div>

              <form className="space-y-8 flex-grow flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  {/* Full Name */}
                  <div className="group relative">
                    <label className="absolute -top-6 left-0 text-[11px] font-bold text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-[#299FB1]">
                      Full Name
                    </label>
                    <div className="flex items-center">
                      <User size={16} className="text-[#299FB1] mr-3" />
                      <input
                        type="text"
                        className="w-full bg-transparent border-b border-slate-200 py-2 outline-none focus:border-[#299FB1] transition-all text-[#0F3D56] font-medium"
                        placeholder="Rahul Sharma"
                      />
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="group relative">
                    <label className="absolute -top-6 left-0 text-[11px] font-bold text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-[#299FB1]">
                      Phone Number
                    </label>
                    <div className="flex items-center">
                      <Phone size={16} className="text-[#299FB1] mr-3" />
                      <input
                        type="tel"
                        className="w-full bg-transparent border-b border-slate-200 py-2 outline-none focus:border-[#299FB1] transition-all text-[#0F3D56] font-medium"
                        placeholder="+91 00000 00000"
                      />
                    </div>
                  </div>
                </div>

                {/* Reason */}
                <div className="group relative">
                  <label className="absolute -top-6 left-0 text-[11px] font-bold text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-[#299FB1]">
                    Reason for Visit
                  </label>
                  <div className="flex items-center">
                    <MessageSquare size={16} className="text-[#299FB1] mr-3" />
                    <select className="w-full bg-transparent border-b border-slate-200 py-2 outline-none focus:border-[#299FB1] transition-all text-[#0F3D56] font-medium appearance-none cursor-pointer">
                      <option>General Gastro Consultation</option>
                      <option>Robotic Surgery Inquiry</option>
                      <option>Bariatric (Weight Loss)</option>
                      <option>Cancer / HPB Care</option>
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="group relative">
                  <label className="absolute -top-6 left-0 text-[11px] font-bold text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-[#299FB1]">
                    Preferred Date
                  </label>
                  <div className="flex items-center">
                    <Calendar size={16} className="text-[#299FB1] mr-3" />
                    <input
                      type="date"
                      className="w-full bg-transparent border-b border-slate-200 py-2 outline-none focus:border-[#299FB1] transition-all text-[#0F3D56] font-medium"
                    />
                  </div>
                </div>

                {/* --- REQUIREMENTS BOX (Fills gap) --- */}
                <div className="group relative flex-grow flex flex-col">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">
                    Your Requirements*
                  </label>
                  <textarea
                    className="w-full flex-grow bg-slate-50 border border-slate-100 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-[#299FB1]/20 focus:border-[#299FB1] transition-all text-[#0F3D56] font-regular placeholder:text-slate-400 resize-none min-h-[120px]"
                    placeholder="Describe your symptoms or specific requirements..."
                  />
                </div>

                {/* Action Button */}
                <div className="pt-4 mt-auto">
                  <button className="group relative w-full h-[56px] bg-[#0F3D56] rounded-2xl overflow-hidden shadow-2xl transition-all active:scale-[0.98]">
                    <div className="absolute inset-0 w-0 bg-[#299FB1] transition-all duration-500 group-hover:w-full" />
                    <div className="relative z-10 flex items-center justify-center gap-4 text-white">
                      <span className="font-bold text-[16px] tracking-widest uppercase">
                        Request Appointment
                      </span>
                      <ArrowRight
                        size={20}
                        className="group-hover:translate-x-2 transition-transform duration-500"
                      />
                    </div>
                  </button>

                  <div className="mt-6 flex items-center justify-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EC691F] animate-ping" />
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                      Response within 15 mins
                    </p>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
