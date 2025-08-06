import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

export const FAQSection = (): JSX.Element => {
  const faqItems = [
    {
      question:
        "Is it possible to enable incoming email in a SharePoint Online document library?",
      answer: "",
    },
    {
      question:
        "Where can I get more details about your offshore development services?",
      answer: "",
    },
    {
      question: "Can I change the developer?",
      answer: "",
    },
    {
      question: "Will I get access directly to my resources?",
      answer: "",
    },
    {
      question: "Where is your offshore development center located?",
      answer: "",
    },
  ];

  return (
    <section className="w-full bg-[#121212] py-24">
      <div className="container max-w-[1200px] mx-auto px-4">
        <div className="mb-12">
          <h2 className="font-['Lato',Helvetica] font-semibold text-[42px] text-white tracking-[-0.84px] leading-[50px] mb-3">
            Frequently Asked Questions
          </h2>
          <p className="font-['Lato',Helvetica] font-medium text-white text-xl leading-[31px]">
            We offer a range of pricing plans to fit every budget and level of
            need. Whether you&#39;re a solo professional
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-[22px]">
          {faqItems.map((item, index) => (
            <AccordionItem
              key={`faq-${index}`}
              value={`item-${index}`}
              className="border-none"
            >
              <AccordionTrigger className="bg-[#1a1a1a] rounded-[10px] px-[30px] py-7 font-['Inter',Helvetica] font-medium text-white text-lg hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="bg-[#1a1a1a] rounded-b-[10px] px-[30px] py-4 text-white mt-[-5px]">
                {item.answer || "More information will be provided soon."}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
