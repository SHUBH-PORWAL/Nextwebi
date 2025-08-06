import { CheckIcon } from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const TestimonialsSection = (): JSX.Element => {
  const benefits = [
    "Enhanced business process quality",
    "Flexible and scalable technological solutions",
    "Technically proficient team of offshore software developers",
    "On-time project delivery with high-security standards",
  ];

  const accordionItems = [
    {
      value: "item-1",
      trigger: "Offshore software development team deployment",
      content:
        "At Nextwebi, offshore software development firm we entail deploying a team at a different location to help you meet your technological requirements. The software industry is ramping up at a faster pace across the globe creating fierce competition and increasing the cost of running the business. Inevitably, Onsite-Offshore Software Development emerged as a solution for many businesses looking to build custom services to tackle the problems arising timely.",
      showBenefits: true,
    },
    {
      value: "item-2",
      trigger: "Workflow post offshore software development team establishment",
      content:
        "Hire a dedicated offshore software development team with Nextwebi and expand your business outreach while cutting recruitment and infrastructure costs.",
    },
    {
      value: "item-3",
      trigger: "Cost of offshore development services",
      content:
        "Estimating the cost of offshore development services can be a tricky process as it depends on various factors in domain knowledge, industry expertise, and project knowledge. The components that influence the cost of offshore development services include:",
    },
  ];

  return (
    <section className="w-full bg-black py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        <div className="flex flex-col gap-12 w-full lg:w-1/2">
          <div className="flex flex-col gap-7">
            <h2 className="font-['Lato',Helvetica] font-semibold text-white text-4xl leading-[50px] tracking-[-0.84px]">
              Offshore Dedicated Development Team For Your Project Requirements
            </h2>
            <p className="font-['Lato',Helvetica] font-medium text-white text-xl leading-[31px]">
              Nextwebi is a leading offshore software development company we
              save you from hiring hassle and deploy a team of dedicated
            </p>
          </div>

          <Card className="bg-[#1a1a1a] border-none rounded-[10px] overflow-hidden w-full max-w-[387px]">
            <CardContent className="p-0 relative h-[264px]">
              <img
                className="absolute w-[75px] h-[75px] bottom-0 right-0"
                alt="Frame"
                src="/downarrow.svg"
              />

              <img
                className="absolute w-12 h-12 top-[31px] left-[21px] object-cover"
                alt="Image"
                src="/shareicon.svg "
              />

              <div className="absolute top-[102px] left-[29px] w-[333px]">
                <p className="font-['Montserrat',Helvetica] font-semibold text-white text-xl leading-7 mb-[18.67px]">
                  Let's begin with a no-obligation <br />
                  conversations.
                </p>
              </div>

              <div className="absolute bottom-[30px] left-[30px]">
                <Button className="bg-[#1468fb] text-white rounded-xl px-5 py-3 font-['Inter',Helvetica] text-base">
                  Request a Quote
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full lg:w-1/2">
          <Accordion
            type="single"
            collapsible
            className="flex flex-col gap-[15px]"
          >
            {accordionItems.map((item, index) => (
              <AccordionItem
                key={item.value}
                value={item.value}
                className="bg-[#1a1a1a] rounded-[10px] overflow-hidden border-none"
              >
                <AccordionTrigger className="px-5 py-6 font-['Lato',Helvetica] font-semibold text-white text-xl leading-[31px] hover:no-underline">
                  {item.trigger}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5">
                  <p className="font-['Lato',Helvetica] font-normal text-white text-base leading-[25px]">
                    {item.content}
                  </p>

                  {item.showBenefits && (
                    <div className="flex flex-col gap-[9px] mt-4">
                      {benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckIcon className="w-6 h-6 text-white" />
                          <span className="font-['Lato',Helvetica] font-normal text-white text-base leading-[25px]">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
