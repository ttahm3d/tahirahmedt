import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import matter from "gray-matter";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Non-technical writing and notes by Tahir Ahmed T (tahirahmedt).",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blogs — Tahir Ahmed T (tahirahmedt)",
    description: "Non-technical writing and notes off Hashnode.",
    url: "https://tahirahmedt.com/blogs",
    type: "website",
  },
};

export default function BlogIndex() {
  const postsDir = path.join(process.cwd(), "posts");
  const files = fs.readdirSync(postsDir);
  const posts = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const fileContent = fs.readFileSync(path.join(postsDir, filename), "utf8");
    const { data: metadata } = matter(fileContent);

    return { slug, metadata };
  });

  return (
    <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="mb-10 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-12">
          Blogs
        </h1>
        <p className="text-gray-11">
          Non-technical writing and notes off Hashnode.
        </p>
      </div>
      <div className="space-y-4">
        {posts.map(({ slug, metadata }) => (
          <Link
            key={slug}
            href={`/blogs/${slug}`}
            className="block rounded-xl border border-gray-5 bg-gray-2/50 hover:bg-gray-2 hover:border-gray-7 p-5 transition-all duration-200 space-y-1.5"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="text-lg font-semibold text-gray-12">
                {metadata.title}
              </h2>
              <span className="font-mono text-xs text-gray-10 shrink-0">
                {metadata.date}
              </span>
            </div>
            {metadata.description && (
              <p className="text-sm text-gray-11 leading-relaxed">
                {metadata.description}
              </p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
