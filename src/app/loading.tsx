export default function Loading() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-200 mx-auto px-4 py-16">
        <div className="mb-4">
          <div className="h-4 w-48 bg-surface rounded-md animate-pulse" />
        </div>
        <div className="p-6 bg-surface rounded-lg border border-border">
          <div className="flex flex-col gap-4">
            <div className="h-9 w-full bg-background rounded-md animate-pulse" />
            <div className="h-9 w-full bg-background rounded-md animate-pulse" />
            <div className="h-9 w-full bg-background rounded-md animate-pulse" />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="min-h-20 p-4 bg-surface rounded-lg border border-border">
              <div className="h-4 w-3/4 bg-background rounded animate-pulse mb-2" />
              <div className="h-3 w-1/4 bg-background rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}