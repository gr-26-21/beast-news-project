import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getSessionWithPermission } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";
import { deleteDraft, setPublished } from "./actions";
import { ArticleForm } from "./article-form";
import { SignIn } from "./sign-in";

export default async function EditorialPage() {
  const { session, allowed } = await getSessionWithPermission({
    news: ["publish"],
  });
  const articles = allowed
    ? await prisma.article.findMany({ orderBy: { updatedAt: "desc" } })
    : [];

  return (
    <main className="mx-auto grid max-w-3xl gap-6 px-5 py-10">
      <Link href="/" className="text-sm underline">
        Beast News
      </Link>
      <h1 className="text-3xl font-semibold">Article management</h1>
      {!session && <SignIn />}
      {session && !allowed && (
        <p>Your account needs editor permissions to manage articles.</p>
      )}
      {allowed && (
        <>
          <section className="grid gap-4 rounded-lg border p-5">
            <h2 className="text-xl font-semibold">New article</h2>
            <ArticleForm />
          </section>
          <section className="grid gap-3">
            <h2 className="text-xl font-semibold">Articles</h2>
            {articles.length === 0 && <p>No articles yet.</p>}
            {articles.map((article) => (
              <details key={article.id} className="rounded-lg border p-5">
                <summary className="cursor-pointer">
                  {article.headline} ·{" "}
                  {article.publishedAt ? "Published" : "Draft"}
                </summary>
                <div className="mt-4 grid gap-4">
                  <ArticleForm article={article} />
                  <div className="flex flex-wrap gap-2">
                    <form
                      action={setPublished.bind(
                        null,
                        article.id,
                        !article.publishedAt
                      )}
                    >
                      <Button type="submit" variant="outline">
                        {article.publishedAt ? "Unpublish" : "Publish"}
                      </Button>
                    </form>
                    {!article.publishedAt && (
                      <form action={deleteDraft.bind(null, article.id)}>
                        <Button type="submit" variant="destructive">
                          Delete draft
                        </Button>
                      </form>
                    )}
                  </div>
                </div>
              </details>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
