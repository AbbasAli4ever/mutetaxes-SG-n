"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";
import NumberFlow from "@number-flow/react";

export const HeroSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [animateNumbers, setAnimateNumbers] = useState(false);

  useEffect(() => {
    setAnimateNumbers(true);

    const interval = setInterval(() => {
      setAnimateNumbers(false);
      setTimeout(() => {
        setAnimateNumbers(true);
      }, 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex max-sm:h-screen items-center justify-center w-full min-h-screen bg-[#014FFF] overflow-hidden lg:pt-24 pt-0">
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        alt="Background"
        src="/Bg.svg"
      />
      <img
        className="absolute bottom-0 object-cover hidden md:block"
        alt="Hong Kong Skyline"
        src="/skyline.png"
      />
      <div className="absolute h-full w-full max-w-[1440px]">
        {/* Outer right card */}
        <Image
          className="absolute bottom-0 right-[5px] z-10 sm:bottom-[40px] sm:right-[40px] md:bottom-[50px] md:right-[80px] lg:bottom-[60px] lg:right-[131px] animate-float-slow w-[120px] sm:w-[160px] md:w-[200px] lg:w-[284px] h-auto"
          src="/card3.svg"
          alt="card3"
          width={283.76}
          height={221.16}
        />
        {/* Inner right card */}
        <Image
          className="absolute bottom-[35px] z-0 right-[75px] sm:bottom-[80px] sm:right-[140px] md:bottom-[100px] md:right-[200px] lg:bottom-[119px] lg:right-[322px] animate-float-slow-reverse w-[90px] sm:w-[110px] md:w-[140px] lg:w-[184px] h-auto"
          src="/card4.svg"
          alt="card4"
          width={183.76}
          height={221.16}
        />
        {/* Inner left card */}
        <Image
          className="absolute bottom-[35px] z-0 left-[75px] sm:bottom-[80px] sm:left-[140px] md:bottom-[100px] md:left-[200px] lg:bottom-[124px] lg:left-[328px] animate-float-slow w-[90px] sm:w-[110px] md:w-[140px] lg:w-[184px] h-auto"
          src="/card2.svg"
          alt="card2"
          width={183.76}
          height={221.16}
        />
        {/* Outer left card */}
        <Image
          className="absolute bottom-0 left-[5px] sm:bottom-[40px] sm:left-[40px] md:bottom-[50px] md:left-[80px] lg:bottom-[68px] lg:left-[130px] animate-float-slow-reverse w-[120px] sm:w-[160px] md:w-[200px] lg:w-[284px] h-auto"
          src="/card1.svg"
          alt="card1"
          width={283.76}
          height={221.16}
        />
      </div>

      {/* Hero Content */}
      <div className="relative flex flex-col items-center lg:pt-[95px] pt-0 px-4 pb-30 lg:pb-72 ">
        <div className="flex flex-wrap justify-center items-center px-3 py-[4px] lg:py-[8px] pb-[4px] gap-2 rounded-[40px] border border-[#FFFFFF2B] [border-image:radial-gradient(circle,#FFFFFF_0%,#FFFFFF2B_40%,#FFFFFF00_100%)_1] bg-[#FFFFFF3B] ">
          <div className="w-[20px] h-[20px] lg:w-[34px] lg:h-[34px] rounded-full border border-white overflow-hidden bg-gray-200 relative ">
            <Image
              src="/Ellipse 3.svg"
              alt="Avatar"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
          <div className="w-[20px] h-[20px] lg:w-[34px] lg:h-[34px] rounded-full border border-white overflow-hidden bg-gray-200 relative -ml-[22px]">
            <Image
              src="/Ellipse 4.svg"
              alt="Avatar"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
          <div className="w-[20px] h-[20px] lg:w-[34px] lg:h-[34px] rounded-full border border-white overflow-hidden bg-gray-200 relative -ml-[22px]">
            <Image
              src="/Ellipse 5.svg"
              alt="Avatar"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
          <div className="text-white font-poppins text-[14px] sm:text-[16px] font-semibold leading-snug mt-0 tabular-nums">
            <span className="inline-block min-w-[5ch] text-right tabular-nums">
              <NumberFlow
                value={animateNumbers ? 1500 : 0}
                format={{ notation: "standard" }}
                willChange
                transformTiming={{ duration: 1000 }}
                spinTiming={{ duration: 1600 }}
                opacityTiming={{ duration: 350 }}
              />
            </span>
            <span>+ Founders Trust Us</span>
          </div>
        </div>
        <div className="lg:mt-[32px] mt-[10px]">
          <h1 className="text-center  [font-family:'Bricolage_Grotesque',Helvetica] max-sm:text-3xl text-4xl lg:text-[69.158px] lg:leading-[66.996px] font-extrabold font-bricolag">
            <span className="text-[#FFFFFF]">
              Build, Scale, Grow Fast.
              <br /> We’ll Keep Your Business
              <br /> Running Smoothly{" "}
            </span>
          </h1>
          <p className="text-[#EBF2FF] text-center font-poppins text-[16px] lg:text-[22.77px] font-medium leading-snug sm:leading-normal mt-4 sm:mt-6">
            From company incorporation to accounting, banking, and compliance,
            <br className="hidden sm:block" /> we handle everything so you can
            focus on building your dream business.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-4 lg:mt-10 mt-4 w-auto">
          <Button
            onClick={() => setIsOpen(true)}
            className="px-[18px] py-[27.5px] shadow-[0px_7px_14px_#0000005e] rounded-[8px]  bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] relative overflow-hidden hover:opacity-90"
          >
            <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#e8ebff] rounded-[124px/37px] blur-[17px]" />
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
            <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative z-10">
              Book a Meeting
            </span>
          </Button>
          {/* Calendly Popup */}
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
            className="z-10 flex items-center gap-2 py-[8px] px-[12px] lg:px-4 lg:py-2 rounded-lg border border-[#FFFFFF47] bg-[linear-gradient(148deg,#97B7FF4D_4.55%,#1635FF4D_136.08%)] cursor-pointer w-max"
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
            <div className=" [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative z-10">
              Chat with Expert
            </div>
          </div>
        </div>
        <div className="mt-[22px] flex flex-col items-center text-[#5FF] font-inter text-[12px] lg:text-[13px] font-medium leading-[14px] lg:leading-[15px]">
          <div className="flex lg:flex-row flex-col items-center justify-center gap-3">
            <span>💳 Flexible Payment Options</span>
            <div className="w-px h-4 bg-[#00bc7d] rounded-[30px] lg:block hidden" />
            <span>⚡ Fast Processing</span>
          </div>
          <div className="lg:mt-2 text-center mt-[12px]">
            <span>🔒 Singapore&apos;s Most Trusted Tax Compliance Service</span>
          </div>
        </div>
      </div>
    </section>
  );
};
