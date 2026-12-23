"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogCategory } from "@/data/blogs";

export interface BlogSummary {
  slug: string;
  title: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  metaDescription: string;
}

export function BlogBrowser({
  posts,
  categories,
}: {
  posts: BlogSummary[];
  categories: BlogCategory[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.metaDescription.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls */}
      <div className="rounded-xl border border-[#E5E0D3] bg-[#F8F5EC] p-5 space-y-4">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687586]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 120+ construction guides (e.g., Rishikesh resort, waterproofing, budget, Haridwar)..."
            aria-label="Search construction articles"
            className="w-full rounded-md border border-[#E5E0D3] bg-white pl-10 pr-4 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "bg-[#D9A62E] text-[#1E293B]"
                : "bg-white border border-[#E7DFCE] text-[#1E293B] hover:border-[#D9A62E]"
            }`}
          >
            All ({posts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#D9A62E] text-[#1E293B]"
                  : "bg-white border border-[#E7DFCE] text-[#1E293B] hover:border-[#D9A62E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-[#687586]">
        Showing {filtered.length} of {posts.length} articles
      </p>

      {/* Article Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col rounded-lg border border-[#E5E0D3] bg-white p-6 hover:border-[#D9A62E] hover:shadow-md transition-all"
          >
            <span className="inline-block self-start rounded bg-[#F8F5EC] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#071D38] mb-3">
              {post.category}
            </span>
            <h2 className="font-display text-2xl font-bold text-[#071D38] mb-2 leading-snug">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-[#D9A62E] transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-sm text-[#687586] leading-relaxed flex-1 line-clamp-3">
              {post.metaDescription}
            </p>
            <div className="mt-5 pt-4 border-t border-[#E5E0D3] flex items-center justify-between text-xs text-[#687586]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#D9A62E]" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#D9A62E]" />
                  {post.readTime}
                </span>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-[#071D38] hover:text-[#D9A62E]"
              >
                Read
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
