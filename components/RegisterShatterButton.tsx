"use client";

import React from "react";

interface RegisterButtonProps {
  formUrl: string;
  className?: string;
}

export default function RegisterShatterButton({
  formUrl,
  className = "",
}: RegisterButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(formUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`relative flex justify-center items-center ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-display font-bold text-xs sm:text-sm tracking-[0.25em] uppercase select-none cursor-pointer bg-white text-black shadow-lg transition-all duration-300 hover:bg-[#FFE600] hover:text-black hover:shadow-[0_0_35px_#FFE600] hover:scale-[1.02] active:scale-[0.98]"
      >
        <span>REGISTER FOR EARLY ACCESS</span>
        <svg
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </button>
    </div>
  );
}
