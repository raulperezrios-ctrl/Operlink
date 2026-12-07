import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost, formatDate } from "../posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title + " | OperLink",
    description: post.description,
    alternates: { canonical: "https://operlink.mx/blog/" + post.slug },
  };
}

export default async function PostPage(props: Props) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: "OperLink" },
    publisher: { "@type": "Organization", name: "OperLink" },
    mainEntityOfPage: "https://operlink.mx/blog/" + post.slug,
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="text-sm mb-4">
        <Link href="/blog" className="text-gray-500 hover:underline">
          Volver al blog
        </Link>
      </p>
      <p className="text-sm text-gray-500 mb-1">{formatDate(post.date)}</p>
      <h1 className="text-3xl font-bold mb-6">{post.title}</h1>
      <div className="space-y-4 text-gray-800 leading-relaxed">
        {post.blocks.map((b, i) => {
          if (b.type === "h2")
            return (
              <h2 key={i} className="text-2xl font-semibold mt-8">
                {b.text}
              </h2>
            );
          if (b.type === "ul")
            return (
              <ul key={i} className="list-disc pl-6 space-y-1">
                {b.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
            );
          return <p key={i}>{b.text}</p>;
        })}
      </div>
      <div className="mt-10 border border-gray-200 rounded-lg p-6">
        <p className="font-semibold mb-2">¿Eres operador de maquinaria?</p>
        <p className="text-gray-700 mb-4">
          Regístrate gratis y que las empresas te encuentren.
        </p>
        <Link
          href="/registro-operador"
          className="inline-block bg-[#9A2120] text-white px-5 py-2 rounded-md"
        >
          Crear mi perfil gratis
        </Link>
      </div>
    </main>
  );
}
