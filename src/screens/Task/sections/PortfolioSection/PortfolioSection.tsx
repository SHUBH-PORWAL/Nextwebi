import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const PortfolioSection = (): JSX.Element => {
  const serviceCards = [
    {
      title: "Offshore software development consulting",
      description:
        "Customized offshore software development consulting service to help you enhance your digital landscape with the latest technology. Our team of expert offshore software developers will help you integrate the latest technologies with a strategized roadmap and plan.",
      hasSpecialBorder: true,
    },
    {
      title: "Digital Transformation",
      description:
        "Transform your digital landscape with our professional digital transformation services which strategically uses digital technologies to radically improve or reinvent a company's business processes, customer experiences, and culture.",
      hasSpecialBorder: false,
    },
    {
      title: "Web Development",
      description:
        "Enhance your business agility with web application development solutions delivering an intuitive digital experience. Our team has significant experience in handling multiple types of offshore custom software development projects that will help you transform your digital landscape and augment sales.",
      hasSpecialBorder: false,
    },
    {
      title: "Offshore software development consulting",
      description:
        "Customized offshore software development consulting service to help you enhance your digital landscape with the latest technology. Our team of expert offshore software developers will help you integrate the latest technologies with a strategized roadmap and plan.",
      hasSpecialBorder: false,
    },
    {
      title: "Digital Transformation",
      description:
        "Transform your digital landscape with our professional digital transformation services which strategically uses digital technologies to radically improve or reinvent a company's business processes, customer experiences, and culture.",
      hasSpecialBorder: false,
    },
    {
      title: "Web Development",
      description:
        "Enhance your business agility with web application development solutions delivering an intuitive digital experience. Our team has significant experience in handling multiple types of offshore custom software development projects that will help you transform your digital landscape and augment sales.",
      hasSpecialBorder: false,
    },
  ];

  return (
    <section className="relative w-full bg-black overflow-hidden py-16">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-[800px] h-[600px] bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-gradient-to-tl from-purple-900/20 via-blue-900/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-cyan-900/10 to-purple-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 z-10">
        <div className="flex flex-col items-start gap-[52px]">
          <div className="flex flex-col w-full max-w-[997px] items-start gap-6">
            <h2 className="text-[42px] font-semibold text-white tracking-[-0.84px] leading-[50px] max-w-[721px] font-['Lato',Helvetica]">
              Output-Driven Offshore Software Development Centre
            </h2>

            <p className="text-xl font-medium text-white leading-[31px] font-['Lato',Helvetica]">
              Offshore development services refers to the practice of hiring a
              remote team or a software development company in a different
              company to help reduce development costs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
            {serviceCards.slice(0, 3).map((card, index) => (
              <div key={`card-row1-${index}`} className="relative group">
                {/* Gradient border wrapper */}
                <div className={`relative p-[2px] rounded-[10px] h-[300px] ${
                  card.hasSpecialBorder 
                    ? "bg-gradient-to-r from-[#2B2B2B] via-[#FFFFFF] to-[#2B2B2B]" 
                    : "bg-gradient-to-r from-[#1a1a1a] via-[#111111] to-[#000000]"
                }`}>
                  <Card className="w-full h-full bg-[#1a1a1a] rounded-[8px] border-none overflow-hidden">
                    <CardContent className="flex flex-col p-6 h-full">
                      <h3 className="font-bold text-white text-[22px] leading-[31px] font-['Lato',Helvetica] mb-4">
                        {card.title}
                      </h3>
                      <p className="font-medium text-white text-base leading-[26px] font-['Lato',Helvetica] flex-grow">
                        {card.description}
                      </p>
                      
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* Second row of cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
            {serviceCards.slice(3, 6).map((card, index) => (
              <div key={`card-row2-${index}`} className="relative group">
                {/* Gradient border wrapper */}
                <div className="relative p-[2px] rounded-[10px] h-[300px] bg-gradient-to-r from-[#1a1a1a] via-[#111111] to-[#000000]">
                  <Card className="w-full h-full bg-[#1a1a1a] rounded-[8px] border-none overflow-hidden">
                    <CardContent className="flex flex-col p-6 h-full">
                      <h3 className="font-bold text-white text-[22px] leading-[31px] font-['Lato',Helvetica] mb-4">
                        {card.title}
                      </h3>
                      <p className="font-medium text-white text-base leading-[26px] font-['Lato',Helvetica] flex-grow">
                        {card.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};