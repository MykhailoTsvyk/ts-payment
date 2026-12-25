export default function SubscriptionCardSkeleton() {
  return (
    <div className="relative flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/40 p-5 shadow-sm md:max-w-72 md:flex-1">
      <div className="my-1 h-4 w-1/2 rounded bg-stone-300" />
      <div className="mt-2 mb-1 h-3 w-3/4 rounded bg-stone-300" />
      <div className="mt-7 mb-1 h-7 w-2/3 rounded bg-stone-300" />
      <div className="mt-2 mb-1 h-3 w-1/2 rounded bg-stone-300" />
      <div className="mt-6 h-9 w-full rounded-lg bg-stone-300" />
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/80 to-transparent motion-reduce:animate-none" />
    </div>
  );
}
