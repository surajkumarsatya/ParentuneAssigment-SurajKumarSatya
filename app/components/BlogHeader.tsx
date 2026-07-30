"use client";

import { useRouter } from "next/navigation";
import Breadcrumb from "./Breadcrumb";
import { ChevronLeft } from 'lucide-react';

interface BlogHeaderProps {
  title: string;
  summary: string;
  ageGroup: string;
  views: string;
}

export default function BlogHeader({
  title,
  summary,
  ageGroup,
  views,
}: BlogHeaderProps) {
  const router = useRouter();

  return (
    <header className="space-y-5">
      {/* Top Header */}
      <div className="flex items-center gap-[10px]">
        <button
          onClick={() => router.back()}
          className="rounded-full transition text-gray-500"
          aria-label="Go Back"
        >
          <ChevronLeft size={24} />
        </button>

        <h1 className="text-[21px] leading-none text-gray-900 font-medium">
          Blogs and Vlogs
        </h1>
      </div>

      {/* Breadcrumb */}
      <Breadcrumb title={title} />

      {/* Blog Title */}
      <h2 className="text-[18px] font-bold leading-[24px] text-[#242F35]">
        {title}
      </h2>

      {/* Summary */}
      <p className="text-[14px] font-normal text-[#242F35] leading-[20px]">
        {summary}
      </p>

      {/* Age Group & Views */}
      <div className="flex items-center justify-between pb-4 text-gray-600">
        <p className="text-[16px] leading-none font-normal">
          <span className="text-[16px] leading-none font-normal">Age Group:</span>{" "}
          {ageGroup}
        </p>

        <p className="text-[16px] leading-[26px] font-normal">
          {views} views
        </p>
      </div>
    </header>
  );
}