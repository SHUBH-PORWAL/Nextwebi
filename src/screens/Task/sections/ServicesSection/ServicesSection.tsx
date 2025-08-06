import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../components/ui/carousel";

export const ServicesSection = (): JSX.Element => {
  const carouselItems = [
    {
      title: "Web Application Development For A Real estate Company In Dubai",
      description:
        "Our client, a real estate agency based in Dubai, recognized the growing demand for a streamlined platform that would facilitate the process of buying and renting properties in Dubai.",
      image: "/fourthPage.jpg",
    },
  ];

  return (
    <section className="w-full bg-black py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Heading Section */}
        <div className="flex flex-col mb-16 max-w-4xl">
          <h2 className="font-['Lato',Helvetica] font-semibold text-white text-[42px] tracking-[-0.84px] leading-[50px] mb-6">
            Where Great Ideas Became Real Results
          </h2>
          <p className="font-['Lato',Helvetica] font-medium text-white text-xl leading-[31px]">
            Offshore development services refers to the practice of hiring a
            remote team or a software development company in a different company
            to help reduce development costs
          </p>
        </div>

        {/* Carousel Section */}
        <Carousel className="w-full">
          <div className="flex items-center">
            <CarouselPrevious className="relative h-14 w-14 border-none bg-transparent">
              <img
                className="w-full h-full"
                alt="Carousel previous"
                src="/carousel---inactive.svg"
              />
            </CarouselPrevious>

            <CarouselContent>
              {carouselItems.map((item, index) => (
                <CarouselItem key={index} className="pl-0">
                  <Card className="w-full bg-white rounded-[30px] overflow-hidden border-none">
                    <CardContent className="p-9">
                      <div className="relative w-full h-[469px] bg-[#f5f5f7] rounded-[20px] overflow-hidden flex">
                        <div className="flex flex-col w-full md:w-[441px] p-11 justify-center">
                          <h3 className="font-['Montserrat',Helvetica] font-semibold text-[#010101] text-[32px] leading-[50px] mb-[22px]">
                            {item.title}
                          </h3>
                          <p className="font-['Montserrat',Helvetica] font-normal text-[#010101] text-base leading-[31px]">
                            {item.description}
                          </p>
                        </div>
                        <div className="hidden md:block relative w-[619px] h-[469px] ">
                          <img
                            className="absolute w-full h-full object-cover rounded-r-[20px]"
                            alt="Project image"
                            src={item.image}
                            style={{
                              borderTopRightRadius: '20px',
                              borderTopLeftRadius: '140px',
                              borderBottomRightRadius: '20px'
                            }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselNext className="relative h-14 w-14 border-none bg-transparent">
              <img
                className="w-full h-full"
                alt="Carousel next"
                src="/carousel---hover.svg"
              />
            </CarouselNext>
          </div>
        </Carousel>

        <div className="flex items-center justify-center gap-[18px] mt-16">
          <div className="w-[25px] h-2 bg-white rounded border border-solid border-[#ededed]" />
          <div className="w-[25px] h-2 bg-white rounded border border-solid border-[#ededed]" />
          <div className="w-10 h-2 bg-[#1468fb] rounded" />
        </div>
      </div>
    </section>
  );
};
