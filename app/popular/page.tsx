import prisma from "@/lib/prisma";

export default async function PopularPage() {
  const articles = await prisma.article.findMany({
    orderBy: {
      views: {
        _count: "desc",
      },
    },
    include: {
      _count: {
        select: {
          views: true,
        },
      },
    },
  });

  return (
    <main>
      <h1>Popular Articles</h1>

      {articles.map((article) => (
        <div key={article.id}>
          <h2>{article.headline}</h2>
          <p>{article._count.views} views</p>
        </div>
      ))}
    </main>
  );
}