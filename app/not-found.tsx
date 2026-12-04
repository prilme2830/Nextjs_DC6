import Link from "next/link";

export default function NotFound() {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
        <p className="mt-2 text-gray-400">The page you are looking for does not exist.</p>
        <Link href="/" className="text-blue-500 hover:underline">
          Go back to Home
        </Link>
      </main>
    );
  }