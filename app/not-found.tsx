import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="font-mono text-xs tracking-[0.3em] text-[#888888] mb-4">
        SIGNAL ERROR // 404
      </div>
      <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight mb-4">
        SECTOR UNKNOWN
      </h1>
      <p className="font-mono text-xs sm:text-sm text-white/60 tracking-widest max-w-md mb-8">
        THE REQUESTED COORDINATES DO NOT EXIST IN THE PHYSICAL ARENA.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full border border-white/20 bg-white/5 font-mono text-xs tracking-widest uppercase hover:bg-white/10 hover:border-[#00F0FF] transition-all"
      >
        RETURN TO ORIGIN
      </Link>
    </div>
  );
}

