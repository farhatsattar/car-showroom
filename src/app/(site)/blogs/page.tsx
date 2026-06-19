import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import { blogs } from "@/data/blogs";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: `Blogs | ${siteConfig.name}`,
  description: `Latest news, reviews, and tips from ${siteConfig.name} showroom.`,
};

export default function BlogsPage() {
  return (
    <div className="bg-zinc-950 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Blogs"
          subtitle="Stay updated with the latest Jetour news, reviews, and automotive insights."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-all hover:border-orange-500/50"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-3 text-sm">
                  <span className="rounded-full bg-orange-500/20 px-3 py-1 text-orange-400">
                    {blog.category}
                  </span>
                  <span className="text-gray-500">{blog.date}</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-orange-400">
                  {blog.title}
                </h3>
                <p className="mb-4 text-gray-400">{blog.excerpt}</p>
                <Link
                  href="#"
                  className="text-sm font-semibold text-orange-400 hover:text-orange-300"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
