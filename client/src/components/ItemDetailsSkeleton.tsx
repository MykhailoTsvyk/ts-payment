interface ItemDetailsSkeletonProps {
  withImage: boolean;
}

export default function ItemDetailsSkeleton({ withImage }: ItemDetailsSkeletonProps) {
  return (
    <div
      className={`relative grid items-center gap-8 overflow-hidden rounded-2xl border border-white/70 bg-white/40 p-5 shadow-sm md:gap-10 md:p-8 ${
        withImage ? "md:grid-cols-2" : "mx-auto max-w-xl"
      }`}
    >
      {withImage && <div className="aspect-[20/11] w-full rounded-xl bg-stone-300" />}
      <div className="flex flex-col">
        <div className="h-9 w-3/4 rounded bg-stone-300" />
        <div className="mt-4 h-4 w-full rounded bg-stone-300" />
        <div className="mt-7 h-32 w-full rounded bg-stone-300" />
        <div className="mt-7 h-8 w-1/3 rounded bg-stone-300" />
        <div className="mt-5 h-12 w-full rounded-lg bg-stone-300" />
        <div className="mx-auto mt-4 h-3 w-1/2 rounded bg-stone-300" />
      </div>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/80 to-transparent motion-reduce:animate-none" />
    </div>
  );
}
