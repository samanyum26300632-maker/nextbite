import Link from "next/link";

export default function NotFound() {
  return (
    <main className="status-page">
      <h1>Recipe not found</h1>
      <p>We couldn't find that recipe. It may have moved or no longer exists.</p>
      <Link href="/" className="status-link">
        Browse all recipes
      </Link>
    </main>
  );
}
