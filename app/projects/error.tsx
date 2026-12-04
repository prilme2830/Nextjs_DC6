"use client"; // This directive indicates that the component should be rendered on the client side.
import Link from "next/link"; // Importing the Link component from Next.js for client-side navigation.

export default function Error({
    error,
    retry,
}: {error: Error; retry: () => void}) {
    return(
        <main className="p-8">
            <h1 className="text-2xl font-bold text-red-500">An error occurred</h1>
            <p className="mt-2 text-gray-400">{error.message}</p>
            <button
                onClick={retry}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Retry
            </button>
            
            <Link href="/" className="mt-4 inline-block text-blue-500 hover:underline">
                Back to Home
            </Link>

        </main>
    );
}