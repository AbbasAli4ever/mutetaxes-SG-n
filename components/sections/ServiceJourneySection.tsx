import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
import { CalendlyPopup } from "../CalendlyPopup";

const journeySteps = [
  {
    number: "1",
    title: "Choose Your Package",
    description:
      "Select the perfect plan for your business needs. We offer packages for locals, foreigners, and full-service options.",
    leftPosition: "left-0",
    topPosition: "top-0.5",
  },
  {
    number: "2",
    title: "Submit Documents",
    description:
      "Upload your documents through our secure portal. Our team reviews and handles all paperwork for you",
    leftPosition: "left-[calc(50.00%_-_327px)]",
    topPosition: "top-px",
  },
  {
    number: "3",
    title: "We Handle ACRA",
    description:
      "We file your incorporation with ACRA and handle all government requirements. You'll get updates in real-time.",
    leftPosition: "left-[calc(50.00%_-_1px)]",
    topPosition: "top-0",
  },
  {
    number: "4",
    title: "Start Trading",
    description:
      "Receive your certificate, open your bank account, and start doing business. We support you every step.",
    leftPosition: "left-[calc(50.00%_+_325px)]",
    topPosition: "top-0",
  },
];

const ctaButtons = [
  {
    text: "Book a Meeting",
    icon: "/rectangle-5-2.png",
    variant: "primary" as const,
  },
  {
    text: "Chat with Expert",
    icon: "/rectangle-5-3.png",
    variant: "secondary" as const,
  },
];

const trustBadges = ["⚡ 100% Money-Back Guarantee", "⚡ Fast Processing"];

export const ServiceJourneySection = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className="relative w-full bg-[#004eff] overflow-hidden py-16">
      <Image
        className="absolute right-[-657px] bottom-[-270px] w-[2946px] h-[945px]"
        alt="Ellipse"
        src="/ellipse-2-1.svg"
        width={2946}
        height={945}
      />

      <Image
        className="absolute -top-28 left-[349px] w-[1242px] h-[766px] z-0 opacity-70  "
        alt="Group"
        src="/group-691314581.png"
        width={1242}
        height={766}
      />

      <div className="relative max-w-[1246px] mx-auto px-4 flex flex-col items-center">
        <div className="flex flex-col items-center gap-[18px] mb-10 lg:mb-20">
          <div className="relative w-full flex justify-center">
            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-3xl md:text-4xl lg:text-5xl text-center tracking-[0] leading-tight lg:leading-[56px]">
              <span className="text-white">
                Your Journey to
                <br />
                Business{" "}
              </span>
              <span className="text-[#00ffff]">Success</span>
            </h2>
          </div>

          <p className="max-w-[510px] [font-family:'Poppins',Helvetica] font-normal text-[#ffffffb2] text-base lg:text-lg text-center tracking-[0] leading-6">
            Simple, fast, and completely online. Get your company up and running
            in 4 easy steps.
          </p>
        </div>

        {/* Desktop: Horizontal steps layout */}
        <div className="relative w-full max-w-[1246px] h-[189.62px] mb-[91.4px] hidden lg:block">
          <Image
            className="absolute top-6 left-[calc(50.00%_-_502px)] w-[984px] h-px object-cover"
            alt="Line"
            src="/line.svg"
            width={984}
            height={1}
          />

          {journeySteps.map((step, index) => (
            <div
              key={`step-${index}`}
              className={`absolute ${step.topPosition} ${step.leftPosition} w-[298px] h-[170px] flex flex-col items-center gap-6`}
            >
              <div className="relative w-12 h-12">
                <div className="flex w-[60px] h-[60px] items-center justify-center gap-1 relative -top-1.5 -left-1.5 rounded-[100px] border-[6px] border-solid border-[#ffffff57] bg-[]">
                  <div className="absolute h-12 w-12 rounded-[100px] bg-[#00FFFF]"></div>
                  <span className="absolute [font-family:'Poppins',Helvetica] font-bold text-[#100d3c] text-base tracking-[-0.64px] leading-6">
                    {step.number}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 w-full">
                <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-white text-lg text-center tracking-[0] leading-[22px]">
                  {step.title}
                </h3>

                <p className="w-[298px] [font-family:'Poppins',Helvetica] font-normal text-[#ffffffe6] text-base text-center tracking-[-0.64px] leading-5">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Vertical steps layout */}
        <div className="flex flex-col gap-8 w-full mb-10 lg:hidden">
          {journeySteps.map((step, index) => (
            <div
              key={`step-mobile-${index}`}
              className="flex items-start gap-4"
            >
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="flex w-[48px] h-[48px] items-center justify-center rounded-full border-[4px] border-[#ffffff57] relative">
                  <div className="absolute h-9 w-9 rounded-full bg-[#00FFFF]"></div>
                  <span className="relative [font-family:'Poppins',Helvetica] font-bold text-[#100d3c] text-sm">
                    {step.number}
                  </span>
                </div>
                {index < journeySteps.length - 1 && (
                  <div className="w-px h-full min-h-[40px] bg-[#ffffff57] mt-2"></div>
                )}
              </div>
              <div className="flex flex-col gap-2 pt-1">
                <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-white text-lg leading-[22px]">
                  {step.title}
                </h3>
                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#ffffffe6] text-sm leading-5">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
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
        {/* <div className="flex items-center gap-4 mb-[29px]">
          {ctaButtons.map((button, index) => (
            <Button
              key={`cta-${index}`}
              className={`inline-flex items-center justify-center gap-2.5 px-[11px] py-2 rounded-lg border border-solid border-[#ffffff47] ${
                button.variant === "primary"
                  ? "overflow-hidden bg-[linear-gradient(148deg,rgba(151,183,255,1)_0%,rgba(22,53,255,1)_100%),linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(10,34,190,1)_100%)] relative"
                  : "bg-[linear-gradient(150deg,rgba(151,183,255,0.3)_0%,rgba(22,53,255,0.3)_100%)]"
              }`}
            >
              {button.variant === "primary" && (
                <div className="bg-[#e8ebff] absolute top-[-62px] left-[-13px] w-[248px] h-[74px] rounded-[124px/37px] blur-[17px]" />
              )}
              <Image
                className="relative w-[37px] h-[37px]"
                alt="Icon"
                src={button.icon}
                width={37}
                height={37}
              />
              <span className="relative [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
                {button.text}
              </span>
            </Button>
          ))}
        </div> */}

        <div className="flex items-center pt-4 gap-2">
          {trustBadges.map((badge, index) => (
            <div
              key={`badge-wrapper-${index}`}
              className="flex items-center gap-2"
            >
              <Badge
                variant="outline"
                className="[font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px] bg-transparent border-none"
              >
                {badge}
              </Badge>
              {index < trustBadges.length - 1 && (
                <div className="w-px h-4 bg-[#00bc7d] rounded-[30px]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
