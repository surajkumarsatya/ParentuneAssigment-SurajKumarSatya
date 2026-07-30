import AuthorCardSkeleton from "@/app/components/AuthorCardSkeleton";
import BlogContentSkeleton from "@/app/components/BlogContentSkeleton";
import BlogHeaderSkeleton from "@/app/components/BlogHeaderSkeleton";


export default function Loading() {
  return (
    <main className="mx-auto w-2xl px-4 py-6 bg-white">
      <BlogHeaderSkeleton />
      <AuthorCardSkeleton />
      <BlogContentSkeleton />
    </main>
  );
}