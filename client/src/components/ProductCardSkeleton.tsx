export default function ProductCardSkeleton() {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/40 p-4 shadow-sm">
      <div className="mb-3 aspect-[20/11] w-full rounded-xl bg-stone-300" />
      <div className="my-1 h-4 w-3/4 rounded bg-stone-300" />
      <div className="mt-2 mb-1 h-3 w-full rounded bg-stone-300" />
      <div className="mt-4 flex items-center justify-between">
        <div className="h-4 w-12 rounded bg-stone-300" />
        <div className="h-8 w-12 rounded-lg bg-stone-300" />
      </div>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/80 to-transparent motion-reduce:animate-none" />
    </div>
  );
}
