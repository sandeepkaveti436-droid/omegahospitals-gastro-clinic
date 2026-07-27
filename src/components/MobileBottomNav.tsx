"use client";
import React from "react";
import { Calendar, MapPin, ClipboardList, UserSearch } from "lucide-react";

// Sub-component for individual buttons to keep code clean
const MobileNavButton = ({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) => (
  <div className="flex flex-col items-center flex-1 relative h-full">
    {/* Teal Highlight Bar and Glow for Active Tab */}
    {active && (
      <>
        <div className="absolute -top-[1px] w-full h-[3px] bg-[#299FB1]" />
        <div className="absolute top-0 w-full h-12 bg-gradient-to-b from-[#299FB1]/10 to-transparent pointer-events-none" />
      </>
    )}

    <button
      className={`flex flex-col items-center pt-3 transition-colors ${active ? "text-[#299FB1]" : "text-slate-500"}`}
    >
      <div className="mb-1">{icon}</div>
      <span
        className={`text-[11px] font-bold leading-tight text-center px-1 font-satoshi uppercase tracking-tighter`}
      >
        {label.split(" ").map((word, i) => (
          <React.Fragment key={i}>
            {word} {i === 0 && label.split(" ").length > 2 ? <br /> : " "}
          </React.Fragment>
        ))}
      </span>
    </button>
  </div>
);

const MobileBottomNav = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 flex items-center justify-between px-2 pb-safe h-[85px] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {/* 1. Book Appointment (Active) */}
      <MobileNavButton
        active
        icon={<Calendar size={24} />}
        label="Book Appointment"
      />

      {/* 2. Find Hospitals */}
      <MobileNavButton icon={<MapPin size={24} />} label="Find   Hospitals" />

      {/* 3. Book Health Check */}
      <MobileNavButton
        icon={<ClipboardList size={24} />}
        label="Book Health Check"
      />

      {/* 4. Get Expert Opinion */}
      <MobileNavButton icon={<UserSearch size={24} />} label="Expert Opinion" />
    </nav>
  );
};

export default MobileBottomNav;
