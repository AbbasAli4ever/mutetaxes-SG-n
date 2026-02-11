import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const pricingPlans = [
  {
    id: "full-protection",
    title: "Full Protection",
    description: "Complete tax compliance for growing businesses",
    price: "6,999",
    currency: "AED",
    period: "/Year",
    icon: "/frame-121.svg",
    buttonText: "Add To Cart",
    buttonVariant: "default" as const,
    isPopular: true,
    headerGradient:
      " radial-gradient(ellipse 57.49% 178.37% at 99.90% -17.79%, #00FFFF 11%, #1635FF 25%, white 49%)",
    borderGradient:
      "linear-gradient(49deg, rgba(178,248,194,1) 0%, rgba(178,248,194,0) 100%)",
    features: [
      { text: "Everything in Basic", icon: "/frame-107-5.svg" },
      {
        text: "Corporate Tax Registration & Filing",
        icon: "/frame-107-5.svg",
      },
      { text: "Monthly VAT Filing", icon: "/frame-107-5.svg" },
      { text: "FTA Audit Support (up to 10 hours)", icon: "/frame-107-5.svg" },
      { text: "Dedicated Tax Advisor", icon: "/frame-107-5.svg" },
    ],
  },
  {
    id: "premium-advisory",
    title: "Premium Advisory",
    description: "Maximum support for complex businesses Starting at",
    price: "14,999",
    currency: "AED",
    period: "/Year",
    icon: "/frame-121-1.svg",
    buttonText: "For AED 10M+ Revenue",
    buttonVariant: "secondary" as const,
    isPopular: false,
    headerGradient: "white",
    borderGradient:
      "linear-gradient(235deg, rgba(178,248,194,1) 0%, rgba(178,248,194,0) 100%)",
    features: [
      { text: "Everything in Full Protection", icon: "/frame-107-5.svg" },
      { text: "Unlimited FTA Audit Defense", icon: "/frame-107-5.svg" },
      { text: "Advanced Tax Optimization", icon: "/frame-107-5.svg" },
      { text: "Freezone Tax Structuring", icon: "/frame-107-5.svg" },
      { text: "Senior Tax Partner Access", icon: "/frame-107-5.svg" },
    ],
  },
];

export const FeaturesOverviewSection = () => {
  return (
    <section className="relative w-full bg-[#004eff] overflow-hidden py-16">
      <Image
        className="absolute right-[-120px] bottom-[-152px] w-[1767px] h-[709px]"
        alt="Ellipse"
        src="/ellipse-2.svg"
        width={1767}
        height={709}
      />

      <Image
        className="absolute left-0 top-0 w-full h-full object-cover"
        alt="Group"
        src="/group-691314581-1.png"
        width={1920}
        height={1080}
      />

      <div className="relative z-10 container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col items-center gap-6 mb-12">
          <Badge
            variant="outline"
            className="bg-[#ffc2c2] border-[#ff000080] text-[#ff2d2d] px-6 py-2 rounded-full text-sm font-medium"
          >
            🔥 Prices Increase January 15 • Lock in current pricing
          </Badge>

          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-3xl md:text-4xl lg:text-5xl leading-tight">
              Choose Your Tax Service Level
            </h2>
            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-base lg:text-lg max-w-2xl">
              Professional tax compliance packages for every business size
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {pricingPlans.map((plan) => (
            <div key={plan.id} className="relative flex flex-col gap-5">
              <Card
                className="rounded-2xl border-none p-4"
                style={{ background: plan.headerGradient }}
              >
                <CardContent className="flex items-start gap-2.5 p-0">
                  <Image
                    className="flex-shrink-0"
                    alt={plan.title}
                    src={plan.icon}
                    width={48}
                    height={48}
                  />
                  <div className="flex flex-col gap-2.5 flex-1">
                    <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-black text-xl">
                      {plan.title}
                    </h3>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-black text-base w-[70%] opacity-60">
                      {plan.description}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="rounded-2xl bg-white border-none relative before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-2xl before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
                style={{
                  ["--border-gradient" as string]: plan.borderGradient,
                }}
              >
                <CardContent className="flex flex-col gap-8 p-4 md:p-5">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-baseline gap-2">
                      <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#100d3c] text-base">
                        {plan.currency}
                      </span>
                      <span className="[font-family:'Poppins',Helvetica] font-bold text-[#100d3c] text-4xl">
                        {plan.price}
                      </span>
                      <span className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-base opacity-60">
                        {plan.period}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-5">
                    <Button
                      className={`w-full rounded-xl [font-family:'Poppins',Helvetica] font-semibold text-sm ${
                        plan.buttonVariant === "default"
                          ? "bg-[#1635ff] hover:bg-[#1635ff]/90 text-white"
                          : "bg-[#cccccc] hover:bg-[#cccccc]/90 text-[#100d3c]"
                      }`}
                    >
                      {plan.buttonText}
                    </Button>

                    <div className="flex flex-col gap-3.5">
                      <h4
                        className={`[font-family:'Inter',Helvetica] font-semibold text-base ${
                          plan.buttonVariant === "default"
                            ? "text-white"
                            : "text-[#100d3c]"
                        }`}
                      >
                        Features
                      </h4>

                      <div className="flex flex-col gap-4">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2.5">
                            <Image
                              className="flex-shrink-0"
                              alt="Feature icon"
                              src={feature.icon}
                              width={20}
                              height={20}
                            />
                            <p className="[font-family:'Poppins',Helvetica] font-medium text-[#100d3c] text-sm leading-[22.4px] flex-1">
                              {feature.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {plan.isPopular && (
                <Badge
                  variant="outline"
                  className="absolute -top-3 right-0 bg-[#00ffff] border-white border-[3px] text-black px-3 py-1 rounded-full [font-family:'Poppins',Helvetica] font-medium text-base "
                >
                  Most Popular
                </Badge>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Badge
            variant="outline"
            className="bg-[#ffefd7] border-[#ffa827] text-[#ffa827] px-6 py-2 rounded-full text-sm font-medium text-center max-w-2xl"
          >
            🎁 BONUS: Book Today, Get Free Tax Health Assessment (AED 1,500
            Value)
          </Badge>
        </div>
      </div>
    </section>
  );
};
