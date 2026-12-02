import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function FrontTabsLine() {
  return (
    <div className="flex flex-col space-y-6 p-6">
      <h1 className="text-3xl font-bold">Front Page</h1>

      <Tabs defaultValue="popular" className="w-full">
        <TabsList variant="line">
          <TabsTrigger value="popular">Most Popular</TabsTrigger>
          <TabsTrigger value="latest">Latest</TabsTrigger>
          <TabsTrigger value="recent">Recently Visited</TabsTrigger>
          <TabsTrigger value="user">Editors Choice</TabsTrigger>
        </TabsList>

        <TabsContent value="popular">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border p-4">
              <h2 className="font-bold">Popular News</h2>
              <p>Check the most popular news.</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="latest">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border p-4">
              <h2 className="font-bold">Latest</h2>
              <p>Latest</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="recent">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border p-4">
              <h2 className="font-bold">Recent</h2>
              <p>Recent</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="user">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border p-4">
              <h2 className="font-bold">Editors Choice</h2>
              <p>Editors Choice.</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
