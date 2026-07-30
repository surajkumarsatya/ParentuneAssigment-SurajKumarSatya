import Image from "next/image";

interface AuthorCardProps {
  label: "Author" | "Reviewed By";
  name: string;
  designation?: string;
  avatar: string;
}

export default function AuthorCard({
  label,
  name,
  designation,
  avatar,
}: AuthorCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm">
      <div className="relative h-10 w-10 overflow-hidden rounded-full">
        <Image
          src={avatar}
          alt={name}
          fill
          className="object-cover"
          sizes="40px"
        />
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-1 mb-[1px]">
            <p className="text-[12px] font-medium text-[#242F35] leading-[12px]">
                {label}:
            </p>

            <p className="truncate text-[12px] font-medium text-[#242F35] leading-[12px]">
                {name}
            </p>
        </div>

        {designation ? (
            <p className="truncate text-xs text-black">
                {designation}
            </p>
            ):
            (
            <p className="text-[8px] font-normal text-[#787878]">
                MSc
            </p>
        )}
      </div>
    </div>
  );
}