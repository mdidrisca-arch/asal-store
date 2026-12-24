import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-28 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="text-4xl font-medium mb-4">Page not found</h1>
      <p className="text-muted mb-8">The page you're looking for has moved or doesn't exist.</p>
      <Link href="/shop" className="btn btn-dark">Go to the shop</Link>
    </div>
  );
}
