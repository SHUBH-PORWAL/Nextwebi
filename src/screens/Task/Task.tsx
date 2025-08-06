import React from "react";
import { BlogSection } from "./sections/BlogSection";
import { ContactSection } from "./sections/ContactSection";
import { FAQSection } from "./sections/FAQSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { MainContentSection } from "./sections/MainContentSection";
import { PortfolioSection } from "./sections/PortfolioSection";
import { ServicesSection } from "./sections/ServicesSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

export const Task = (): JSX.Element => {
  const clientLogos = [
    {
      logomark: "/company1.svg",
      logotype: "Layers",
      logomarkWidth: "w-44px",
      logomarkHeight: "h-44px",
      logomarkTop: "top-2px",
      logomarkLeft: "left-0",
      logotypeWidth: "w-[87px]",
      logotypeHeight: "h-[27px]",
      logotypeTop: "top-[15px]",
      logotypeColor: "text-white",
      logotypeLeft: "left-[58px]",
      containerWidth: "w-[146px]",
    },
    {
      logomark: "company2.svg",
      logotype: "Sisypus",
      logomarkWidth: "w-[29px]",
      logomarkHeight: "h-12",
      logomarkTop: "top-0",
      logomarkLeft: "left-0",
      logotypeWidth: "w-[126px]",
      logotypeHeight: "h-[27px]",
      logotypeTop: "top-3",
      logotypeLeft: "left-[42px]",
      containerWidth: "w-[169px]",
      logotypeColor: "text-white",
    },
    {
      logomark: "/company3.svg",
      logotype: "Circooles",
      logomarkWidth: "w-11",
      logomarkHeight: "h-11",
      logomarkTop: "top-0.5",
      logomarkLeft: "left-0",
      logotypeWidth: "w-[125px]",
      logotypeHeight: "h-5",
      logotypeTop: "top-3.5",
      logotypeLeft: "left-[57px]",
      containerWidth: "w-[183px]",
      logotypeColor: "text-white",
    },
    {
      logomark: "company4.svg",
      logotype: "Catalog",
      logomarkWidth: "w-11",
      logomarkHeight: "h-11",
      logomarkTop: "top-0.5",
      logomarkLeft: "left-0",
      logotypeWidth: "w-[102px]",
      logotypeHeight: "h-[27px]",
      logotypeTop: "top-[13px]",
      logotypeLeft: "left-[57px]",
      containerWidth: "w-40",
      logotypeColor: "text-white",
    },
    {
      logomark: "company5.svg",
      logotype: "Quotient",
      logomarkWidth: "w-11",
      logomarkHeight: "h-11",
      logomarkTop: "top-0.5",
      logomarkLeft: "left-0",
      logotypeWidth: "w-[129px]",
      logotypeHeight: "h-[27px]",
      logotypeTop: "top-3",
      logotypeLeft: "left-[57px]",
            logotypeColor: "text-white",
      containerWidth: "w-[187px]",
    },
  ];

  return (
    <div className="flex flex-col items-start w-full">
      <FeaturesSection />
      <ContactSection />
      <PortfolioSection />
      <BlogSection />
      <ServicesSection />

      <section className="flex w-full items-center justify-center px-0 py-[70px] bg-[#121212]">
        <div className="w-full max-w-[1280px] items-start gap-4 px-8 py-0 flex flex-col">
          <h2 className="relative self-stretch mt-[-1.00px] font-['Montserrat',Helvetica] font-semibold text-white text-xl text-center tracking-[0] leading-6">
            Trusted by 100+ Clients Globally
          </h2>

          <div className="flex items-center justify-between relative self-stretch w-full flex-wrap gap-4">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className={`relative h-12 ${logo.containerWidth}`}
              >
                <img
                  className={`${logo.logomarkWidth} ${logo.logomarkHeight} ${logo.logomarkTop} ${logo.logomarkLeft} absolute`}
                  alt="Logomark"
                  src={logo.logomark}
                />
                <h3
                  className={`absolute ${logo.logotypeWidth} ${logo.logotypeHeight} ${logo.logotypeTop} ${logo.logotypeLeft} ${logo.logotypeColor} font-['Montserrat',Helvetica] font-semibold text-base leading-6`}
                >
                  {logo.logotype}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FAQSection />
      <FooterSection />
      <HeroSection />
      <MainContentSection />
    </div>
  );
};
