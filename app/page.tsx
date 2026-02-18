"use client";
import { CustomerReviewsSection } from "@/components/sections/CustomerReviewsSection";
import { EntrepreneursTrustSection } from "@/components/sections/EntrepreneursTrustSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { FeaturesOverviewSection } from "@/components/sections/FeaturesOverviewSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { KeyBusinessMetricsSection } from "@/components/sections/KeyBusinessMetricsSection";
import { ServiceJourneySection } from "@/components/sections/ServiceJourneySection";
import { TaxServiceLevelSection } from "@/components/sections/TaxServiceLevelSection";
import { TrustedPartnersSection } from "@/components/sections/TrustedPartnersSection";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { CalendlyPopup } from "@/components/CalendlyPopup";
import { ChevronDown, Menu, X } from "lucide-react";

const regions = [
  {
    code: "HK",
    name: "Hong Kong",
    flag: "/flags/hk.svg",
    href: "https://mutetaxes.com/",
  },
  {
    code: "UK",
    name: "United Kingdom",
    flag: "/flags/uk.svg",
    href: "https://uk.mutetaxes.com/",
  },
  {
    code: "US",
    name: "United States",
    flag: "/flags/us.svg",
    href: "https://us.mutetaxes.com/",
  },
  {
    code: "UAE",
    name: "UAE",
    flag: "/flags/uae.svg",
    href: "https://uae.mutetaxes.com/",
  },
  {
    code: "SG",
    name: "SG",
    flag: "/flags/sg.svg",
    href: "https://sg.mutetaxes.com/",
  },
];

export default function Home() {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const calendlyUrl =
    "https://calendly.com/alihamid-swiftnine/mutetaxes-discovery-call";

  // Current region is UAE for this page
  const currentRegion = regions.find((r) => r.code === "SG") || regions[4];

  // Detect scroll past hero section
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.85;
      setIsPastHero(window.scrollY > heroHeight);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsRegionDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div className="bg-[#d5daff] w-full min-h-screen relative">
      {/* <NavBarSection/> */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 md:top-6 xl:top-[29px] w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] md:w-[calc(100%-6rem)] max-w-[1200px] bg-[#ffffff21] rounded-[7px] border border-solid border-[#447dff36] shadow-[0px_16px_44px_#00000017] backdrop-blur-[20px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(20px)_brightness(100%)] z-50">
        <div className="flex items-center justify-between gap-2 sm:gap-4 md:gap-8 px-3 sm:px-4 md:px-5 xl:pl-5 xl:pr-2.5 py-2 min-h-[56px] md:min-h-[66px]">
          <Image
            src={isPastHero ? "/logo-black.svg" : "/logo.svg"}
            alt="Logo"
          height={40}
            width={162}
            className="relative w-[100px] sm:w-[120px] md:w-[140px] xl:w-[162.05px] h-auto flex-shrink-0"
          />

          <div className="flex gap-2">
            {/* Desktop: Book a Meeting Button */}
            <Button
              onClick={() => setIsCalendlyOpen(true)}
              className="hidden md:flex items-center h-[50px] justify-center gap-1 sm:gap-1.5 md:gap-2.5 xl:gap-2.5 px-2 md:px-[9px] xl:px-[9px] py-1.5 relative rounded-lg bg-[linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(22,53,255,1)_100%)] hover:opacity-90 flex-shrink-0"
            >
              <img
                className="relative w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] md:w-[32px] md:h-[32px] xl:w-[37px] xl:h-[37px] rounded-lg"
                alt="Rectangle"
                src="/NCL.gif"
              />

              <div className="relative font-inter font-normal text-white text-xs sm:text-sm md:text-lg xl:text-xl tracking-[0] leading-[normal] whitespace-nowrap">
                Book a Meeting
              </div>
            </Button>
            {/* Desktop: Region Dropdown */}
            <div
              className="relative h-full justify-center items-center hidden md:flex"
              ref={dropdownRef}
            >
              <Button
                variant="outline"
                onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
                className="w-[110px] h-[45px] border-[#21283327] lg:px-3 lg:py-1.5 xl:px-[12px] xl:py-2 rounded-[40px] bg-transparent hover:bg-transparent hover:opacity-90 flex items-center gap-2"
              >
                <img
                  src={currentRegion.flag}
                  alt={`${currentRegion.name} flag`}
                  className="rounded-full h-[25px] w-[25px] object-cover"
                />
                <span
                  className={`font-inter font-medium lg:text-sm xl:text-base leading-6 transition-colors duration-300 ${isPastHero ? "text-[#212833]" : "text-white"}`}
                >
                  {currentRegion.code}
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-all duration-300 ${isPastHero ? "text-[#212833]" : "text-white"} ${isRegionDropdownOpen ? "rotate-180" : ""}`}
                />
              </Button>

              {isRegionDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  {regions.map((region) => (
                    <a
                      key={region.code}
                      href={region.href}
                      onClick={() => setIsRegionDropdownOpen(false)}
                      className={`flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors ${
                        currentRegion.code === region.code ? "bg-blue-50" : ""
                      }`}
                    >
                      <img
                        src={region.flag}
                        alt={`${region.name} flag`}
                        className="w-6 h-[18px] rounded-sm object-cover"
                      />
                      <div className="flex flex-col">
                        <span className="[font-family:'Inter',Helvetica] font-medium text-[#212833] text-sm">
                          {region.code}
                        </span>
                        <span className="[font-family:'Inter',Helvetica] text-xs text-gray-500">
                          {region.name}
                        </span>
                      </div>
                      {currentRegion.code === region.code && (
                        <span className="ml-auto text-[#004eff]">✓</span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile: Hamburger Menu Toggle */}
            <button
              className="flex items-center justify-center w-10 h-10 transition rounded-md md:hidden hover:bg-white/20"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X size={26} className="text-[#1E1E1E]" />
              ) : (
                <Menu size={26} className="text-[#1E1E1E]" />
              )}
            </button>
          </div>
        </div>
      </header>
      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="fixed left-4 right-4 top-[72px] flex flex-col gap-4 px-4 py-4 shadow-lg bg-white/90 backdrop-blur-xl md:hidden rounded-xl z-50 border border-[#447dff36]">
          {/* Book a Meeting Button */}
          <div
            onClick={() => {
              setIsCalendlyOpen(true);
              setIsMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(22,53,255,1)_100%)] cursor-pointer"
          >
            <div className="w-8 h-8 rounded-md overflow-hidden">
              <img
                src="/NCL.gif"
                alt="Calendar"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <span className="text-white font-semibold text-[16px] leading-normal [font-family:'Inter',Helvetica]">
              Book a Meeting
            </span>
          </div>

          {/* Mobile Region Selector */}
          <div className="pt-3 border-t border-gray-200">
            <p className="[font-family:'Inter',Helvetica] text-xs text-gray-500 text-center mb-2">
              Select Region
            </p>
            <div className="grid grid-cols-2 gap-2">
              {regions.map((region) => (
                <a
                  key={region.code}
                  href={region.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl transition-colors ${
                    currentRegion.code === region.code
                      ? "bg-[#004eff] text-white shadow-md"
                      : "bg-gray-100 text-[#212833] hover:bg-gray-200"
                  }`}
                >
                  <img
                    src={region.flag}
                    alt={`${region.name} flag`}
                    className="w-6 h-[18px] rounded-sm object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="[font-family:'Inter',Helvetica] font-medium text-sm">
                      {region.code}
                    </span>
                  </div>
                  {currentRegion.code === region.code && (
                    <span className="ml-auto text-white text-sm">✓</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <CalendlyPopup
        url={calendlyUrl}
        isOpen={isCalendlyOpen}
        onClose={() => setIsCalendlyOpen(false)}
      />
      <HeroSection />

      {/* <header className="fixed top-[29px] left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-[938px] pl-5 pr-2.5 py-2 bg-[#ffffff21] rounded-[7px] border border-solid border-[#447dff36] shadow-[0px_16px_44px_#00000017] backdrop-blur-[20px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(20px)_brightness(100%)]">
        <Image
          className="w-[162.05px] h-[29.43px]"
          alt="Group"
          src="/group-101-1.png"
          width={162}
          height={29}
        />

        <Button className="px-[9px] py-1.5 bg-[linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(22,53,255,1)_100%)] inline-flex items-center justify-center gap-2.5 rounded-lg h-auto hover:opacity-90">
          <Image
            className="w-[37px] h-[37px]"
            alt="Rectangle"
            src="/rectangle-6.png"
            width={37}
            height={37}
          />
          <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
            Book a Meeting
          </span>
        </Button>
      </header> */}

      <KeyBusinessMetricsSection />
      <TrustedPartnersSection />
      <ServiceJourneySection />
      <TaxServiceLevelSection />
      <FeaturesOverviewSection />
      <EntrepreneursTrustSection />
      <CustomerReviewsSection />
      <FooterSection />
      <div className="fixed bottom-6 right-8 z-50 animate-whatsappGlow rounded-full cursor-pointer">
        <a
          href="https://api.whatsapp.com/send?phone=447848102776"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image src="/whatsapp.png" height={70} width={70} alt="whatsapp" />
        </a>
      </div>
    </div>
  );
}
