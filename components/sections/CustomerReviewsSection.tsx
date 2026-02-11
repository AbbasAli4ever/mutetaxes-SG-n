"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqLink {
  text: string;
  url: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  links?: FaqLink[];
}

const faqData: FaqItem[] = [
  {
    id: "item-1",
    question: "How do I incorporate my business in Singapore?",
    answer: `Step 1: Get your company name approved
The first step to registering a company in Singapore is to reserve your company name via ACRA's online business filing portal, Bizfile+. Check your company name is available before you do this by using the business entity search tab on the ACRA website. To avoid any disputes in the future, your company name cannot be identical to an existing name or trademark.
When you submit a name application, you will need to specify your business activities by selecting the most relevant Singapore Standard Industrial Classification (SSIC) code.
Once your application is approved, you must complete your company incorporation within 120 days. If not, you will have to start the process from the beginning and pay the S$ 15 company name registration fee again.

Step 2: Prepare your documents
Company Constitution. You can adapt the standard Singapore company constitution that ACRA recommends. This document outlines your Memorandum of Association and your Articles of Association to determine the structure of your company, shareholder agreements and how your business will be governed.
Consent from each company director
Consent from the company secretary
Declaration of the company's controllers

Step 3: Submit application to ACRA and pay the S$ 315 fee
Take note of the following before submitting your company incorporation:
For Singapore residents. When you have all the required documents, log in to Bizfile+ using your Singpass to submit your application. Under the eServices menu, navigate to "Local Company" followed by "Start a New Local Company". Click on "Application for New Company Name" and complete the form. You will need to provide the transaction number of your approved name application to proceed with incorporating a local company. Once your incorporation application has been approved, BizFile+ will email the appointed officers (e.g. directors, shareholders and company secretary). All appointed officers must endorse their appointments in BizFile+ within 60 days from the date of the email to complete your company registration.
For non-residents. Foreigners without a Singpass will need to use a registered filing agent to submit the company name and incorporation applications on their behalf. To ensure your business meets legal requirements, Osome's company incorporation and accounting include your nominee director, company secretary and registered Singapore address in one package.`,
    links: [
      {
        text: "to registering a company in Singapore",
        url: "https://osome.com/sg/guides/company-registration-in-singapore/",
      },
      {
        text: "Singapore Standard Industrial Classification (SSIC) code",
        url: "https://osome.com/sg/ssic-code-search-tool/",
      },
    ],
  },
  {
    id: "item-2",
    question: "What services does MuteTaxes provide?",
    answer:
      "MuteTaxes offers complete business solutions in Singapore, including company incorporation, corporate secretarial services, accounting & tax compliance, foreigner incorporation, business banking assistance, and registered address services.",
  },
  {
    id: "item-3",
    question: "How long does it take to incorporate a company in Singapore?",
    answer:
      "Company incorporation is typically completed within 1–3 working days after all required documents are submitted and approved. We handle the full ACRA filing process on your behalf.",
  },
  {
    id: "item-4",
    question: "Do I need a local director to register a Singapore company?",
    answer:
      "Yes. Singapore law requires at least one locally resident director. If you do not have one, we can provide a nominee director service as part of our foreigner incorporation package.",
  },
  {
    id: "item-5",
    question: "What is ACRA and why is it important?",
    answer:
      "ACRA (Accounting and Corporate Regulatory Authority) is the regulatory body for businesses in Singapore. All companies must register and file annual returns with ACRA. We manage all ACRA compliance requirements for you.",
  },
  {
    id: "item-6",
    question: "How does your 4-step incorporation process work?",
    answer: `Step 1: Choose Your Package
Select the plan that fits your business needs.
Step 2: Submit Documents
Upload your documents through our secure portal.
Step 3: We Handle ACRA
We file your incorporation and manage government requirements.
Step 4: Start Trading
Receive your incorporation documents, open your bank account, and begin operations.
`,
  },
];

const renderLineWithLinks = (
  line: string,
  links: FaqLink[],
  keyPrefix: string,
) => {
  if (!links || links.length === 0) return line;

  const parts: (string | JSX.Element)[] = [];
  let remaining = line;
  let partIndex = 0;

  while (remaining.length > 0) {
    let earliestMatch: { index: number; link: FaqLink } | null = null;

    for (const link of links) {
      const idx = remaining.indexOf(link.text);
      if (idx !== -1 && (earliestMatch === null || idx < earliestMatch.index)) {
        earliestMatch = { index: idx, link };
      }
    }

    if (!earliestMatch) {
      parts.push(remaining);
      break;
    }

    if (earliestMatch.index > 0) {
      parts.push(remaining.substring(0, earliestMatch.index));
    }

    parts.push(
      <a
        key={`${keyPrefix}-link-${partIndex}`}
        href={earliestMatch.link.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "white",
          textDecoration: "underline",
        }}
      >
        {earliestMatch.link.text}
      </a>,
    );

    remaining = remaining.substring(
      earliestMatch.index + earliestMatch.link.text.length,
    );
    partIndex++;
  }

  return parts;
};

const renderFaqAnswer = (answer: string, links?: FaqLink[]) => {
  if (!answer) return null;
  const lines = answer.split("\n");
  return lines.map((line, index) => {
    const isStepHeader = /^Step \d+:/.test(line);
    if (line.trim() === "") {
      return <br key={index} />;
    }
    return (
      <span
        key={index}
        style={{
          color: "white",
          fontSize: 16,
          fontFamily: "Poppins",
          fontWeight: isStepHeader ? "600" : "400",
          lineHeight: "24px",
          wordWrap: "break-word",
          display: "inline",
        }}
      >
        {renderLineWithLinks(line, links || [], `line-${index}`)}
        {index < lines.length - 1 && <br />}
      </span>
    );
  });
};

export const CustomerReviewsSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-2 px-4 py-12 md:p-[72px] relative">
      <div className="flex flex-col max-w-[1032px] w-full items-center gap-8 relative">
        <header className="inline-flex flex-col items-center relative">
          <div className="inline-flex flex-col items-center gap-5 relative">
            <h2 className="relative w-fit [font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#0c0e12] text-3xl md:text-4xl lg:text-5xl text-center tracking-[-1.44px] leading-tight lg:leading-[52.8px]">
              Frequently Asked Questions
            </h2>

            <p className="relative w-fit opacity-[0.64] [font-family:'Poppins',Helvetica] font-normal text-[#0c0e12] text-sm md:text-base text-center tracking-[-0.16px] leading-[22.4px]">
              If you have questions or need help, just ask! We&apos;re here for
              you.
            </p>
          </div>
        </header>

        <div className="flex items-start gap-8 relative self-stretch w-full">
          <Accordion
            type="single"
            collapsible
            defaultValue="item-1"
            className="flex flex-col items-start gap-5 relative flex-1 w-full"
          >
            {faqData.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="w-full border-none bg-white rounded-2xl data-[state=open]:bg-[#1635ff] transition-colors group"
              >
                <AccordionTrigger className="flex items-center justify-between p-3 md:p-5 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-base md:text-xl tracking-[-0.20px] leading-[24.0px] text-left text-[#0c0e12] group-data-[state=open]:text-white">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                {faq.answer && (
                  <AccordionContent className="px-5 pb-5 pt-0">
                    <div style={{ alignSelf: "stretch", opacity: 0.84 }}>
                      {renderFaqAnswer(faq.answer, faq.links)}
                    </div>
                  </AccordionContent>
                )}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
