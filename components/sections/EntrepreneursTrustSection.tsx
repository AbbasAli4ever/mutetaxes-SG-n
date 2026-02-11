// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import Image from "next/image";

// const testimonials = [
//   {
//     rating: "/star-icon.svg",
//     quote:
//       "The entire process was incredibly smooth. They incorporated my company in just 3 days and helped me open a business account remotely. Highly recommend!",
//     name: "Mikaela Anasya",
//     title: "Founder MarketSavy",
//   },
//   {
//     rating: "/star-icon.svg",
//     quote:
//       "As a foreigner, I was worried about the complexity. But their team made everything easy. The nominee director service was perfect, and I got my Employment Pass approved quickly.",
//     name: "Nicholas Jono",
//     title: "Founder TeamTalk",
//   },
//   {
//     rating: "/star-icon.svg",
//     quote:
//       "Best investment for my business. Their accounting team handles everything, from bookkeeping to tax filing. I can finally focus on growing my company instead of paperwork.",
//     name: "Niana Joana",
//     title: "Founder Selfast",
//   },
// ];

// export const EntrepreneursTrustSection = () => {
//   return (
//     <section className="relative w-full flex items-center justify-center py-20 overflow-hidden">
//       <div className="flex flex-col items-center justify-center gap-16 w-full max-w-[1280px] px-20">
//         <header className="relative w-full flex items-start justify-between">
//           <div className="flex flex-col items-start gap-6">
//             <Badge
//               variant="outline"
//               className="bg-[#1635ff0f] border-[#1635ff33] text-[#1635ff] rounded-[50px] px-6 py-2 h-[38px] font-medium text-sm [font-family:'Poppins',Helvetica]"
//             >
//               SUCCESS STORIES
//             </Badge>

//             <h2 className="w-[487px] [font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-5xl tracking-[0] leading-[55.7px]">
//               Loved by Thousands of Founders
//             </h2>
//           </div>

//           <p className="w-[359px] [font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-lg tracking-[0] leading-[27px] mt-[98px]">
//             See what our customers say about their experience with us.
//           </p>
//         </header>

//         <div className="flex gap-8 items-start w-full">
//           {testimonials.map((testimonial, index) => (
//             <Card
//               key={`testimonial-${index}`}
//               className="flex-1 bg-white rounded-[20px] border border-[#edeef7]"
//             >
//               <CardContent className="flex flex-col items-start justify-center gap-6 p-8">
//                 <div className="flex flex-col gap-4 w-full">
//                   <Image
//                     className="flex-shrink-0"
//                     alt="Star rating"
//                     src={testimonial.rating}
//                     width={100}
//                     height={20}
//                   />

//                   <p className="[font-family:'Poppins',Helvetica] font-light text-[#100d3c] text-xl tracking-[0] leading-[30px]">
//                     &quot;{testimonial.quote}&quot;
//                   </p>
//                 </div>

//                 <div className="flex flex-col gap-1">
//                   <h3 className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-[21px] tracking-[0] leading-[25.2px]">
//                     {testimonial.name}
//                   </h3>

//                   <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c99] text-sm tracking-[0] leading-[21px]">
//                     {testimonial.title}
//                   </p>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>

//         <Image
//           className="flex-shrink-0"
//           alt="Arrow"
//           src="/arrow.svg"
//           width={100}
//           height={24}
//         />
//       </div>
//     </section>
//   );
// };
"use client";
import { useState } from "react";
import Image from "next/image";
import { useEffect } from "react";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

const testimonials = [
  {
    name: "Mikaela Anasya",
    title: "Founder, MarketSavy",
    quote:
      "“The entire process was incredibly smooth. They incorporated my company in just 3 days and helped me open a business account remotely. Highly recommend!”",
  },
  {
    name: "Nicholas Jono",
    title: "Founder, TeamTalk",
    quote:
      "“As a foreigner, I was worried about the complexity. But their team made everything easy. The nominee director service was perfect, and I got my Employment Pass approved quickly.”",
  },
  {
    name: "Niana Joana",
    title: "Founder, Selfast",
    quote:
      "“Best investment for my business. Their accounting team handles everything, from bookkeeping to tax filing. I can finally focus on growing my company instead of paperwork.”",
  },
  {
    name: "Mikaela Anasya",
    title: "Founder, MarketSavy",
    quote:
      "“The entire process was incredibly smooth. They incorporated my company in just 3 days and helped me open a business account remotely. Highly recommend!”",
  },
  {
    name: "Nicholas Jono",
    title: "Founder, TeamTalk",
    quote:
      "“As a foreigner, I was worried about the complexity. But their team made everything easy. The nominee director service was perfect, and I got my Employment Pass approved quickly.”",
  },
  {
    name: "Niana Joana",
    title: "Founder, Selfast",
    quote:
      "“Best investment for my business. Their accounting team handles everything, from bookkeeping to tax filing. I can finally focus on growing my company instead of paperwork.”",
  },
];

export const EntrepreneursTrustSection = () => {
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const update = () => {
      setVisibleCards(window.innerWidth < 1024 ? 1 : 3);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = testimonials.length - 1;

  const [index, setIndex] = useState(0);
  const next = () => {
    setIndex((current) => (current >= maxIndex ? 0 : current + 1));
  };

  const prev = () => {
    setIndex((current) => (current <= 0 ? maxIndex : current - 1));
  };

  return (
    <section className="w-full flex items-center justify-center pt-16 lg:pt-32 py-10 lg:h-screen">
      <div className="flex flex-col items-center justify-center gap-8 lg:gap-16 w-full ">
        <header className="relative w-full flex flex-col lg:flex-row gap-6 lg:px-20 px-[30px] max-w-[1347px]">
          <div className="flex flex-col lg:items-start items-center gap-6 ">
            <Badge
              variant="outline"
              className="bg-[#1635ff33] border-[#1635ff] text-[#1635ff] rounded-[50px] p-2 h-[38px] w-[147px] flex items-center justify-center"
            >
              <span className=" [font-family:'Poppins',Helvetica]  font-medium text-[12px] lg:text-sm">
                SUCCESS STORIES
              </span>
            </Badge>

            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-4xl lg:text-5xl lg:leading-[55.7px]">
              Loved by Thousands<br className="lg:block hidden"></br> of
              Founders
            </h2>
          </div>

          <p className="lg:ml-auto lg:w-[359px] lg:mt-[120px] [font-family:'Poppins',Helvetica] font-normal items-end  text-[#100d3c] text-[16px] lg:text-lg lg:leading-[27px]">
            See what our customers say about their <br /> experience with us.
          </p>
        </header>
        <div className="w-full overflow-hidden px-0">
          <div
            className="flex flex-row lg:gap-8 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${index * (100 / visibleCards)}%)`,
            }}
          >
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="min-w-full lg:min-w-[calc(100%/3)] bg-white rounded-[20px] border border-[#edeef7]"
              >
                <CardContent className="flex flex-col items-start justify-center gap-6 p-8">
                  <div className="flex flex-col gap-4 w-full">
                    <div className="flex-[0_0_auto]">
                      <Image
                        alt="Star icon"
                        src="/star-icon.svg"
                        width={100}
                        height={20}
                      />
                    </div>

                    <p className="[font-family:'Poppins',Helvetica] font-light text-[#100d3c] text-xl leading-[30px] whitespace-pre-line">
                      {testimonial.quote}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-[21px] leading-[25.2px]">
                      {testimonial.name}
                    </div>

                    <div className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c99] text-sm leading-[21px]">
                      {testimonial.title}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex items-center gap-8 justify-center pt-[64px]">
            {/* LEFT */}
            <button
              onClick={prev}
              className="flex w-12 h-12 p-1 items-center justify-center rounded-full border-4 border-[#F8F7FC]
              bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%)]"
            >
              <Image src="/ArrowLeft.png" alt="prev" width={24} height={24} />
            </button>

            {/* DOTS */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, i) =>
                i === index ? (
                  <div
                    key={i}
                    className="w-8 h-2 rounded-[99px] bg-[#1635FF]"
                  />
                ) : (
                  <div
                    key={i}
                    className="w-[6px] h-[6px] rounded-full bg-[#EDEEF7]"
                  />
                ),
              )}
            </div>

            {/* RIGHT */}
            <button
              onClick={next}
              className="flex w-12 h-12 p-1 items-center justify-center rounded-full border-4 border-[#F8F7FC]
              bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%)]"
            >
              <Image src="/ArrowRight.png" alt="next" width={24} height={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
