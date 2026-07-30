import BlogHeader from "@/app/components/BlogHeader";
import AuthorCard from "@/app/components/AuthorCard";
import BlogContent from "@/app/components/BlogContent";

interface PageProps {
  params: Promise<{
    itemId: string;
  }>;
}

export default async function BlogPage({ params }: PageProps) {
  const { itemId } = await params;

  await new Promise((resolve) => setTimeout(resolve, 3000));
  const res = await fetch(
    `https://qa7.parentune.com/api/blog/blogs/v4/blog?itemId=${itemId}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blog");
  }

  const blog = await res.json();

  return (
    <main className="mx-auto max-w-2xl px-5 py-8 bg-white">
      <BlogHeader
        title={blog.title}
        summary={blog.summary.replace(/<[^>]+>/g, "")}
        ageGroup={blog.primaryAgeGroup}
        views={blog.viewsCount}
      />

      <div className="mb-6 flex flex-wrap gap-4">
        <AuthorCard
          label="Author"
          name={blog.bloggerName}
          avatar={blog.bloggerAvatar}
        />

        {blog.reviewedBy?.name && (
          <AuthorCard
            label="Reviewed By"
            name={blog.reviewedBy.name}
            avatar={blog.reviewedBy.avatar}
            designation={blog.reviewedBy.designation}
          />
        )}
      </div>

      <BlogContent
        image={blog.thumb}
        publishedDate={blog.pDate}
        updatedDate={blog.cdate}
        isLoginRequired={blog.isLoginRequired}
        description={blog.description}
      />
    </main>
  );
}