import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "./components/Breadcrumb";
import AuthorCard from "./components/AuthorCard";
import BlogHeader from "./components/BlogHeader";
import BlogContent from "./components/BlogContent";

export default function Home() {
  return (
//     <div>
//       <h1>Home</h1>
//       <Breadcrumb title={blog.title} />
//       <div className="mt-4 flex gap-3 overflow-x-auto">
//   <AuthorCard
//     label="Author"
//     name={blog.bloggerName}
//     avatar={blog.bloggerAvatar}
//   />

//   {blog.reviewedBy?.name && (
//     <AuthorCard
//       label="Reviewed By"
//       name={blog.reviewedBy.name}
//       avatar={blog.reviewedBy.avatar}
//       designation={blog.reviewedBy.designation}
//     />
//   )}
// </div>
// <BlogHeader
//   title={blog.title}
//   summary={blog.summary.replace(/<[^>]*>/g, "")}
//   ageGroup={blog.primaryAgeGroup}
//   views={blog.viewsCount}
// />
// <BlogContent
//   image={blog.thumb}
//   publishedDate={blog.pDate}
//   updatedDate={blog.cdate}
//   isLoginRequired={blog.isLoginRequired}
//   description={blog.description}
// />
//     </div>

<div>
  Home
</div>
  );
}
