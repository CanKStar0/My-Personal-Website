import { Suspense } from "react";
import type { Metadata } from "next";
import { TvPlayer } from "./tv-player";

export const metadata: Metadata = {
  title: "TV İzle",
  robots: {
    index: false,
    follow: false,
  },
};

export default function IzlePage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950 text-zinc-300">
          Oynatıcı yükleniyor...
        </div>
      }
    >
      <TvPlayer />
    </Suspense>
  );
}
