import React from "react";
import TitleMark from "@/components/ui/TitleMark";

const Title = ({ title, subtitle, as: Heading = "h2" }) => {
  return (
    <div className="mb-6 flex flex-col justify-center text-center md:mb-10">
      <p className="text-xs font-semibold tracking-widest text-indigo-600 uppercase md:text-sm">
        {title}
      </p>
      <Heading className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl md:text-4xl lg:text-5xl">
        {subtitle}
      </Heading>

      <div className="flex items-center justify-center">
        <TitleMark />
      </div>
    </div>
  );
};

export default Title;
