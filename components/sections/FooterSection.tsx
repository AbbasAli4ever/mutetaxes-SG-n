"use client";
import { useState } from "react";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const FooterSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="inline-flex flex-col items-start gap-[80px] pt-[80px] lg:px-[112px] px-[24px] bg-black w-full ">
      <div className="flex flex-col   w-full max-w-[1032px] mx-auto lg:px-8 lg:py-14 p-[24px] items-center gap-[10px]  rounded-[24px] bg-[#1635FF] relative">
        <div className="absolute top-0 left-0 w-full h-full mix-blend-color-burn">
          <Image
            src="/turbine.svg"
            alt="BackGround"
            fill
            style={{ objectFit: "cover", objectPosition: "top left" }}
          />
        </div>

        <div className="flex flex-col">
          <div className="[font-family:'Bricolage_Grotesque',Helvetica]">
            <h1 className="text-white text-[32px] lg:text-[48px] text-center font-bold leading-[38.4px] lg:leading-[50.88px]">
              Ready to Launch<br></br>
              <span className="text-[#5FF]">Your Business?</span>
            </h1>
            <p className="text-white font-[Poppins] text-[16px] lg:text-[18px] font-normal lg:leading-[27px] leading-[24px] pt-[16px] pb-[32px]">
              Join 1500+ entrepreneurs who chose us to start their <br />{" "}
              Singapore company. Get started today with our expert team.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center md:justify-center gap-4 w-full md:w-auto">
            <Button
              onClick={() => setIsOpen(true)}
              className="px-[18px] py-[27.5px] shadow-[0px_7px_14px_#0000005e] rounded-[8px]  bg-[linear-gradient(0deg,rgba(26,19,8,1)_0%,rgba(26,19,8,1)_100%)] relative overflow-hidden hover:opacity-90"
            >
              <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#55FFFF] rounded-[124px/37px] blur-[17px]" />
              <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#FFFFFF47] rounded-[124px/37px] blur-[17px]" />
              <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-md md:rounded-lg overflow-hidden bg-lightgray ">
                <Image
                  src="/Calender_gif.gif"
                  alt="Calender"
                  width={37}
                  height={37}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative ">
                Book a Meeting
              </span>
            </Button>
            <CalendlyPopup
              url="https://calendly.com/alihamid-swiftnine/mutetaxes-discovery-call"
              isOpen={isOpen}
              onClose={() => setIsOpen(false)}
              primaryColor="004eff"
              textColor="1a1a1a"
              backgroundColor="ffffff"
            />
            <div
              onClick={() =>
                window.open(
                  "https://api.whatsapp.com/send?phone=447848102776",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className=" flex items-center gap-2 py-[8px] px-[12px] lg:px-4 lg:py-2 rounded-lg border border-white/50 bg-black/10 shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] cursor-pointer w-max"
            >
              <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-lg overflow-hidden bg-white">
                <Image
                  src="/chat_gif.gif"
                  alt="Chat icon"
                  width={37}
                  height={37}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className=" [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative ">
                Chat with Expert
              </div>
            </div>
          </div>
          <div className="flex lg:flex-row lg:justify-center flex-col items-center mt-[16px] lg:gap-0 gap-[4px]">
            <Badge
              variant="secondary"
              className="bg-transparent border-0 [font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px]"
            >
              ⚡ 100% Money-Back Guarantee
            </Badge>
            <div className="w-px h-4 bg-[#00bc7d] rounded-[30px] lg:block hidden" />
            <Badge
              variant="secondary"
              className="bg-transparent border-0 [font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px]"
            >
              ⚡ Fast Processing
            </Badge>
          </div>
        </div>
        {/* <div className="absolute top-[-32px] right-[10px] flex flex-col gap-[36px] z-20">
          <div className="relative w-[246px] h-[126px]">
            <Image
              src="/footer1.png"
              alt="Footer Frame"
              fill
              className=" object-contain lg:block hidden"
            />
          </div>
          <div className="relative w-[246px] h-[126px] right-[104px]">
            <Image
              src="/footer2.png"
              alt="Footer Frame"
              fill
              className=" object-contain lg:block hidden"
            />
          </div>
          <div className="relative w-[246px] h-[126px] right-[24px]">
            <Image
              src="/footer3.png"
              alt="Footer Frame"
              fill
              className=" object-contain lg:block hidden"
            />
          </div>
        </div> */}
      </div>
      <div className="flex flex-col items-start gap-[56px] w-full max-w-[1032px] mx-auto">
        <div className="flex lg:flex-row lg:gap-0 gap-[24px] flex-col w-full justify-between items-start">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center">
              <Image
                src="/Path10.png"
                alt="Logo"
                width={36.754}
                height={29.431}
              />
              <div className="flex items-center px-1 text-[#FFFFFF] text-[20px] ">
                <span className="font-light">Mute </span>
                <span className="font-bold">Taxes</span>
              </div>
            </div>
            <a className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">
              Communities
            </a>
          </div>
          <div className="flex flex-col gap-[12px]">
            <p className="font-bdo text-white text-[18px] font-semibold leading-[27px]">
              Services
            </p>
            <a className="text-[#878787] cursor-pointer font-bdo text-[16px] font-normal leading-[150%]">
              VAT Registration & Filing
            </a>
            <a className="text-[#878787] cursor-pointer font-bdo text-[16px] font-normal leading-[150%]">
              Corporate Tax Services
            </a>
            <a className="text-[#878787] cursor-pointer font-bdo text-[16px] font-normal leading-[150%]">
              FTA Audit Defense
            </a>
            <a className="text-[#878787] cursor-pointer font-bdo text-[16px] font-normal leading-[150%]">
              Tax Planning
            </a>
          </div>
          <div className="flex flex-col gap-[12px]">
            <p className="font-bdo text-white text-[18px] font-semibold leading-[27px]">
              Company
            </p>
            <a className="cursor-pointer text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">
              About Us
            </a>
            <a className="cursor-pointer text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">
              Pricing
            </a>
          </div>
          <div className="flex flex-col gap-[12px]">
            <p className="font-bdo text-white text-[18px] font-semibold leading-[27px]">
              Get In Touch
            </p>
            <a
              href="mailto:contact@mutetaxes.com"
              className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%] cursor-pointer"
            >
              contact@mutetaxes.com
            </a>

            <a
              onClick={() =>
                window.open(
                  "https://api.whatsapp.com/send?phone=447848102776",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%] cursor-pointer"
            >
              +971 50 123 4567
            </a>
          </div>
        </div>

        <div className="flex lg:flex-row flex-col w-full max-w-[1216px] justify-between items-start mx-auto py-[32px] border-t border-[rgba(255,255,255,0.15)]">
          <div className="flex w-full max-w-[592px] justify-between items-start shrink-0">
            <a
              onClick={() =>
                window.open(
                  "https://www.instagram.com/mutetaxes/",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%] cursor-pointer"
            >
              Instagram
            </a>
            <a
              onClick={() =>
                window.open(
                  "https://x.com/mutetaxes",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%] cursor-pointer"
            >
              Twitter
            </a>
            <a
              onClick={() =>
                window.open(
                  "https://www.facebook.com/people/MuteTaxes/61580890892503/",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%] cursor-pointer"
            >
              Facebook
            </a>
            <a
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/company/mute-taxes/",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%] cursor-pointer"
            >
              LinkeInd
            </a>
          </div>
          <p className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%]">
            MuteTaxes 2026. all Rights Reserved
          </p>
        </div>
      </div>
    </section>
  );
};
