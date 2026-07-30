import Skeleton from "./Skeleton";

export default function BlogContentSkeleton() {
  return (
    <section className="mt-6">
      {/* Featured Image */}
      <Skeleton className="mb-6 h-56 w-full rounded-2xl md:h-[420px]" />

      {/* Published & Updated */}
      <div className="mb-6 flex items-center justify-between">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-4 w-36" />
      </div>

      {/* Plus Member Banner */}
      <Skeleton className="mb-8 h-12 w-full rounded-lg" />

      {/* Article Content */}
      <div className="space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-5/6" />

        <div className="h-4" />

        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-10/12" />
        <Skeleton className="h-4 w-4/5" />

        <div className="h-4" />

        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-3/4" />

        <div className="h-4" />

        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
    </section>
  );
}