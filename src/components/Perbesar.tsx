import { Maximize2, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { useBahasa } from "../bahasa";

/** Tangkapan layar yang bisa dibuka dalam ukuran penuh. `besar` baru dimuat setelah dibuka. */
export function Perbesar({ nama, besar, children }: { nama: string; besar: ReactNode; children: ReactNode }) {
  const { t } = useBahasa();
  const dialog = useRef<HTMLDialogElement>(null);
  const [buka, setBuka] = useState(false);
  const tampilkan = () => {
    flushSync(() => setBuka(true));
    dialog.current?.showModal();
  };
  return (
    <>
      <button type="button" onClick={tampilkan} aria-label={t({ id: `Perbesar gambar ${nama}`, en: `Enlarge the ${nama} screenshot` })} className="group relative block size-full focus-visible:-outline-offset-3">
        {children}
        <span aria-hidden className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-lg border border-line bg-bg/85 text-ink transition-colors group-hover:border-acc group-hover:text-acc">
          <Maximize2 size={17} strokeWidth={1.75} />
        </span>
      </button>
      <dialog ref={dialog} aria-label={nama} onClose={() => setBuka(false)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="perbesar m-auto max-h-[calc(100dvh-24px)] w-[1220px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-2xl border border-rule bg-card text-ink open:flex">
        {buka && (
          <>
            <div className="flex flex-none items-center justify-between gap-4 border-b border-rule py-1.5 pr-1.5 pl-[18px]">
              <p className="font-medium">{nama} <span className="ml-1.5 text-[0.88rem] font-normal text-muted min-[1180px]:hidden">{t({ id: "Geser untuk melihat semuanya", en: "Drag sideways to see it all" })}</span></p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={t({ id: "Tutup gambar", en: "Close image" })} className="grid size-11 flex-none place-items-center rounded-lg text-muted transition-colors hover:text-ink focus-visible:-outline-offset-3">
                <X size={20} strokeWidth={1.75} aria-hidden />
              </button>
            </div>
            <div tabIndex={0} role="group" aria-label={t({ id: `Gambar ${nama}`, en: `${nama} image` })} className="min-h-0 overflow-auto overscroll-contain focus-visible:-outline-offset-3">{besar}</div>
          </>
        )}
      </dialog>
    </>
  );
}
