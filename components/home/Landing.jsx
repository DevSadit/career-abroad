import React from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import Faq from "@/components/home/Faq";
import Mentors from "@/components/home/Mentors";
import Achievements from "@/components/home/Achievements";
import PremiumCard from "@/components/sections/PremiumCard";
import Scholarship from "@/components/home/Scholarship";

// Server-rendered HTML stays; the client chunk loads lazily outside first-load JS.
const ProfileEvaluator = dynamic(
  () => import("@/components/home/ProfileEvaluator"),
);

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
