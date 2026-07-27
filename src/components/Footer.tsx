"use client"; // <--- Add this at the very top

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const oncologyServices = [
    "Surgical Oncology",
    "Orthopaedic Oncology",
    "Radiation Oncology",
    "Neuro Oncology",
    "Nuclear Medicine & PET-CT",
    "PET MRI",
    "Robotic Radio Surgery",
    "Medical Oncology",
  ];

  const specialties = [
    "Emergency & Trauma",
    "Cardiology",
    "Cardio Thoracic",
    "Neurology",
    "Neuro Surgery",
    "Orthopaedics & Joint",
    "Replacements",
    "Nephrology",
    "Urology",
    "Gastro",
    "Pulmonology",
    "Critical Care Medicine",
    "Dentistry",
    "ENT",
    "Dermatology",
  ];

  const quickLinks = [
    "Technology",
    "Facilities",
    "Blogs",
    "News and media",
    "Cafeteria",
    "Biomedical Waste",
    "Terms & conditions",
    "Privacy Policy",
    "Cancellation Policy",
    "Insurance",
    "Corporate Empanelment",
    "In-Patients",
    "Out Patients",
    "Our Patients",
    "Hospital Rooms",
    "Patient Rooms",
    "Courses",
    "Knowledge Center",
    "Departments",
    "FAQs",
    "Gallery",
    "Patient Testimonials",
  ];

  const cancerTypes = [
    "Breast Cancer",
    "Brain Cancer",
    "Cervix Cancer",
    "Ovarian Cancer",
    "Anal Cancer",
    "Liver Cancer",
    "Colon Cancer",
    "Endometrial Cancer",
    "Pancreatic Cancer",
    "Stomach Cancer",
    "Skin Cancer",
    "Prostate Cancer",
    "Thyroid Cancer",
    "Testicular Cancer",
    "Lung Cancer",
    "Brain Tumour",
    "Oesophageal Cancer",
    "Oral Cancer",
  ];

  return (
    <footer
      className="w-full pt-20 pb-16 font-['Satoshi',sans-serif] bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: "url('/footer-bg.png')",
        backgroundColor: "#f9fafb",
      }}
    >
      {/* --- 1. TOP CTA SECTION --- */}
      <div className="max-w-7xl mx-auto text-center mb-16 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[20px] md:text-[24px] font-bold text-[#0a1629] leading-[1.3] mb-10 tracking-tight"
        >
          Ready to Take Control <br className="hidden md:block" /> of Your
          Health?
        </motion.h2>

        {/* --- UPDATED BUTTON ONLY --- */}
        <motion.button
          whileHover="hover"
          whileTap={{ scale: 0.95 }}
          className="bg-[#F27A21] text-white font-bold px-8 py-3 rounded-full text-[16px] shadow-xl shadow-orange-500/20 transition-all flex items-center gap-2 mx-auto group"
        >
          <span>Contact Us Today</span>
          <motion.div
            variants={{
              initial: { x: 0, y: 0 },
              hover: { x: 5, y: -5 },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <ArrowUpRight size={20} strokeWidth={3} />
          </motion.div>
        </motion.button>
      </div>

      {/* --- 2. MAIN WHITE CONTENT CARD --- */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="bg-white rounded-[20px] md:rounded-[40px] p-10 md:p-16 shadow-2xl shadow-slate-200/60 border border-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Column 1: Logo & Contact Info */}
            <div className="lg:col-span-1">
              <img
                src="/Logo/Logo -1 Tp.png"
                alt="Omega Hospitals Logo"
                className="h-16 w-auto mb-10 object-contain"
              />

              <p className="text-[#64748b] text-[14px] leading-relaxed mb-12 max-w-[260px] font-medium">
                Omega Hospitals is one of the India’s leading multi-specialty
                healthcare provider, delivering advanced treatment with
                compassion, innovation, and patient-first care.
              </p>

              <h4 className="text-[#F27A21] font-bold text-[17px] mb-6 uppercase tracking-wider">
                Find Us Here
              </h4>
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="bg-[#f0f9fa] text-[#109BAE] p-2.5 rounded-full transition-colors group-hover:bg-[#109BAE] group-hover:text-white">
                    <Mail size={18} />
                  </div>
                  <span className="text-[#475569] text-[14px] font-medium">
                    info@omegahospitals.com
                  </span>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="bg-[#f0f9fa] text-[#109BAE] p-2.5 rounded-full transition-colors group-hover:bg-[#109BAE] group-hover:text-white">
                    <Phone size={18} />
                  </div>
                  <span className="text-[#475569] text-[14px] font-bold">
                    9849022121
                  </span>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-[#f0f9fa] text-[#109BAE] p-2.5 rounded-full mt-1 transition-colors group-hover:bg-[#109BAE] group-hover:text-white">
                    <MapPin size={18} />
                  </div>
                  <span className="text-[#475569] text-[14.5px] leading-relaxed font-medium">
                    Gachibowli CHR Lane, Rd Number 1, Seven Hills Colony,
                    Hyderabad 500032
                  </span>
                </div>
              </div>
            </div>

            {/* Column 2: Oncology Services */}
            <div>
              <h4 className="text-[#F27A21] font-bold text-[14px] mb-8 uppercase tracking-widest">
                Oncology Services
              </h4>
              <ul className="space-y-3.5 text-[#475569] text-[14px] font-medium">
                {oncologyServices.map((item) => (
                  <li
                    key={item}
                    className="hover:text-[#F27A21] cursor-pointer transition-colors hover:translate-x-1 duration-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* App Store Buttons */}
              <div className="mt-12 space-y-3">
                <div className="bg-black p-0.5 rounded-lg cursor-pointer hover:opacity-80 transition-opacity w-fit">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    className="h-9"
                    alt="Google Play"
                  />
                </div>
                <div className="bg-black p-0.5 rounded-lg cursor-pointer hover:opacity-80 transition-opacity w-fit">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                    className="h-9"
                    alt="App Store"
                  />
                </div>
              </div>
            </div>

            {/* Column 3: Specialties */}
            <div>
              <h4 className="text-[#F27A21] font-bold text-[14px] mb-8 uppercase tracking-widest">
                Specialties
              </h4>
              <ul className="space-y-2.5 text-[#475569] text-[14px] font-medium">
                {specialties.map((item) => (
                  <li
                    key={item}
                    className="hover:text-[#F27A21] cursor-pointer transition-colors hover:translate-x-1 duration-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* NABH Logo */}
              <div className="mt-12">
                <img
                  src="/NABH.jpg"
                  alt="NABH Accredited"
                  className="w-24 h-auto object-contain border-2 border-slate-50 rounded-xl"
                />
              </div>
            </div>

            {/* Column 4: Quick Links */}
            <div>
              <h4 className="text-[#F27A21] font-bold text-[14px] mb-8 uppercase tracking-widest">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-[#475569] text-[14px] font-medium">
                {quickLinks.map((item) => (
                  <li
                    key={item}
                    className="hover:text-[#F27A21] cursor-pointer transition-colors hover:translate-x-1 duration-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Cancer Types */}
            <div>
              <h4 className="text-[#F27A21] font-bold text-[14px] mb-8 uppercase tracking-widest">
                Cancer Types
              </h4>
              <ul className="space-y-2.5 text-[#475569] text-[14px] font-medium">
                {cancerTypes.map((item) => (
                  <li
                    key={item}
                    className="hover:text-[#F27A21] cursor-pointer transition-colors hover:translate-x-1 duration-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* --- 3. BOTTOM COPYRIGHT BAR --- */}
          <div className="mt-20 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-[12px] font-medium tracking-wide">
              © Copyright 2025 - Omega Hospitals - A Morgan Stanley Enterprise.
              All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
