import Image from "next/image";
import React from "react";
import courses from "@/data/courses.json";
import CourseCard from "@/app/courses/_components/CourseCard";
import Link from "next/link";
import PremiumCard from "@/components/sections/PremiumCard";
import Title from "@/components/ui/Title";
const CoursesSection = () => {
  return (
    <section id="courses" className="bg-white pb-12 md:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* head text */}
        <Title as="h1" title={"Courses"} subtitle={"Our All Courses"} />

        {/* card section */}
        <div className="my-4 grid grid-cols-1 gap-5 md:grid-cols-3">
          {courses
            .filter((c) => !c.hidden)
            .map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
