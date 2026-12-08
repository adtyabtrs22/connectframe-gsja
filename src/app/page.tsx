import Link from "next/link";
import { Camera, Heart, Images } from "lucide-react";

export default function HomePage() {
  return (
    <main className="bg-soft-grid flex flex-1 flex-col items-center justify-between px-4 py-8 sm:py-12">
      <div />

      {/* Kartu Utama Wedding */}
      <div className="w-full max-w-md rounded-[2rem] border-2 border-[#C9A24D]/60 bg-white p-7 text-center shadow-[0_14px_40px_rgba(45,68,54,0.12)] sm:p-9">
        <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/70 bg-[#2D4436] px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-[#F5E6C4]">
          <Heart className="h-3.5 w-3.5 fill-[#C9A24D] text-[#C9A24D]" aria-hidden="true" />
          The Wedding • 12.12.26
        </div>

        <h1 className="text-3xl font-black tracking-tight text-[#2D4436] sm:text-4xl">
          Grace &amp; Freddy
        </h1>
        <p className="mt-2 text-sm font-medium text-[#4A6153] sm:text-base">
          Abadikan momen bahagia di hari pernikahan kami. Pilih frame, foto 4 gaya seru, dan
          kenanganmu otomatis tersimpan ke album!
        </p>

        {/* Tombol Kamera Utama */}
        <div className="my-7 flex flex-col items-center">
          <Link
            href="/booth"
            className="animate-soft-pulse flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#C9A24D] bg-[#2D4436] text-[#FAF7F0] shadow-xl transition hover:bg-[#385544] active:translate-y-0.5"
            aria-label="Mulai Foto"
          >
            <Camera className="h-12 w-12 stroke-[2.2]" aria-hidden="true" />
          </Link>

          <Link
            href="/booth"
            className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[#2D4436] bg-[#2D4436] px-7 py-2.5 text-sm font-extrabold uppercase tracking-wide text-[#FAF7F0] shadow-[3px_3px_0px_#C9A24D] transition hover:bg-[#385544]"
          >
            Klik Untuk Mulai Foto
          </Link>
        </div>

        {/* Alur 3 Langkah Singkat */}
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8DEC8] bg-[#FAF7F0] p-3 text-xs font-bold text-[#2D4436]">
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2D4436] text-[#FAF7F0]">
              1
            </span>
            <span>Pilih Frame</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C9A24D] text-white">
              2
            </span>
            <span>Foto 4 Gaya</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4A6B57] text-white">
              3
            </span>
            <span>Auto Simpan</span>
          </div>
        </div>

        {/* Tombol Galeri Bersama */}
        <Link
          href="/gallery"
          className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#E2D9C5] bg-[#FAF7F0] px-5 py-3 text-sm font-extrabold text-[#2D4436] transition hover:border-[#C9A24D] hover:bg-[#F3EDE0]"
        >
          <Images className="h-4 w-4 text-[#B68B35]" aria-hidden="true" />
          Lihat Album Momen Acara Pernikahan
        </Link>
      </div>

      {/* Footer halus untuk Admin */}
      <footer className="mt-8 text-center text-xs text-[#7D8F83]">
        <Link href="/admin" className="underline-offset-4 hover:text-[#2D4436] hover:underline">
          Panel Admin (Kelola Frame)
        </Link>
      </footer>
    </main>
  );
}
