import Link from "next/link";
import { connection } from "next/server";
import prisma from "@/lib/prisma";

export default async function Page() {
  await connection();
  const articles = await prisma.article.findMany({
    where: { publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <header className="flex flex-wrap items-baseline justify-between gap-4 border-b pb-5">
        <h1 className="text-4xl font-semibold">Beast News</h1>
        <Link href="/editorial" className="text-sm underline">
          Editorial desk
        </Link>
      </header>
      <section className="grid gap-5 pt-6">
        <h2 className="text-2xl font-semibold">Latest news</h2>
        {articles.length === 0 && <p>No articles have been published yet.</p>}
        {articles.map((article) => (
          <article key={article.id} className="grid gap-2 border-b pb-5">
            <p className="text-sm text-muted-foreground">{article.category}</p>
            <h3 className="text-xl font-semibold">{article.headline}</h3>
            <p>{article.summary}</p>
            <details className="grid gap-2">
              <summary className="cursor-pointer underline">
                Read article
              </summary>
              <p className="mt-2 whitespace-pre-wrap">{article.content}</p>
            </details>
          </article>
        ))}
      </section>
    </main>
  );
}
