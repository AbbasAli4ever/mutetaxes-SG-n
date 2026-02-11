import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { CalendlyPopup } from "../CalendlyPopup";
import { useState } from "react";

const features = [
  {
    icon: "/ent-1.svg",
    title: "Lightning Fast Setup",
    description:
      "Our streamlined process gets your company registered quickly and smoothly, no delays, no hassles.",
  },
  {
    icon: "/ent-2.svg",
    title: "Transparent Pricing",
    description:
      "No hidden fees, no surprises. What you see is what you pay. All government fees and services included upfront.",
  },
  {
    icon: "/ent-3.svg",
    title: "Expert Guidance",
    description:
      "ACRA-registered agents and ISCA-certified accountants guide you through every step. Get answers instantly via live chat.",
  },
  {
    icon: "/ent-4.svg",
    title: "All-in-One Platform",
    description:
      "Manage incorporation, accounting, compliance, and more from one dashboard. Everything you need in one place.",
  },
];

export const TaxServiceLevelSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className="flex flex-col lg:h-screen justify-center w-full max-w-[1152px] mx-auto items-center gap-8 lg:gap-[42px] px-4 py-12 lg:py-8">
      <header className="flex flex-col items-center gap-6 w-full">
        <Badge
          variant="outline"
          className="bg-[#1635ff0f] border-[#1635ff33] text-[#1635ff] [font-family:'Poppins',Helvetica] font-medium text-sm px-5 py-2 rounded-full"
        >
          WHAT YOU&#39;RE GETTING
        </Badge>

        <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-3xl md:text-4xl lg:text-5xl text-center leading-tight max-w-[810px]">
          Why 1500+ Entrepreneurs Trust Us
        </h2>
      </header>

      <div className="flex items-center justify-center gap-[15px] w-full flex-wrap lg:flex-nowrap">
        <div className="flex flex-col gap-3 w-full max-w-full lg:max-w-[306px] order-2 lg:order-1">
          {features.slice(0, 2).map((feature, index) => (
            <Card
              key={`feature-left-${index}`}
              className="bg-[#ffffff99] border-[#6e6eff33] rounded-2xl h-[220px]"
            >
              <CardContent className="flex flex-col items-start gap-4 pt-[25px] pb-1 px-[25px]">
                <div>
                  <Image
                    className="w-full h-10 object-contain"
                    alt={`${feature.title} icon`}
                    src={feature.icon}
                    width={40}
                    height={40}
                  />
                </div>

                <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-[#100d3c] text-lg leading-[27px]">
                  {feature.title}
                </h3>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-sm leading-[18.8px]">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Image
          className="w-full max-w-[452px] h-auto aspect-[452/462] rounded-[17px] border-[5px] border-[#ffffff4a] object-cover order-1 lg:order-2"
          alt="Entrepreneur working on laptop"
          src="/working.jpg"
          width={452}
          height={462}
        />

        <div className="flex flex-col gap-3 w-full max-w-full lg:max-w-[306px] order-3">
          {features.slice(2, 4).map((feature, index) => (
            <Card
              key={`feature-left-${index}`}
              className="bg-[#ffffff99] border-[#6e6eff33] rounded-2xl h-[220px]"
            >
              <CardContent className="flex flex-col items-start gap-4 pt-[25px] pb-1 px-[25px]">
                <div>
                  <Image
                    className="w-full h-10 object-contain"
                    alt={`${feature.title} icon`}
                    src={feature.icon}
                    width={40}
                    height={40}
                  />
                </div>

                <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-[#100d3c] text-lg leading-[27px]">
                  {feature.title}
                </h3>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-sm leading-[18.8px]">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* <div className="flex items-center gap-4 flex-wrap justify-center">
        <Button className="relative overflow-hidden rounded-lg border border-[#ffffff47] bg-[linear-gradient(148deg,rgba(151,183,255,1)_0%,rgba(22,53,255,1)_100%),linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(10,34,190,1)_100%)] px-[11px] py-2 h-auto">
          <div className="bg-[#e8ebff] absolute top-[-62px] left-[-13px] w-[248px] h-[74px] rounded-[124px/37px] blur-[17px]" />

          <Image
            className="relative w-[37px] h-[37px]"
            alt="Book a meeting icon"
            src="/rectangle-5-6.png"
            width={37}
            height={37}
          />

          <span className="relative [font-family:'Poppins',Helvetica] font-semibold text-white text-xl">
            Book a Meeting
          </span>
        </Button>

        <Button
          variant="outline"
          className="rounded-lg border-[#1635ff] bg-[linear-gradient(150deg,rgba(151,183,255,0.3)_0%,rgba(22,53,255,0.3)_100%)] px-[11px] py-2 h-auto hover:bg-[linear-gradient(150deg,rgba(151,183,255,0.4)_0%,rgba(22,53,255,0.4)_100%)]"
        >
          <Image
            className="w-[37px] h-[37px]"
            alt="Chat with expert icon"
            src="/rectangle-5-7.png"
            width={37}
            height={37}
          />

          <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1635ff] text-xl">
            Chat with Expert
          </span>
        </Button>
      </div> */}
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
          className="z-10 flex items-center gap-2 py-[8px] px-[12px] lg:px-4 lg:py-2 rounded-lg border border-[#1635FF] bg-[linear-gradient(148deg,#97B7FF4D_4.55%,#1635FF4D_136.08%)] cursor-pointer w-max"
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
          <div className=" [font-family:'Poppins',Helvetica] font-semibold text-[#1635FF] text-xl tracking-[0] leading-[normal] relative z-10">
            Chat with Expert
          </div>
        </div>
      </div>
    </section>
  );
};
