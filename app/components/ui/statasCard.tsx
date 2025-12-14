import React from "react";

interface StatsCardProps {
  value: string | number;
  label: string;
  sublabel?: string;
  gradient?: string;
  icon?: React.ReactNode;
}

export default function StatsCard({
  value,
  label,
  sublabel,
  gradient = "bg-gradient-to-r from-orange-400 to-pink-400",
  icon,
}: StatsCardProps) {
  return (
    <div
      className={`
        ${gradient}
        text-white
        rounded-xl
        p-5
        shadow-[0_4px_20px_rgba(0,0,0,0.12)]
        flex justify-between items-center
        w-full
      `}
    >
      {/* Left Side */}
      <div className="flex flex-col gap-1">
        <span className="text-2xl font-semibold">{value}</span>
        <span className="text-sm opacity-90">{label}</span>
        {sublabel && (
          <span className="text-xs opacity-75 mt-1">update : {sublabel}</span>
        )}
      </div>

      {/* Right Side Icon */}
      <div className="opacity-90 text-white text-4xl">{icon}</div>
    </div>
  );
}
