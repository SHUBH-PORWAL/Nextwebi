import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Checkbox } from "../../../../components/ui/checkbox";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";
import { Textarea } from "../../../../components/ui/textarea";

// Blog data for mapping
const blogPosts = [
  {
    image: "ai1.png",
    title: "AI in Healthcare",
    description:
      "Dr. Lisa Adams discusses how AI is revolutionizing healthcare, from diagnostic tools to patient care.",
    fontFamily: "'Lato',Helvetica",
  },
  {
    image: "ai2.png",
    title: "AI Ethics",
    description:
      "Explore the ethical dilemmas and considerations surrounding AI with guest speaker Dr. Michael Turner.",
    fontFamily: "'Lato',Helvetica",
  },
  {
    image: "ai3.png",
    title: "Machine Learning Explained",
    description:
      "Dive into the intricacies of machine learning with AI expert Sarah Davis. In this episode",
    fontFamily: "'Lato',Helvetica",
  },
];

// Location data for mapping
const locations = [
  {
    country: "India",
    flagSrc: "india.svg",
    address:
      "4th Floor, 32/1, Mpark, NCPR Industrial Layout, Doddanekundi Industrial Area 2, Seetharampalya, Mahadevapura, Bengaluru, Karnataka 560048.",
    fontFamily: "'Lato',Helvetica",
  },
  {
    country: "USA",
    flagSrc: "/usa.svg",
    address: "188 Spear st #350, \nSan Francisco, CA 94105 \nUnited States",
    fontFamily: "'Lato',Helvetica",
  },
  {
    country: "UAE",
    flagSrc: "/uae.svg",
    address:
      "Office No.2042, ABN Group, 20th Floor, Burjuman Business Tower,  \nAl Mankhool, Burdubai Dubai.",
    fontFamily: "'Manrope',Helvetica",
  },
];

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="w-full bg-neutral-900 flex flex-col relative">
      <header className="flex flex-col items-start justify-center gap-4 pt-[62px] pb-[30px] px-20 bg-dark-10 w-full">
        <h2 className="w-full mt-[-1.00px] [font-family:'Lato',Helvetica] font-semibold text-[#ffffff] text-[42px] tracking-[-0.84px] leading-[50px]">
          Related Blogs
        </h2>
      </header>

      <div className="flex items-start gap-[30px] px-20 py-0 w-full">
        {blogPosts.map((post, index) => (
          <React.Fragment key={`blog-${index}`}>
            <Card className="flex-1 items-start gap-6 px-0 py-[60px] rounded-xl bg-transparent border-none">
              <CardContent className="p-0 flex flex-col gap-6 w-full">
                <div
                  className="h-[244px] rounded-[10px] w-full"
                  style={{
                    background: `linear-gradient(180deg,rgba(20,20,20,0) 44%,rgba(20,20,20,1) 100%),url(${post.image}) 50% 50% / cover`,
                  }}
                />
                <div className="flex flex-col items-start gap-2.5 w-full">
                  <h3 className="w-full mt-[-1.00px] [font-family:${post.fontFamily}] font-bold text-[#ffffff] text-[22px] tracking-[0] leading-[33px]">
                    {post.title}
                  </h3>
                  <p className="[font-family:'Montserrat',Helvetica] font-medium text-base tracking-[-0.48px] leading-6 w-full text-[#ffffff]">
                    {post.description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-[3px]">
                  <span className="[font-family:'Lato',Helvetica] font-semibold text-[#ffffff] text-base tracking-[0] leading-[normal]">
                    Read more
                  </span>
                  <img className="w-5 h-5" alt="Icon" src="/upperarrow.svg" />
                </div>
              </CardContent>
            </Card>
            {index < blogPosts.length - 1 && (
              <Separator orientation="vertical" className="h-[486px] bg-[#262626] w-[1px]" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div
        className="w-full bg-cover bg-no-repeat bg-center py-12 px-6 md:px-20"
        style={{ backgroundImage: "url('/background.jpg')" }} // ✅ Background only here
      >
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          <div className="flex flex-col lg:flex-row justify-between gap-10 max-w-7xl mx-auto">
            <div className="flex flex-col items-start gap-16 w-full">
              <div className="flex flex-col items-start gap-6">
                <h3 className="text-white text-lg font-semibold tracking-wide">
                  Get in Touch
                </h3>
                <h2 className="text-white text-4xl font-bold leading-tight w-full">
                  Connect for Excellence Your Gateway to Exceptional Solutions.
                </h2>
              </div>

              <div className="flex flex-col gap-12 w-full">
                <div className="flex flex-row gap-20 w-full">
                  <div className="flex flex-col items-start gap-6 w-full max-w-sm">
                    <div className="w-20 h-12 rounded-md overflow-hidden shadow-lg">
                      <img
                        className="w-full h-full object-cover"
                        alt="Flag of India"
                        src={locations[0].flagSrc}
                        style={{
                          background: 'linear-gradient(to bottom, #ff9933 33.33%, #ffffff 33.33%, #ffffff 66.66%, #138808 66.66%)'
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-4 w-[300px]">
                      <h4 className="text-white text-xl font-bold tracking-wide">
                        {locations[0].country}
                      </h4>
                      <p className="text-gray-300 text-base leading-7 max-w-sm whitespace-pre-line">
                        {locations[0].address}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 w-full max-w-sm">
                    <div className="w-20 h-12 rounded-md overflow-hidden shadow-lg">
                      <img
                        className="w-full h-full object-cover"
                        alt="Flag of USA"
                        src={locations[1].flagSrc}
                        style={{
                          background: 'linear-gradient(to bottom, #b22234 46.15%, #ffffff 53.85%), repeating-linear-gradient(to bottom, #b22234 0%, #b22234 7.69%, #ffffff 7.69%, #ffffff 15.38%)'
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-4 w-[200px]">
                      <h4 className="text-white text-xl font-bold tracking-wide">
                        {locations[1].country}
                      </h4>
                      <p className="text-gray-300 text-base leading-7 max-w-sm whitespace-pre-line">
                        {locations[1].address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row w-full">
                <div className="flex flex-col items-start gap-6 w-full max-w-sm">
                  <div className="w-20 h-12 rounded-md overflow-hidden shadow-lg">
                    <img
                      className="w-full h-full object-cover"
                      alt="Flag of UAE"
                      src={locations[2].flagSrc}
                      style={{
                        background: 'linear-gradient(to bottom, #00732f 33.33%, #ffffff 33.33%, #ffffff 66.66%, #ce1126 66.66%)'
                      }}
                    />
                  </div>
                  <div className="flex flex-col gap-4">
                    <h4 className="text-white text-xl font-bold tracking-wide">
                      {locations[2].country}
                    </h4>
                    <p className="text-gray-300 text-base leading-7 max-w-sm whitespace-pre-line">
                      {locations[2].address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>



          <Card className="w-full rounded-[10px] border-[1px] bg-[#131313] relative"
            style={{
              height: "727px",
              borderImageSource: "linear-gradient(180deg, #F9F9F9 0%, #939393 100%)",
              borderImageSlice: 1,  
            }}
          >
            <CardContent className="flex flex-col items-start gap-9 px-6 md:px-12 py-10">
              <h3 className="w-full mt-[-1.00px] [font-family:'Lato',Helvetica] font-semibold text-white-1 text-2xl tracking-[0] leading-[33px]">
                Your Vision, Our Mission: Let&#39;s Shape Success Together.
              </h3>

              <div className="flex flex-col items-start gap-4 w-full">
                <Input
                  className="pl-[18px] pr-2.5 py-[15px] bg-[#ffffff1a] rounded text-[#ffffff] [font-family:'Montserrat',Helvetica] font-medium italic text-lg"
                  placeholder="Name"
                />
                <Input
                  className="pl-[18px] pr-2.5 py-[15px] bg-[#ffffff1a] rounded text-[#ffffff] [font-family:'Montserrat',Helvetica] font-medium italic text-lg"
                  placeholder="Company Name"
                />
                <Input
                  className="pl-[18px] pr-2.5 py-[15px] bg-[#ffffff1a] rounded text-[#ffffff] [font-family:'Montserrat',Helvetica] font-medium italic text-lg"
                  placeholder="Email Address"
                />
                <Input
                  className="pl-[18px] pr-2.5 py-[15px] bg-[#ffffff1a] rounded text-[#ffffff] [font-family:'Montserrat',Helvetica] font-medium italic text-lg"
                  placeholder="Contact Number"
                />
                <Textarea
                  className="h-[140px] pl-[18px] pr-2.5 py-[15px] bg-[#ffffff1a] rounded text-[#ffffff] [font-family:'Montserrat',Helvetica] font-medium italic text-lg"
                  placeholder="Describe Your Requirement"
                />

                <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
                  <div className="inline-flex items-center gap-2">
                    <Checkbox id="portfolio" className="w-5 h-5 bg-transparent" />
                    <label
                      htmlFor="portfolio"
                      className="[font-family:'Montserrat',Helvetica] font-semibold italic text-[#e0e0e0] text-sm tracking-[-0.42px] leading-[16.5px] whitespace-nowrap"
                    >
                      Click here to quickly get portfolio in your inbox
                    </label>
                  </div>

                  <div className="inline-flex items-center gap-[18px]">
                    <div className="[font-family:'Montserrat',Helvetica] font-bold text-[#ffffff] text-base tracking-[-0.48px] leading-[18.8px] whitespace-nowrap">
                      5 + 3
                    </div>
                    <Input
                      className="w-[49px] h-[33px] bg-[#222227] rounded-[5px] border border-solid border-[#ffffff]"
                      aria-label="Enter captcha result"
                    />
                  </div>
                </div>
              </div>

              <Button className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#1468fb] rounded-xl shadow-shadow-xs [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-base leading-6">
                Request Proposal
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

    </section>
  );
};
