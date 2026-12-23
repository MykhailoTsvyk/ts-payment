export default function Footer() {
  return (
    <footer className="mt-8 border-t border-stone-200">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 py-8 text-sm text-stone-600">
        <p>TS Payment, a demo store for imaginary time</p>
        <a
          href="https://github.com/MykhailoTsvyk/ts-payment"
          className="transition-colors hover:text-stone-900"
        >
          Source code on GitHub
        </a>
      </div>
    </footer>
  );
}
