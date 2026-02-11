"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface CalendlyPopupProps {
  url: string;
  isOpen: boolean;
  onClose: () => void;
  primaryColor?: string;
  textColor?: string;
  backgroundColor?: string;
}

export const CalendlyPopup = ({url, isOpen, onClose, primaryColor = "004eff", textColor = "1a1a1a", backgroundColor = "ffffff",}: CalendlyPopupProps) => {

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isMounted || !isOpen) return null;

  const calendlyUrlWithParams = `${url}?hide_gdpr_banner=1&background_color=${backgroundColor}&text_color=${textColor}&primary_color=${primaryColor}`;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-[95vw] h-[90vh] max-w-[1000px] max-h-[700px] rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-md transition-all duration-200 hover:scale-110"
          aria-label="Close calendar"
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>

        {/* Calendly Iframe */}
        <iframe
          src={calendlyUrlWithParams}
          title="Schedule a meeting"
          className="w-full h-full border-0"
          loading="lazy"
        />
      </div>
    </div>
  );
};
