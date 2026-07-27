"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Phone,
  ShoppingCart,
  Search,
  User,
  Menu,
  ChevronRight,
  X,
} from "lucide-react";

// --- UTILITY HELPER TO GENERATE CLEAN ROUTE SLUGS ---
const slugify = (text: string) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with a single hyphen
    .replace(/-+/g, "-") // Replace duplicate hyphens
    .trim();
};

// --- UNIFIED MULTI-CATEGORY ROUTING FOR SPECIALTIES & MICROSITES ---
const getRoute = (
  item: string,
  category: "excellence" | "cancer" | "services",
) => {
  if (item === "Breast Clinic") {
    return "https://breast-clinic.vercel.app/";
  }
  if (category === "excellence") {
    return `/centre-of-excellence/${slugify(item)}`;
  }
  if (category === "services") {
    return `/services/${slugify(item)}`;
  }
  return `/cancer/${slugify(item)}`;
};

// --- CUSTOM HEALTH / REGISTRATION CARD SVG (FROM YOUR IMAGE) ---
const HealthCardIcon = ({ className = "" }: { className?: string }) => (
  <svg
    width="32"
    height="22"
    viewBox="0 0 32 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`cursor-pointer hover:scale-110 transition-transform ${className}`}
  >
    {/* Card Outline */}
    <rect
      x="1"
      y="1"
      width="25"
      height="17"
      rx="4.5"
      stroke="#1799AC"
      strokeWidth="1.8"
      fill="none"
    />
    {/* Bullseye / Target Symbol */}
    <circle
      cx="8.5"
      cy="9.5"
      r="3.5"
      stroke="#1799AC"
      strokeWidth="1.2"
      fill="none"
    />
    <circle cx="8.5" cy="9.5" r="1.2" fill="#1799AC" />
    {/* Content Lines */}
    <line
      x1="14.5"
      y1="7.5"
      x2="22"
      y2="7.5"
      stroke="#1799AC"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line
      x1="14.5"
      y1="11.5"
      x2="22"
      y2="11.5"
      stroke="#1799AC"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Plus Badge at Bottom Right */}
    <circle
      cx="23.5"
      cy="15.5"
      r="4.5"
      fill="white"
      stroke="#1799AC"
      strokeWidth="1.2"
    />
    <path
      d="M23.5 13.2V17.8M21.2 15.5H25.8"
      stroke="#1799AC"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

// --- STRUCTURED DATA ---
const EXCELLENCE_GROUPS = [
  {
    title: "Oncology Pillars",
    items: [
      "Surgical Oncology",
      "Medical Oncology",
      "Radiation Oncology",
      "Hemato-Oncology and BMT",
      "Nuclear Medicine",
      "Breast Clinic",
      "Lipedema Clinic",
    ],
  },
  {
    title: "Organ Specialties",
    items: [
      "Cardiology",
      "Cardiothoracic Surgery",
      "Gastroenterology",
      "Surgical Gastroenterology",
      "Nephrology including Dialysis",
      "Urology",
      "Vascular Surgery",
      "Pulmonology",
    ],
  },
  {
    title: "Clinical Specialties",
    items: [
      "Neurology",
      "Neurosurgery",
      "Orthopaedics",
      "Spine Clinic",
      "Psychiatry",
      "Dermatology",
      "ENT",
      "Dental Services",
    ],
  },
  {
    title: "Emergency & General",
    items: [
      "Emergency Medicine",
      "Critical Care",
      "General Medicine",
      "General Surgery including Laproscopy",
      "Gynaecology",
      "Covid Center",
      "Plastic Surgery",
      "Obesity Clinic",
    ],
  },
];

const OUR_SERVICES = [
  { label: "Doctor Consultation", isHeader: false },
  { label: "Video Consultation", isHeader: false },
  { label: "Health Checkups", isHeader: false },
  { label: "Radiology Imaging", isHeader: false },
  { label: "Pharmacy", isHeader: false },
];

const CANCER_TYPES = [
  "Breast Cancer",
  "Breast Clinic", // Added Breast Clinic to the Cancer dropdown list
  "Liver Cancer",
  "Skin Cancer",
  "Brain Tumour",
  "Brain Cancer",
  "Colon Cancer",
  "Prostate Cancer",
  "Oesophageal Cancer",
  "Cervix Cancer",
  "Endometrial Cancer",
  "Thyroid Cancer",
  "Oral Cancer",
  "Ovarian Cancer",
  "Pancreatic Cancer",
  "Testicular Cancer",
  "Anal Cancer",
  "Stomach Cancer",
  "Lung Cancer",
];

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // Updated initial state to default to Gachibowli
  const [selectedCity, setSelectedCity] = useState(
    "Omega Hospitals Gachibowli",
  );
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  const cityConfig = [
    {
      name: "Omega Hospitals Gachibowli",
      keyword: "gachibowli",
      url: "https://omegahospitals-gachibowli.vercel.app/",
    },
    {
      name: "Omega Hospitals Banjara Hills",
      keyword: "banjarahills",
      url: "#",
    },
    { name: "Omega Hospitals Chanda Nagar", keyword: "chandanagar", url: "#" },
    {
      name: "Omega Hospitals Karimnagar",
      keyword: "karimnagar",
      url: "https://omegahospitals-karimnagar.vercel.app/",
    },
    { name: "Omega Hospitals Bhimavaram", keyword: "bhimavaram", url: "#" },
    {
      name: "Omega Hospitals Guntur",
      keyword: "guntur",
      url: "https://omegahospitals-guntur.vercel.app/",
    },
    {
      name: "Omega Hospitals Kurnool",
      keyword: "kurnool",
      url: "https://omegahospitals-kurnool.vercel.app/",
    },
    {
      name: "Omega Hospitals Tirupati",
      keyword: "tirupati",
      url: "https://omegahospitals-tirupathi.vercel.app/",
    },
    { name: "Omega Hospitals Vijayawada", keyword: "vijayawada", url: "#" },
    {
      name: "Omega Hospitals Visakhapatnam",
      keyword: "vizag",
      url: "https://omegahospitals-vizag.vercel.app/",
    },
    { name: "Omega Hospitals Bangalore", keyword: "bangalore", url: "#" },
    { name: "Omega Hospitals Pondicherry", keyword: "pondicherry", url: "#" },
    { name: "Omega Hospitals Raipur", keyword: "raipur", url: "#" },
    { name: "Omega Hospitals Surat", keyword: "surat", url: "#" },
    {
      name: "Omega Hospitals Surat (New City Light Road)",
      keyword: "surat-nclr",
      url: "#",
    },
    { name: "Omega Hospitals Latur", keyword: "latur", url: "#" },
    { name: "Omega Hospitals Jabalpur", keyword: "jabalpur", url: "#" },
    { name: "Omega Hospitals Dehradun", keyword: "dehradun", url: "#" },
    { name: "Omega Hospitals Yamuna Nagar", keyword: "yamunanagar", url: "#" },
  ];

  // URL matching & back button history recovery (bfcache resolution)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncCityWithUrl = () => {
      const currentUrl = window.location.href.toLowerCase();

      const matchedCity = cityConfig.find((city) => {
        const keyword = city.keyword.toLowerCase();
        const normalizedName = city.name
          .toLowerCase()
          .replace("omega hospitals", "")
          .trim();

        const matchesKeyword = currentUrl.includes(keyword);
        const matchesName = currentUrl.includes(normalizedName);
        const matchesTirupati =
          keyword === "tirupati" &&
          (currentUrl.includes("tirupati") || currentUrl.includes("tirupathi"));
        const matchesVizag =
          keyword === "vizag" &&
          (currentUrl.includes("vizag") ||
            currentUrl.includes("visakhapatnam"));

        if (matchesKeyword || matchesName || matchesTirupati || matchesVizag) {
          return true;
        }
        return false;
      });

      if (matchedCity) {
        setSelectedCity(matchedCity.name);
      } else {
        // Fallback default set to Gachibowli instead of generic instructions
        setSelectedCity("Omega Hospitals Gachibowli");
      }
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      const isNavigatedBack =
        event.persisted ||
        (window.performance &&
          window.performance.getEntriesByType &&
          window.performance.getEntriesByType("navigation")[0] &&
          (
            window.performance.getEntriesByType(
              "navigation",
            )[0] as PerformanceNavigationTiming
          ).type === "back_forward");

      if (isNavigatedBack) {
        window.location.reload();
      } else {
        syncCityWithUrl();
      }
    };

    syncCityWithUrl();

    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedDesktop = desktopDropdownRef.current?.contains(target);
      const clickedMobile = mobileDropdownRef.current?.contains(target);

      if (!clickedDesktop && !clickedMobile) {
        setIsCityDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCitySelect = (cityName: string) => {
    setSelectedCity(cityName);
    setIsCityDropdownOpen(false);

    const target = cityConfig.find((c) => c.name === cityName);
    if (target && target.url && target.url !== "#") {
      window.location.assign(target.url);
    }
  };

  const toggleExpand = (menuId: string) => {
    setExpandedMenu((prev) => (prev === menuId ? null : menuId));
  };

  const navLinks = [
    { label: "Centre of Excellence", hasDropdown: true, id: "excellence" },
    { label: "Our Services", hasDropdown: true, id: "services" },
    { label: "Knowledge Centre", href: "/knowledge" },
    { label: "Cancer Journey", href: "/journey" },
    { label: "Blogs", href: "/blogs" },
    { label: "Cancer", hasDropdown: true, id: "cancer" },
    { label: "About Us", href: "/about" },
    { label: "FAQs", href: "/faqs" },
    { label: "News and Media", href: "/news" },
  ];

  return (
    <header className="w-full bg-white shadow-sm font-sans sticky top-0 z-50">
      {/* ==========================================
          1. ORIGINAL DESKTOP VIEW (Visible lg+)
          ========================================== */}
      <div className="hidden lg:block">
        {/* Row 1 */}
        <div className="max-w-[1400px] mx-auto px-1 py-2 flex items-center justify-between">
          <Link
            href="/"
            className="flex flex-col cursor-pointer transition-transform active:scale-95"
          >
            <div className="relative w-[220px] h-[60px]">
              <Image
                src="/Logo/Logo -1 Tp.png"
                alt="Omega Hospitals"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop City Dropdown */}
          <div ref={desktopDropdownRef} className="relative">
            <div
              onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
              className={`flex items-center justify-between border rounded-[12px] px-4 py-2 w-[280px] shadow-sm transition-all cursor-pointer ${
                isCityDropdownOpen
                  ? "border-teal-500 ring-1 ring-[#1799AC]"
                  : "border-gray-200 hover:border-[#1799AC]"
              }`}
            >
              <span className="text-gray-600 text-sm font-medium truncate pr-2">
                {selectedCity}
              </span>
              <ChevronDown
                size={18}
                className={`text-[#1799AC] transition-transform duration-200 ${
                  isCityDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </div>
            <AnimatePresence>
              {isCityDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden py-2"
                >
                  <div className="max-h-[300px] overflow-y-auto">
                    {cityConfig.map((city) => (
                      <div
                        key={city.name}
                        onClick={() => handleCitySelect(city.name)}
                        className={`px-6 py-3 text-sm cursor-pointer hover:bg-gray-50 transition-colors ${
                          selectedCity === city.name
                            ? "text-[#1799AC] font-medium bg-teal-50/30"
                            : "text-gray-600"
                        }`}
                      >
                        {city.name}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Badges */}
          <div className="flex items-center gap-3">
            <button className="border-2 border-[#0067A6] text-[#0067A6] px-6 py-2.5 rounded-[10px] font-bold text-sm hover:bg-[#0067A6] hover:text-white transition-colors">
              Request Callback
            </button>
            <div className="flex overflow-hidden rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 px-4 py-2 text-white bg-[#1799AC]">
                <Phone size={16} fill="white" className="rotate-90" />
                <div className="flex flex-col leading-none">
                  <span className="text-[12px] uppercase font-medium opacity-90">
                    For Appointments
                  </span>
                  <span className="text-sm font-medium">040 25552555</span>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 text-white bg-[#F47633]">
                <Phone size={16} fill="white" className="rotate-90" />
                <div className="flex flex-col leading-none">
                  <span className="text-[12px] uppercase font-medium opacity-90">
                    Emergency
                  </span>
                  <span className="text-sm font-bold">98490 22121</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 (Desktop Horizontal Nav Links) */}
        <div className="border-t border-gray-100 bg-white font-satoshi">
          <div className="max-w-[1400px] mx-auto px-1 flex items-center justify-between">
            <nav className="flex items-center">
              {navLinks.map((link, idx) => (
                <React.Fragment key={link.label}>
                  <div
                    onMouseEnter={() =>
                      link.hasDropdown && setActiveMenu(link.id || null)
                    }
                    onMouseLeave={() => setActiveMenu(null)}
                    className="relative py-4 px-3"
                  >
                    {link.href ? (
                      <Link href={link.href}>
                        <NavItem label={link.label} />
                      </Link>
                    ) : (
                      <NavItem
                        label={link.label}
                        hasDropdown
                        active={activeMenu === link.id}
                      />
                    )}

                    {/* Centre of Excellence Dropdown (Removed pt-2 to close the hover gap) */}
                    <AnimatePresence>
                      {activeMenu === "excellence" &&
                        link.id === "excellence" && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute left-0 top-full w-[1000px] z-40"
                          >
                            <div className="bg-white shadow-2xl rounded-b-2xl border border-gray-100 overflow-hidden">
                              <div className="grid grid-cols-4 p-6 gap-x-8">
                                {EXCELLENCE_GROUPS.map((group) => (
                                  <div
                                    key={group.title}
                                    className="flex flex-col"
                                  >
                                    <h4 className="text-[11px] font-black uppercase tracking-[0.15em] text-[#1799AC] mb-4 pb-1 border-b border-slate-50">
                                      {group.title}
                                    </h4>
                                    <div className="flex flex-col gap-y-0.5">
                                      {group.items.map((item) => (
                                        <Link
                                          key={item}
                                          href={getRoute(item, "excellence")}
                                          className="group/item flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-teal-50/50 transition-all border-l-2 border-transparent hover:border-[#F47633]"
                                        >
                                          <span className="text-slate-600 group-hover/item:text-[#1799AC] text-[13px] font-medium transition-colors">
                                            {item}
                                          </span>
                                          <ChevronRight
                                            size={12}
                                            className="text-gray-300 opacity-0 group-hover/item:opacity-100 transition-all"
                                          />
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="h-1 w-full bg-gradient-to-r from-[#1799AC] via-[#F47633] to-[#1799AC] opacity-20" />
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Our Services Dropdown (Removed pt-2 to close the hover gap) */}
                    <AnimatePresence>
                      {activeMenu === "services" && link.id === "services" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-0 top-full w-[260px] z-40"
                        >
                          <div className="bg-white shadow-2xl rounded-b-2xl border border-gray-100 overflow-hidden flex flex-col">
                            {OUR_SERVICES.map((item) => (
                              <Link
                                key={item.label}
                                href={getRoute(item.label, "services")}
                                className={`px-5 py-3.5 text-[14px] transition-all flex items-center justify-between group/s text-slate-600 hover:bg-slate-50 hover:text-[#1799AC] font-medium`}
                              >
                                {item.label}
                                <ChevronRight
                                  size={14}
                                  className="opacity-0 group-hover/s:opacity-100 transition-opacity"
                                />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Cancer Dropdown (Removed pt-2 to close the hover gap) */}
                    <AnimatePresence>
                      {activeMenu === "cancer" && link.id === "cancer" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-0 top-full w-[750px] z-40"
                        >
                          <div className="bg-white shadow-2xl rounded-b-2xl border border-gray-100 overflow-hidden">
                            <div className="grid grid-cols-3 p-6 gap-x-6 gap-y-1">
                              {CANCER_TYPES.map((item) => (
                                <Link
                                  key={item}
                                  href={getRoute(item, "cancer")}
                                  className="group/item flex items-center justify-between py-2 px-3 rounded-xl hover:bg-teal-50 transition-all border-l-2 border-transparent hover:border-[#1799AC]"
                                >
                                  <span className="text-slate-600 group-hover/item:text-[#1799AC] text-[13px] font-medium">
                                    {item}
                                  </span>
                                  <ChevronRight
                                    size={14}
                                    className="text-gray-300 opacity-0 group-hover/item:opacity-100 transition-all"
                                  />
                                </Link>
                              ))}
                            </div>
                            <div className="h-1 w-full bg-[#1799AC] opacity-10" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {idx !== navLinks.length - 1 && (
                    <div className="h-4 w-[1px] bg-gray-300" />
                  )}
                </React.Fragment>
              ))}
            </nav>

            {/* --- DESKTOP ACTION ICONS (SEARCH + SHOPPING CART + USER + HEALTH CARD) --- */}
            <div className="flex items-center gap-5 text-[#1799AC] mr-4">
              <Search
                size={20}
                className="cursor-pointer hover:scale-110 transition-transform text-[#1799AC]"
                onClick={() => setIsSearchOpen(true)}
              />
              <ShoppingCart
                size={20}
                className="cursor-pointer hover:scale-110 transition-transform text-[#1799AC]"
              />
              <HealthCardIcon />
              <User
                size={20}
                className="cursor-pointer hover:scale-110 transition-transform text-[#1799AC]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          2. MOBILE LAYOUT (Visible lg-hidden)
          ========================================== */}
      <div className="lg:hidden block bg-white">
        {/* Mobile Row 1 */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-gray-50">
          <Link
            href="/"
            className="flex flex-col cursor-pointer transition-transform active:scale-95"
          >
            <div className="relative w-[150px] h-[50px]">
              <Image
                src="/Logo/Logo -1 Tp.png"
                alt="Omega Hospitals"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Action Icons aligned on the right */}
          <div className="flex items-center gap-4 text-[#1799AC]">
            <Search
              size={24}
              className="cursor-pointer hover:scale-110 transition-transform text-[#1799AC]"
              onClick={() => setIsSearchOpen(true)}
            />
            <ShoppingCart
              size={24}
              className="cursor-pointer hover:scale-110 transition-transform text-[#1799AC]"
            />
            {/* Custom Premium ID Card Icon */}
            <HealthCardIcon />
            <User
              size={24}
              className="cursor-pointer hover:scale-110 transition-transform text-[#1799AC]"
            />

            {/* Hamburger Menu inside Teal square box */}
            <div
              onClick={() => setIsSidebarOpen(true)}
              className="bg-[#fffff] p-2 rounded-[6px] border-[0.65px] cursor-pointer hover:bg-[#158899] transition-all"
            >
              <Menu size={20} className="text-[#1799AC]" />
            </div>
          </div>
        </div>

        {/* Mobile Row 2 (SIDE-BY-SIDE Buttons) */}
        <div className="px-4 py-3 flex items-center justify-between gap-3 border-b border-gray-100">
          {/* Side-by-side Button Left */}
          <button className="w-1/2 border border-[#F47633] text-[#F47633] py-2.5 px-2 rounded-[12px] font-regular text-[14px] text-center shadow-sm hover:bg-[#F47633] hover:text-white transition-all active:scale-95 truncate">
            Request a Callback
          </button>

          {/* Side-by-side Dropdown Right */}
          <div ref={mobileDropdownRef} className="relative w-1/2">
            <div
              onClick={() => setIsCityDropdownOpen((prev) => !prev)}
              className={`flex items-center justify-between border rounded-[12px] px-3.5 py-2.5 bg-white shadow-sm transition-all cursor-pointer ${
                isCityDropdownOpen
                  ? "border-[#1799AC] ring-1 ring-[#1799AC]"
                  : "border-gray-200 hover:border-[#1799AC]"
              }`}
            >
              <span className="text-gray-600 text-[14px] font-regular truncate pr-1">
                {selectedCity}
              </span>
              <ChevronDown
                size={16}
                className={`text-[#1799AC] transition-transform duration-200 flex-shrink-0 ${
                  isCityDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </div>

            <AnimatePresence>
              {isCityDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-[200%] max-w-[320px] bg-white border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden py-2"
                >
                  <div className="max-h-[250px] overflow-y-auto">
                    {cityConfig.map((city) => (
                      <div
                        key={city.name}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCitySelect(city.name);
                        }}
                        className={`px-5 py-2.5 text-xs cursor-pointer hover:bg-gray-50 transition-colors ${
                          selectedCity === city.name
                            ? "text-[#1799AC] font-regular bg-teal-50/30"
                            : "text-gray-600"
                        }`}
                      >
                        {city.name}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ==========================================
          3. PREMIUM SLIDING SEARCH OVERLAY
          ========================================== */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full bg-white shadow-xl z-50 border-b border-gray-100 py-6 px-6"
          >
            <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
              {/* Search input header line */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 max-w-[800px] border-b-2 border-gray-100 focus-within:border-[#1799AC] py-2 transition-colors">
                  <Search size={22} className="text-[#1799AC]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search doctors, services, or specialties..."
                    className="w-full text-lg outline-none text-gray-700 placeholder-gray-400 bg-transparent font-sans"
                    autoFocus
                  />
                  {searchQuery && (
                    <X
                      size={18}
                      className="text-gray-400 cursor-pointer hover:text-gray-600"
                      onClick={() => setSearchQuery("")}
                    />
                  )}
                </div>
                <X
                  size={24}
                  className="text-gray-500 cursor-pointer hover:text-gray-700 ml-4 transition-colors"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                  }}
                />
              </div>

              {/* Suggestions Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                {/* Search Category Suggestion Options */}
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-3">
                    Suggested Search Channels
                  </span>
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/doctors"
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center gap-4 p-3.5 rounded-2xl hover:bg-teal-50/50 transition-colors border border-transparent hover:border-teal-50"
                    >
                      <div className="bg-teal-50 p-2.5 rounded-xl text-[#1799AC] flex-shrink-0">
                        <User size={20} />
                      </div>
                      <div>
                        <span className="font-semibold text-sm text-gray-800 block">
                          Search Doctors
                        </span>
                        <span className="text-xs text-gray-400">
                          Find expert oncologist surgeons, medical specialists,
                          and consultants
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/services"
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center gap-4 p-3.5 rounded-2xl hover:bg-orange-50/30 transition-colors border border-transparent hover:border-orange-50/50"
                    >
                      <div className="bg-orange-50 p-2.5 rounded-xl text-[#F47633] flex-shrink-0">
                        <ShoppingCart size={20} />
                      </div>
                      <div>
                        <span className="font-semibold text-sm text-gray-800 block">
                          Search Our Services
                        </span>
                        <span className="text-xs text-gray-400">
                          Explore diagnostic packages, radiology scans,
                          pathology lab profiles, and pharmacy
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Popular specialties chips */}
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-3">
                    Popular Specialties & Departments
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Surgical Oncology",
                      "Medical Oncology",
                      "Radiation Oncology",
                      "Cardiology",
                      "Urology",
                      "Neurology",
                      "Orthopaedics",
                      "Health Checkups",
                      "General Medicine",
                    ].map((spec) => (
                      <Link
                        key={spec}
                        href={`/search?q=${encodeURIComponent(spec)}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="px-4 py-2 bg-gray-50 hover:bg-teal-50 hover:text-[#1799AC] rounded-full text-sm text-gray-600 transition-all font-medium border border-gray-100 hover:border-teal-100"
                      >
                        {spec}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          4. PREMIUM SIDEBAR DRAWER
          ========================================== */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Slide-out Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-[90vw] sm:w-[380px] bg-white shadow-2xl z-50 overflow-y-auto p-6"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="text-lg font-regular text-[#1799AC]">
                  Navigation Menu
                </span>
                <X
                  size={24}
                  className="cursor-pointer text-gray-500 hover:text-gray-800 transition-colors"
                  onClick={() => setIsSidebarOpen(false)}
                />
              </div>

              {/* Accordion Cards inside Mobile Drawer */}
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => {
                  const isExpanded = expandedMenu === link.id;

                  return (
                    <div
                      key={link.label}
                      className="flex flex-col bg-[#F8F9FA] rounded-[16px] overflow-hidden border border-gray-100/40"
                    >
                      {/* Trigger Header */}
                      {link.href ? (
                        <Link
                          href={link.href}
                          onClick={() => setIsSidebarOpen(false)}
                          className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-100/50 transition-all"
                        >
                          <span className="font-regular text-[16px] text-gray-800">
                            {link.label}
                          </span>
                        </Link>
                      ) : (
                        <div
                          onClick={() => toggleExpand(link.id || "")}
                          className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-100/50 transition-all select-none"
                        >
                          <span className="font-regular text-[16px] text-gray-800">
                            {link.label}
                          </span>
                          {link.hasDropdown && (
                            <ChevronDown
                              size={18}
                              className={`text-gray-500 transition-transform duration-250 ${
                                isExpanded ? "rotate-180 text-[#1799AC]" : ""
                              }`}
                            />
                          )}
                        </div>
                      )}

                      {/* Smooth Framer Motion Collapsible Accordion Content */}
                      <AnimatePresence initial={false}>
                        {link.hasDropdown && isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="overflow-hidden bg-white border-t border-gray-100"
                          >
                            <div className="p-4 flex flex-col gap-2">
                              {/* Accordion List - Centre of Excellence */}
                              {link.id === "excellence" && (
                                <div className="max-h-[300px] overflow-y-auto pr-1 flex flex-col gap-4">
                                  {EXCELLENCE_GROUPS.map((group) => (
                                    <div key={group.title}>
                                      <div className="text-[12px] font-regular text-[#1799AC] uppercase tracking-wider mb-2">
                                        {group.title}
                                      </div>
                                      <div className="grid grid-cols-1 gap-1.5 pl-2">
                                        {group.items.map((item) => (
                                          <Link
                                            key={item}
                                            href={getRoute(item, "excellence")}
                                            onClick={() =>
                                              setIsSidebarOpen(false)
                                            }
                                            className="text-sm text-gray-600 hover:text-[#1799AC] py-1 transition-colors block"
                                          >
                                            {item}
                                          </Link>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Accordion List - Our Services */}
                              {link.id === "services" && (
                                <div className="flex flex-col gap-1.5">
                                  {OUR_SERVICES.map((item) => (
                                    <Link
                                      key={item.label}
                                      href={getRoute(item.label, "services")}
                                      onClick={() => setIsSidebarOpen(false)}
                                      className="text-sm text-gray-600 hover:text-[#1799AC] py-1.5 border-b border-gray-50 last:border-none transition-colors block"
                                    >
                                      {item.label}
                                    </Link>
                                  ))}
                                </div>
                              )}

                              {/* Accordion List - Cancer Types */}
                              {link.id === "cancer" && (
                                <div className="grid grid-cols-2 gap-2 max-h-[250px] overflow-y-auto pr-1">
                                  {CANCER_TYPES.map((item) => (
                                    <Link
                                      key={item}
                                      href={getRoute(item, "cancer")}
                                      onClick={() => setIsSidebarOpen(false)}
                                      className="text-[13px] text-gray-600 hover:text-[#1799AC] py-1 transition-colors block"
                                    >
                                      {item}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

const NavItem = ({ label, hasDropdown = false, active = false }: any) => (
  <div
    className={`group flex items-center gap-1 text-[14px] font-regular transition-all cursor-pointer whitespace-nowrap ${
      active ? "text-[#1799AC]" : "text-[#2E3D49] hover:text-[#1799AC]"
    }`}
  >
    {label}
    {hasDropdown && (
      <ChevronDown
        size={14}
        className={`transition-transform duration-300 ${
          active
            ? "rotate-180 text-[#1799AC]"
            : "text-gray-400 group-hover:text-[#1799AC]"
        }`}
      />
    )}
  </div>
);

export default Navbar;
