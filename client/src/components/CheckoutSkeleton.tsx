export default function CheckoutSkeleton() {
  return (
    <div className="relative grid gap-8 overflow-hidden rounded-2xl border border-white/70 bg-white/40 p-5 shadow-sm md:grid-cols-2 md:gap-10 md:p-8">
      <div className="flex flex-col">
        <div className="h-7 w-36 rounded bg-stone-300" />
        <div className="mt-4 aspect-[20/11] w-full rounded-xl bg-stone-300" />
        <div className="mt-4 flex h-12 justify-between">
          <div className="flex w-1/2 flex-col">
            <div className="mt-1 h-4 w-full rounded bg-stone-300" />
            <div className="mt-3 h-3 w-1/2 rounded bg-stone-300" />
          </div>
          <div className="mt-1 h-4 w-14 rounded bg-stone-300" />
        </div>
        <div className="mt-4 flex h-[41px] justify-between border-t border-stone-900/10 pt-5">
          <div className="h-4 w-12 rounded bg-stone-300" />
          <div className="h-4 w-14 rounded bg-stone-300" />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="h-7 w-32 rounded bg-stone-300" />
        <div className="mt-4 h-5 w-12 rounded bg-stone-300" />
        <div className="mt-2 h-[46px] w-full rounded-lg bg-stone-300" />
        <div className="mt-8 h-7 w-24 rounded bg-stone-300" />
        <div className="mt-4 h-[102px] w-full rounded-lg bg-stone-300" />
        <div className="mt-8 h-12 w-full rounded-lg bg-stone-300" />
        <div className="mx-auto mt-4 h-4 w-1/2 rounded bg-stone-300" />
      </div>

      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/80 to-transparent motion-reduce:animate-none" />
    </div>
  );
}
