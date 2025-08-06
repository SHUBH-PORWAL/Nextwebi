import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const FeaturesSection = (): JSX.Element => {
  const navItems = [
    { label: "Company", hasDropdown: true },
    { label: "Services", hasDropdown: true },
    { label: "Hire developers", hasDropdown: true },
    { label: "Solutions", hasDropdown: true },
    { label: "Technologies", hasDropdown: true },
    { label: "Our Work", hasDropdown: false },
  ];

  const paginationDots = [
    { active: true },
    { active: false },
    { active: false },
  ];

  return (
    <section className="relative w-full h-[725px]">
      <div className="relative h-full">
        <div className="w-full h-full bg-[url('/homeScreen.jpg')] bg-cover bg-center bg-no-repeat">
          <div className="flex items-center justify-between px-[88px] pt-10">
            <img
              className="w-[151px] h-[31px]"
              alt="Logo white"
              src="/logo.png"
            />

            <div className="flex items-center gap-4">
              {navItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-end justify-center gap-[3px]"
                >
                  <div className="font-[Montserrat] font-bold text-[#ffffff] text-[12px]">
                    {item.label}
                  </div>
                  {item.hasDropdown && (
                    <img
                      className="w-[11px] h-[11px]"
                      alt="Dropdown arrow"
                      src="/arrow.svg"
                    />
                  )}
                </div>
              ))}
            </div>

            <Button className="h-[29px] w-[103px] bg-[#e6392a] rounded-lg [font-family:'Montserrat',Helvetica] font-bold text-xs">
              Contact Us
            </Button>
          </div>

          <div className="flex flex-col items-center gap-[21px] mt-[120px]">
            <Card className="bg-transparent border-none shadow-none">
              <CardContent className="flex flex-col items-center justify-center gap-10 p-0">
                <div className="w-[871px] h-[390px] flex flex-col items-center justify-center gap-8">
                  <h1 className="w-[823px] h-[228px][font-family:'Montserrat',Helvetica] font-bold text-[62px] text-center tracking-[-1.24px] text-white">
                    Offshore Software Development Company in New York
                  </h1>

                  <p className="w-[871px] [font-family:'Montserrat',Helvetica] font-normal text-white text-xl text-center tracking-[-0.40px]">
                    At Nextwebi, we provide agile result-oriented offshore
                    software development services for companies ranging from
                    startups to enterprises to help you keep up with constant
                    technological evolution. We deploy a team of expert
                    developers
                  </p>
                </div>

                <div className="flex items-start gap-[30px]">
                  <Button className="px-6 py-2 bg-[#1468fb] rounded-[10px] [font-family:'Montserrat',Helvetica] font-semibold text-white text-base">
                    Get in Touch
                  </Button>

                  <Button
                    variant="outline"
                    className="px-6 py-2 rounded-[10px] bg-transparent border border-solid border-white [font-family:'Montserrat',Helvetica] font-semibold text-white   -base"
                  >
                    Our Works
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center justify-center gap-3 mt-8">
            {paginationDots.map((dot, index) => (
              <div
                key={index}
                className={`w-2.5 h-2.5 rounded-md ${dot.active ? "bg-[#1468fb]" : "bg-white"}`}
              />
            ))}
          </div>


          <Button
            size="icon"
            className="p-2.5 absolute top-[365px] left-[70px] bg-[#1468fb] rounded-[22px] hover:bg-[#1468fb]/90"
          >
            <ChevronLeftIcon className="w-6 h-6 text-white" />
          </Button>

          <Button
            size="icon"
            className="p-2.5 absolute top-[365px] right-[70px] bg-[#1468fb] rounded-[22px] hover:bg-[#1468fb]/90"
          >
            <ChevronRightIcon className="w-6 h-6 text-white" />
          </Button>
        </div>
      </div>
    </section>
  );
};
