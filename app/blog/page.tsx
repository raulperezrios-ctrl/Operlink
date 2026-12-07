import type { Metadata } from "next";
import Link from "next/link";
import { posts, formatDate } from "./posts";

export const metadata: Metadata = {
  title: "Blog | OperLink",
  description:
    "Artículos para operadores de maquinaria pesada y empresas que los contratan en México.",
  alternates: { canonical: "https://operlink.mx/blog" },
};

export default function BlogPage() {
  const ordered = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Blog de OperLink</h1>
      <p className="text-gray-600 mb-8">
        Artículos para operadores de maquinaria pesada y para las empresas que
        los contratan en México.
      </p>
      <div className="space-y-6">
        {ordered.map((post) => (
          <article key={post.slug} className="border-b border-gray-200 pb-6">
            <p className="text-sm text-gray-500 mb-1">{formatDate(post.date)}</p>
            <h2 className="text-xl font-semibold mb-2">
              <Link href={"/blog/" + post.slug} className="hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="text-gray-700">{post.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
