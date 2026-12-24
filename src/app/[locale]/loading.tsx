export default function LocaleRouteLoading() {
  return (
    <div aria-busy="true" className="min-h-[60dvh] bg-canvas">
      <div className="border-b border-hairline-dark bg-obsidian">
        <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 lg:px-10">
          <div className="h-3 w-36 animate-pulse bg-hairline-dark" />
          <div className="mt-4 h-10 w-2/3 max-w-md animate-pulse bg-hairline-dark" />
          <div className="mt-3 h-4 w-full max-w-xl animate-pulse bg-graphite" />
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="h-64 animate-pulse border border-hairline bg-surface lg:col-span-3" />
          <div className="space-y-4 lg:col-span-9">
            <div className="h-72 animate-pulse border border-hairline bg-surface" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-32 animate-pulse border border-hairline bg-surface" />
              <div className="h-32 animate-pulse border border-hairline bg-surface" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
