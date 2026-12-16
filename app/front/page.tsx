export default function FrontPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <section className="mb-16"></section>
        {/* Popular */}
        <section className="mb-16">
          <h2 className="mb-6 text-4xl font-black">Popular News</h2>
          {/* <PopularArticles /> */}
        </section>

        {/* Latest */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold">Latest Stories</h2>
          {/* <LatestArticles /> */}
        </section>

        {/* Editors Choice */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold">Editors Choice</h2>
          {/* <EditorsArticle /> */}
        </section>

        {/* Traffic Banner */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold">Trafik Banner</h2>
        </section>
      </div>
    </main>
  )
}
