import Image from "next/image";
import { Lock } from "lucide-react";

interface BlogContentProps {
  image: string;
  publishedDate: string;
  updatedDate: string;
  isLoginRequired: boolean;
  description: string;
}

export default function BlogContent({
  image,
  publishedDate,
  updatedDate,
  isLoginRequired,
  description,
}: BlogContentProps) {
  return (
    <section className="mt-6">
      {/* Blog Image */}
      <div className="relative mb-6 h-56 w-full overflow-hidden rounded-2xl md:h-[420px]">
        <Image
          src={image}
          alt="Blog Image"
          fill
          priority
          className="object-cover"
          sizes="(max-width:768px) 100vw, 900px"
        />
      </div>

      {/* Published & Updated */}
      <div className=" flex items-center justify-between text-sm text-gray-500">
        <p>
          <span className="font-normal text-[14px] leading-[26px] font-[#C4C4C4]">Published:</span>{" "}
          {publishedDate}
        </p>

        <p>
          <span className="font-normal text-[14px] leading-[26px] font-[#C4C4C4]">Updated:</span>{" "}
          {updatedDate}
        </p>
      </div>

      {/* Plus Member */}
      {isLoginRequired && (
        <div className="flex items-center gap-2 rounded-lg pt-[12px] pb-[18px] text-[14px] text-[#787878]">
            <div className="bg-yellow-100 p-2 rounded-full">
                <Lock size={16} />
            </div>
          <span className="font-medium">
            Only for PLUS members
          </span>
        </div>
      )}

      {/* Blog Body */}
      {/* <article
        className="
          prose
          prose-gray
          max-w-none

          prose-headings:font-bold
          prose-headings:text-gray-900

          prose-p:text-gray-700
          prose-p:leading-8

          prose-li:text-gray-700
          prose-a:text-blue-600

          prose-img:rounded-xl
        "
        dangerouslySetInnerHTML={{
          __html: description,
        }}
      /> */}

      <div
        className="text-[#242F35] text-sm font-normal leading-6 [&_p]:mb-4 [&_h3]:mb-[12px]"
        dangerouslySetInnerHTML={{ __html: description }}
        />
    </section>
  );
}