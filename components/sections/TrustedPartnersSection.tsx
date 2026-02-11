import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const servicesData = [
  {
    icon: "/container-9.svg",
    title: "Company Incorporation",
    description:
      "Register your Singapore company with expert guidance. Perfect for locals and foreigners.",
    features: [
      { icon: "/frame-107-5.svg", text: "Fast ACRA registration" },
      { icon: "/frame-107-5.svg", text: "Company constitution" },
      { icon: "/frame-107-5.svg", text: "Name reservation" },
      { icon: "/frame-107-10.svg", text: "Business profile setup" },
      { icon: "/frame-107-2.svg", text: "Share certificates" },
    ],
  },
  {
    icon: "/container-2.svg",
    title: "Corporate Secretary",
    description:
      "Stay compliant with professional secretarial services and annual filings.",
    features: [
      { icon: "/frame-107-5.svg", text: "AGM preparation" },
      { icon: "/frame-107-13.svg", text: "ACRA compliance" },
      { icon: "/frame-107-7.svg", text: "Share management" },
      { icon: "/frame-107-5.svg", text: "Director changes" },
    ],
  },
  {
    icon: "/container-7.svg",
    title: "Accounting & Tax",
    description:
      "Expert bookkeeping, tax filing, and financial management all year round.",
    features: [
      { icon: "/frame-107-5.svg", text: "Monthly bookkeeping" },
      { icon: "/frame-107-5.svg", text: "Tax return filing" },
      { icon: "/frame-107-8.svg", text: "Annual return filing" },
      { icon: "/frame-107-12.svg", text: "GST registration & filing" },
      { icon: "/frame-107-9.svg", text: "Financial statements" },
    ],
  },
  {
    icon: "/container-8.svg",
    title: "Foreigner Incorporation",
    description:
      "Complete remote setup with nominee director and work visa support.",
    features: [
      { icon: "/frame-107-5.svg", text: "100% remote process" },
      { icon: "/frame-107-1.svg", text: "Nominee director included" },
      { icon: "/frame-107-3.svg", text: "Employment pass support" },
      { icon: "/frame-107-4.svg", text: "Local registered address" },
      { icon: "/frame-107-5.svg", text: "Banking assistance" },
    ],
  },
  {
    icon: "/container-1.svg",
    title: "Business Banking",
    description:
      "Open your corporate bank account with our trusted banking partners.",
    features: [
      { icon: "/frame-107-5.svg", text: "Multi-currency accounts" },
      { icon: "/frame-107-5.svg", text: "No minimum balance" },
      { icon: "/frame-107-5.svg", text: "Online banking access" },
      { icon: "/frame-107-5.svg", text: "International transfers" },
      { icon: "/frame-107-5.svg", text: "Airwallex Partner Bank" },
    ],
  },
  {
    icon: "/container.svg",
    title: "Registered Address",
    description: "Professional Singapore address with digital mail handling.",
    features: [
      { icon: "/frame-107-5.svg", text: "CBD business address" },
      { icon: "/frame-107.svg", text: "Mail scanning service" },
      { icon: "/frame-107-5.svg", text: "Digital mailroom access" },
      { icon: "/frame-107-5.svg", text: "ACRA compliant" },
      { icon: "/frame-107-5.svg", text: "Privacy protection" },
    ],
  },
];

export const TrustedPartnersSection = () => {
  return (
    <section className="flex flex-col w-full max-w-[1152px] mx-auto items-start gap-[37px] py-12 px-4">
      <header className="flex flex-col items-center gap-[22px] w-full">
        <Badge
          variant="outline"
          className="bg-[#1635ff0f] border-[#1635ff33] text-[#1635ff] px-4 py-2 rounded-full [font-family:'Poppins',Helvetica] font-medium text-sm"
        >
          Our Services
        </Badge>

        <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-3xl md:text-4xl lg:text-5xl text-center tracking-[0] leading-tight lg:leading-9">
          Everything You Need to Succeed
        </h2>

        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-base lg:text-lg text-center tracking-[0] leading-6 max-w-[670px]">
          Complete business solutions from incorporation to ongoing compliance
          and growth support.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {servicesData.map((service, index) => (
          <Card
            key={index}
            className="bg-[#ffffffcc] border-[#1635ff4c] rounded-[20px] overflow-hidden"
          >
            <CardContent className="flex flex-col gap-6 p-[33px]">
              <Image
                className="h-12 w-12 object-contain"
                alt={service.title}
                src={service.icon}
                width={48}
                height={48}
              />

              <div className="flex flex-col gap-3">
                <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-lg tracking-[0] leading-[27px]">
                  {service.title}
                </h3>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-sm tracking-[0] leading-[22.8px]">
                  {service.description}
                </p>

                <ul className="flex flex-col gap-4">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2.5">
                      <Image
                        className="flex-shrink-0 w-5 h-5"
                        alt="Check"
                        src={feature.icon}
                        width={20}
                        height={20}
                      />
                      <span className="[font-family:'Poppins',Helvetica] font-medium text-black text-sm tracking-[0] leading-[22.4px]">
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
