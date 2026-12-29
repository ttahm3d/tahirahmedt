import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), "posts", `${slug}.md`);
  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data: metadata } = matter(fileContent);

  return {
    title: metadata.title ?? slug,
    description: metadata.description ?? `Blog post by Tahir Ahmed T (tahirahmedt)`,
    alternates: {
      canonical: `/blogs/${slug}`,
    },
    openGraph: {
      title: metadata.title ?? slug,
      description: metadata.description,
      url: `https://tahirahmedt.com/blogs/${slug}`,
      type: "article",
      publishedTime: metadata.date,
    },
  };
}

export async function generateStaticParams() {
  const postsDir = path.join(process.cwd(), "posts");
  const files = fs.readdirSync(postsDir);
  return files.map((file) => ({
    slug: file.replace(/\.md$/, ""),
  }));
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), "posts", `${slug}.md`);
  const fileContent = fs.readFileSync(filePath, "utf8");

  const { data: metadata, content } = matter(fileContent);
  const processedContent = await remark().use(html).process(content);
  const contentHtml = processedContent.toString();

  return (
    <article className="max-w-6xl mx-auto px-4 py-12">
      <h1>{metadata.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </article>
  );
}
