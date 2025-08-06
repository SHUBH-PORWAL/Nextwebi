import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../components/ui/tabs";

export const HeroSection = (): JSX.Element => {
  const categories = [
    "Frontend Programming Languages",
    "Backend Programming Languages",
    "Mobile",
    "Big Data",
  ];

  const frontendTechnologies = [
    {
      name: "HTML5",
      icon: "/html.svg",
      alt: "Html",
    },
    {
      name: "CSS3",
      icon: "/css.svg",
      alt: "Css",
    },
    {
      name: "Vue",
      icon: "/vue.svg",
      alt: "Vue routervue",
    },
    {
      name: "Angular",
      icon: "/angular.svg",
      alt: "Angularjs",
    },
    {
      name: "JavaScript",
      icon: "/js.svg",
      alt: "Javascript svgrepo",
    },
    {
      name: "React",
      icon: "/react.svg",
      alt: "React",
    },
  ];

  return (
    <section className="relative w-full bg-[#121212] py-16">
      <div className="container mx-auto px-4 max-w-[1200px]">
        <div className="flex flex-col items-start gap-3 mb-16">
          <h1 className="font-['Lato',Helvetica] font-semibold text-white text-[42px] tracking-[-0.84px] leading-[50px]">
            Absolutely, We Have Thoroughly Mastered The Technologies You Prefer.
          </h1>
          <p className="font-['Lato',Helvetica] font-medium text-white text-xl leading-[31px]">
            Our exceptionally skilled IT specialists are proficient in both
            classic and modern programming languages, as well as frameworks. We
            aim for excellence, choosing only the top-tier candidates when
            selecting our IT specialists.
          </p>
        </div>

        <div className="flex flex-row gap-12">
          <div className="w-[400px] flex-shrink-0">
            <Tabs
              defaultValue="Frontend Programming Languages"
              className="w-full"
            >
              <TabsList className="flex flex-col w-full h-auto bg-transparent space-y-6">
                {categories.map((category, index) => (
                  <React.Fragment key={category}>
                    <TabsTrigger
                      value={category}
                      className={`w-full h-[61px] px-6 py-6 rounded-[10px] font-['Lato',Helvetica] font-bold text-[22px] text-white leading-[26px] data-[state=active]:bg-transparent:text-white data-[state=inactive]:bg-transparent:text-white justify-start hover:bg-[#1a1a1a]/50 transition-colors`}
                    >
                      {category}
                    </TabsTrigger>
                    {index < categories.length - 1 && (
                      <Separator className="h-px bg-[linear-gradient(90deg,rgba(0,0,0,1)_0%,rgba(255,255,255,1)_45%,rgba(0,0,0,1)_100%)]" />
                    )}
                  </React.Fragment>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <div className="flex-1">
            <Tabs
              defaultValue="Frontend Programming Languages"
              className="w-full"
            >
              <TabsContent
                value="Frontend Programming Languages"
                className="mt-0"
              >
                <div className="grid grid-cols-2 gap-4">
                  {frontendTechnologies.map((tech, index) => (
                    <Card
                      key={index}
                      className="bg-[#1a1a1a] border-none rounded-[10px] hover:bg-[#222] transition-colors"
                    >
                      <CardContent className="flex items-center gap-[18px] p-[21px]">
                        <img
                          className="w-[52px] h-[52px]"
                          alt={tech.alt}
                          src={tech.icon}
                        />
                        <span className="font-['Montserrat',Helvetica] font-medium text-white text-[22px] leading-[26px] whitespace-nowrap">
                          {tech.name}
                        </span>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="Backend Programming Languages" className="mt-0">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-[#1a1a1a] border-none rounded-[10px] hover:bg-[#222] transition-colors">
                    <CardContent className="flex items-center gap-[18px] p-[21px]">
                      <img className="w-[52px] h-[52px]" alt="Node.js" src="/nodejs.svg" />
                      <span className="font-['Montserrat',Helvetica] font-medium text-white text-[22px] leading-[26px] whitespace-nowrap">
                        Node.js
                      </span>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#1a1a1a] border-none rounded-[10px] hover:bg-[#222] transition-colors">
                    <CardContent className="flex items-center gap-[18px] p-[21px]">
                      <img className="w-[52px] h-[52px]" alt="Python" src="/python.svg" />
                      <span className="font-['Montserrat',Helvetica] font-medium text-white text-[22px] leading-[26px] whitespace-nowrap">
                        Python
                      </span>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="Mobile" className="mt-0">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-[#1a1a1a] border-none rounded-[10px] hover:bg-[#222] transition-colors">
                    <CardContent className="flex items-center gap-[18px] p-[21px]">
                      <img className="w-[52px] h-[52px]" alt="React Native" src="/react.svg" />
                      <span className="font-['Montserrat',Helvetica] font-medium text-white text-[22px] leading-[26px] whitespace-nowrap">
                        React Native
                      </span>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#1a1a1a] border-none rounded-[10px] hover:bg-[#222] transition-colors">
                    <CardContent className="flex items-center gap-[18px] p-[21px]">
                      <img className="w-[52px] h-[52px]" alt="Flutter" src="/flutter.svg" />
                      <span className="font-['Montserrat',Helvetica] font-medium text-white text-[22px] leading-[26px] whitespace-nowrap">
                        Flutter
                      </span>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="Big Data" className="mt-0">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-[#1a1a1a] border-none rounded-[10px] hover:bg-[#222] transition-colors">
                    <CardContent className="flex items-center gap-[18px] p-[21px]">
                      <img className="w-[52px] h-[52px]" alt="Apache Spark" src="/spark.svg" />
                      <span className="font-['Montserrat',Helvetica] font-medium text-white text-[22px] leading-[26px] whitespace-nowrap">
                        Apache Spark
                      </span>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#1a1a1a] border-none rounded-[10px] hover:bg-[#222] transition-colors">
                    <CardContent className="flex items-center gap-[18px] p-[21px]">
                      <img className="w-[52px] h-[52px]" alt="Hadoop" src="/hadoop.svg" />
                      <span className="font-['Montserrat',Helvetica] font-medium text-white text-[22px] leading-[26px] whitespace-nowrap">
                        Hadoop
                      </span>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
};