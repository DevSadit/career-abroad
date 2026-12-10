import React from "react";
import TitleMark from "@/components/ui/TitleMark";

const Title = ({ title, subtitle, as: Heading = "h2" }) => {
  return (
    <div className="text-center flex flex-col justify-center mb-6 md:mb-10">
      <p className="text-indigo-600 font-semibold text-xs md:text-sm uppercase tracking-widest">
        {title}
      </p>
      <Heading className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
        {subtitle}
      </Heading>

      <div className="flex justify-center items-center">
        <TitleMark />
      </div>
    </div>
  );
};

export default Title;
