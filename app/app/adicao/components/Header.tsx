import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/adicao" className="text-lg font-semibold tracking-tight text-white">
          NumberGame
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/adicao"
            className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
          >
            Adição
          </Link>
          <Link
            href="/multiplicacao"
            className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
          >
            Multiplicação
          </Link>
        </nav>
      </div>
    </header>
  );
}
