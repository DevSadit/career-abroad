import Image from "next/image";
import React from "react";
import courses from "@/data/courses.json";
import CourseCard from "@/app/courses/_components/CourseCard";
import Link from "next/link";
import PremiumCard from "@/components/sections/PremiumCard";
import Title from "@/components/ui/Title";
const CoursesSection = () => {
  return (
    <section id="courses" className="pb-12 md:pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* head text */}
        <Title as="h1" title={"Courses"} subtitle={"Our All Courses"} />

        {/* card section */}
        <div className=" my-4 gap-5 grid grid-cols-1 md:grid-cols-3 ">
          {courses.filter((c) => !c.hidden).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
