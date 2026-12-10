import React from "react";
import Hero from "@/components/home/Hero";
import Faq from "@/components/home/Faq";
import Mentors from "@/components/home/Mentors";
import Achievements from "@/components/home/Achievements";
import PremiumCard from "@/components/sections/PremiumCard";
import Scholarship from "@/components/home/Scholarship";
import ProfileEvaluator from "@/components/home/ProfileEvaluator";

const Landing = () => {
  return (
    <div className="">
      <Hero />
      <PremiumCard />
      <ProfileEvaluator />
      <Mentors />
      <Achievements />
      <Scholarship />
      <Faq />
    </div>
  );
};

export default Landing;
