import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-cream px-4 text-center">
      <div>
        <p className="text-6xl font-black text-sun">404</p>
        <h1 className="mt-3 text-2xl font-black text-ink">Бет табылмады · Страница не найдена</h1>
        <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-sun px-6 font-extrabold text-ink">
          Басты бет · Главная
        </Link>
      </div>
    </main>
  );
}
