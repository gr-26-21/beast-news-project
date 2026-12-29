import Search from "@/components/search";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8">
        <Search />
        {/* <CategoryFilter /> */}
      </div>
    </main>
  );
}
