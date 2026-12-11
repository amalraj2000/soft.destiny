// Shown while a lazy-loaded page downloads: pulsing logo and a sliding lime bar.
export default function RouteLoader() {
  return (
    <div role="status" aria-label="Loading page" className="grid min-h-[70vh] place-items-center bg-paper">
      <div className="flex flex-col items-center gap-5">
        <img src="/logo-mark.webp" alt="" width="46" height="40" className="h-12 w-auto animate-pulse" />
        <div className="relative h-1 w-32 overflow-hidden rounded-full bg-plum/10">
          <span className="absolute inset-y-0 w-1/3 animate-[route-bar_1.1s_ease-in-out_infinite] rounded-full bg-brand-600" />
        </div>
      </div>
    </div>
  )
}
