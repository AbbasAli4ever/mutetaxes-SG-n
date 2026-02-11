import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const certifications = [
  {
    image: "/image-1.png",
    imageWidth: 93,
    imageHeight: 40,
    text: "ACRA Registered Filing Agent",
    imageClass: "h-[40px] w-[93px] object-cover",
  },
  {
    image: "/image-1-1.png",
    imageWidth: 93,
    imageHeight: 40,
    text: "ISCA Certified Accountants",
    imageClass: "h-[40px] w-[93px] object-cover",
  },
  {
    image: "/image-1-2.png",
    imageWidth: 90,
    imageHeight: 40,
    text: "ISCA Certified Accountants",
    imageClass: "h-[40px] w-[40px] object-cover",
  },
];

export const KeyBusinessMetricsSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-6 py-8 px-4 relative">
      <div className="flex flex-col items-center gap-3 max-w-[479px] w-full">
        <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-medium text-black text-[25px] text-center tracking-[0] leading-6">
          Trusted by thousands of entrepreneurs. Regulated and certified.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-[1152px]">
        {certifications.map((cert, index) => (
          <Card
            key={index}
            className="relative flex flex-col items-start gap-2 pt-5 pb-px px-[33px] bg-[#ffffff66] rounded-[14px] overflow-hidden border border-solid border-[#ffffff4c] shadow-[0px_14px_14px_#7588ff1a] h-[143px]"
          >
            <div className="absolute top-[82px] left-[93px] w-[168px] h-[168px] bg-[#1635ff] rounded-[84px] blur-[82px]" />
            <div className="absolute top-[117px] left-32 w-[98px] h-[98px] bg-white rounded-[49px] blur-[82px]" />

            <CardContent className="relative z-10 p-0 flex flex-col gap-2 w-full">
              <Image
                className={cert.imageClass}
                alt="Certification badge"
                src={cert.image}
                width={cert.imageWidth}
                height={cert.imageHeight}
              />
              <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-base tracking-[0] leading-5">
                {cert.text}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
