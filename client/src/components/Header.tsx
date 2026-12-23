import { Link } from "react-router";

export default function Header() {
  return (
    <header className="[view-transition-name:header] border-b border-stone-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <Link to="/" viewTransition className="text-lg font-semibold">
          TS Payment
        </Link>
      </div>
    </header>
  );
}
