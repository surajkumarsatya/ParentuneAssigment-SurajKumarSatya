import Link from "next/link";

interface BreadcrumbProps {
  title: string;
}

export default function Breadcrumb({ title }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 text-[14px] text-[#242F35]/60 font-medium leading-[28px] tracking-[0.08em]"
    >
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link
            href="/"
            className="hover:text-black transition-colors"
          >
            Home
          </Link>
        </li>

        <li>&gt;</li>

        <li>
          <Link
            href="/blog"
            className="hover:text-black transition-colors"
          >
            Blog
          </Link>
        </li>

        <li>&gt;</li>

        <li
          className="font-[14px] font-medium text-[#242F35]/60"
          title={title}
        >
          {title}
        </li>
      </ol>
    </nav>
  );
}