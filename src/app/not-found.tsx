import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#F1ECE2] px-6 text-[#151311]">
        <div className="max-w-md text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#6B655C]">
            404 — Page not found
          </p>
          <h1 className="mt-4 font-serif text-5xl">Off the grid.</h1>
          <Link
            href="/en"
            className="mt-8 inline-block rounded-full bg-[#151311] px-6 py-2.5 text-sm text-[#F1ECE2]"
          >
            Return home
          </Link>
        </div>
      </body>
    </html>
  );
}
