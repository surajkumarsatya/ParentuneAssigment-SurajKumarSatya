import Skeleton from "./Skeleton";

export default function AuthorCardSkeleton() {
  return (
    <div className="my-6 flex flex-wrap gap-4">
      {[1, 2].map((item) => (
        <div
          key={item}
          className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm"
        >
          {/* Avatar */}
          <Skeleton className="h-10 w-10 rounded-full" />

          {/* Text */}
          <div className="space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}