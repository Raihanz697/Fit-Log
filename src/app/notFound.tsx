import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#0b0c0f] px-4 py-20 text-white">
      <div className="space-y-4 text-center">
        <p className="text-8xl font-black text-[#ccff00]">404</p>
        <h1 className="text-2xl font-bold uppercase tracking-wide">
          Missed the rep
        </h1>
        <p className="mx-auto max-w-sm text-sm text-gray-400">
          This page doesn&apos;t exist. Head back to the library and pick a lift.
        </p>
        <Link
          href="/"
          className="inline-block rounded-full bg-[#ccff00] px-6 py-2.5 text-sm font-bold text-black hover:bg-[#dcff55]"
        >
          Back to workouts
        </Link>
      </div>
    </main>
  );
}