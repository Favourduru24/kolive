
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";


import Image from "next/image";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { blogPosts } from "@/libs/contents/data";

interface BlogCardProps {
  category: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  color: "green" | "blue" | "orange";
  image: string;
}

const colorStyles = {
  green: "bg-brand-green",
  blue: "bg-brand-blue",
  orange: "bg-brand-orange",
};

function BlogCard({
  category,
  title,
  description,
  date,
  readTime,
  color,
  image,
}: BlogCardProps) {
  return (
    <article className="group min-w-0">

      {/* Image Area */}
      <div
        className={`relative mb-5 flex h-[200px] items-center justify-center overflow-hidden rounded-card sm:h-[220px] ${colorStyles[color]}`}
      >

        {/* Decorative circle */}
        <div className="absolute h-36 w-36 rounded-full border border-white/30" />

        <div className="relative h-36 w-36 overflow-hidden rounded-full border-[5px] border-white/80 shadow-soft transition-transform duration-500 group-hover:scale-110">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-extrabold text-ink">
          {category}
        </span>

      </div>

      {/* Content */}
      <div className="px-1">

        <div className="flex items-center gap-3 text-[11px] font-bold text-ink-soft">
          <span>{date}</span>
          <span className="h-1 w-1 rounded-full bg-brand-primary" />
          <span className="inline-flex items-center gap-1">
            <Clock3 size={11} />
            {readTime}
          </span>
        </div>

        <h3 className="mt-3 text-base font-black leading-snug tracking-tight text-ink transition-colors group-hover:text-brand-primary">
          {title}
        </h3>

        <p className="mt-2 text-[16px] font-medium leading-[1.8] text-ink-soft">
          {description}
        </p>

        <Link
          href="/blog"
          className="mt-4 inline-flex items-center gap-2 text-[12px] font-extrabold text-ink transition-colors hover:text-brand-primary"
        >
          Read Article
          <ArrowUpRight size={13} />
        </Link>

      </div>

    </article>
  );
}


export default function BlogSection() {
    
  return (
    <section id="blog" className="section-container py-20 sm:py-28">

      {/* Heading */}
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

        <div className="max-w-[500px]">

          <span className="eyebrow mb-5 text-brand-primary">
            <Sparkles size={13} />
            Learning & Inspiration
          </span>

          <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl">
            Expert insights and everyday inspiration for families.
          </h2>

          <p className="mt-3 max-w-[380px] text-sm font-medium leading-6 text-ink-soft">
            Practical advice, thoughtful ideas and helpful resources
            to support your child's growth.
          </p>

        </div>

        <Link
          href="/blog"
          className="inline-flex w-fit items-center gap-3 rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold text-white transition-all hover:bg-brand-primary"
        >
          View All Articles
          <ArrowRight size={13} />
        </Link>

      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {blogPosts.map((post) => (
          <BlogCard
            key={post.title}
            {...post}
          />
        ))}

      </div>

    </section>
  );
}
