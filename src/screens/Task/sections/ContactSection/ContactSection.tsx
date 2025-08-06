import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

export const ContactSection = (): JSX.Element => {
  const content = {
    title: "Output-Driven Offshore Software Development Centre",
    subtitle:
      "Offshore development services refers to the practice of hiring a remote team or a software development company",
    description: `Offshore development services refers to the practice of hiring a remote team or a software development company in a different company to help reduce development costs Offshore development services refers to the practice of hiring a remote team or a software development company Offshore development services refers to the practice of hiring a remote team or a software development company in a different company to help reduce development costs Offshore development services refers to the practice of hiring a remote team or a software`,
    additionalText:
      "development costs Offshore development services refers to the practice of hiring a remote team or a software development company in a different company",
    imageSrc: "/offshore-development-company-2.png",
    imageAlt: "Offshore development",
  };

  return (
    <section className="relative w-full bg-black py-[87px] px-[120px] overflow-hidden">
      <div className="relative flex flex-row justify-between items-start max-w-[1400px] mx-auto">
        <div className="flex flex-col w-full max-w-[650px] z-10">
          <h2 className="max-w-[580px] [font-family:'Lato',Helvetica] font-bold text-white text-[42px] tracking-[-0.84px] leading-[50px] mb-6">
            {content.title}
          </h2>

          <p className="max-w-[580px] text-[15px] leading-[31px] [font-family:'Lato',Helvetica] font-medium text-white mb-[90px]">
            {content.subtitle}
          </p>

          <div className="flex flex-row items-start gap-[31px]">
            <Card className="bg-transparent border-none">
              <CardContent className="flex flex-col w-full max-w-[450px] items-start gap-[19px] p-0">
                <p className="text-base leading-[27px] [font-family:'Lato',Helvetica] text-[15px] font-medium text-white">
                  {content.description}
                </p>
                <p className="[font-family:'Lato',Helvetica] font-medium text-white text-[15px] text-base leading-[31px]">
                  {content.additionalText}
                </p>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center h-full min-h-[200px]">
              <Separator
                className="h-1 w-[180px] rounded-[27px] -rotate-90 bg-[linear-gradient(90deg,rgba(53,200,0,1)_0%,rgba(0,110,224,1)_100%)]"
                orientation="vertical"
              />
            </div>
          </div>
        </div>

        <div className="absolute top-[137px] left-[786] w-[512px] h-[487px] right-0 z-20">
          <img
            alt={content.imageAlt}
            src={"/secondPage.png"}
          />
        </div>
      </div>
    </section>
  );
};