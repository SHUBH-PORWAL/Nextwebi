import React from "react";
import { Avatar } from "../../../../components/ui/avatar";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../components/ui/carousel";
import { Separator } from "../../../../components/ui/separator";

export const FooterSection = (): JSX.Element => {
  const testimonials = [
    {
      quote:
        "I wanted to redesigning and revamp the website of my institution. I contacted Nextwebi and they understood the vision of an organization and through several discussions and timely suggestions, the website was delivered and deployed successfully. Nextwebi, Without a doubt they have what it takes to make a great web application, not to mention with a competitive price too. Now on seeing the end product I am satisfied and know that the web app is in safe hands. Thank you to the entire team.",
      companyLogo: "/dynamite.svg",
      avatar: "/person.png",
      name: "Qenowned & D Firm",
      position: "Team Lead",
    },
  ];

  return (
    <section className="w-full bg-black py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-[997px] mb-16">
          <h2 className="font-semibold text-[42px] text-white tracking-[-0.84px] leading-[50px] [font-family:'Lato',Helvetica] mb-3">
            Hear It From Those Who Matter Most
          </h2>
          <p className="text-xl leading-[31px] text-white font-medium [font-family:'Lato',Helvetica]">
            Offshore development services refers to the practice of hiring a
            remote team or a software development company in a different company
            to help reduce development costs
          </p>
        </div>

        <Carousel className="w-full">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <Card className="bg-[#1a1a1a] border-none rounded-[20px] overflow-hidden relative before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[20px] before:[background:linear-gradient(180deg,rgba(0,147,255,1)_0%,rgba(227,192,29,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                  <CardContent className="p-10 flex flex-col items-center gap-[30px]">
                    <div className="flex flex-col items-center gap-3.5 w-full">
                      <img className="w-10 h-10" alt="Quote" src="/quotes.svg" />
                      <p className="[text-shadow:0px_8px_30px_#ffffff40] [font-family:'Lato',Helvetica] font-semibold text-xl text-center tracking-[0] leading-[30px] text-white">
                        {testimonial.quote}
                      </p>
                    </div>

                    <Separator
                      className="w-full h-0.5 bg-transparent"
                      style={{ backgroundImage: "url('/line.svg')" }}
                    />

                    <div className="flex items-center justify-between w-full">
                      <img
                        className="w-[168px] h-[30.48px]"
                        alt="Company logo"
                        src={testimonial.companyLogo}
                      />

                      <div className="flex items-center gap-3">
                        <Avatar className="w-[50px] h-[50px]">
                          <img
                            className="w-full h-full object-cover"
                            alt="Profile"
                            src={testimonial.avatar}
                          />
                        </Avatar>

                        <div className="flex flex-col w-[236px] gap-0.5">
                          <h4 className="font-semibold [font-family:'Lato',Helvetica] tracking-[0] leading-[27px] text-white text-lg">
                            {testimonial.name}
                          </h4>
                          <p className="[font-family:'Lato',Helvetica] font-normal text-white text-base tracking-[0] leading-6 whitespace-nowrap">
                            {testimonial.position}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="absolute left-[80px] bg-transparent border-none hover:bg-transparent" />
          <CarouselNext className="absolute right-[80px] bg-transparent border-none hover:bg-transparent" />
        </Carousel>

        <div className="flex items-center justify-center gap-[18px] mt-16">
          <div className="w-10 h-2 bg-[#1468fb] rounded" />
          <div className="w-[25px] h-2 bg-white rounded border border-solid border-[#ededed]" />
          <div className="w-[25px] h-2 bg-white rounded border border-solid border-[#ededed]" />
        </div>
      </div>
    </section>
  );
};
