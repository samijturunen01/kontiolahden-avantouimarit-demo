/**
 * "Ranta vuoden ympäri" – the club's own photos of the shore through the seasons, with an
 * accessible fullscreen viewer (native <dialog>: focus trap, Escape, arrow keys).
 */
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'

export interface GalleryItem {
  name: ImageName
  alt: string
  caption: string
}

export function Gallery({ items, label }: { items: readonly GalleryItem[]; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const opener = useRef<HTMLButtonElement | null>(null)

  const open = (i: number, el: HTMLButtonElement) => {
    opener.current = el
    setIndex(i)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = (d: number) => setIndex((i) => (i + d + items.length) % items.length)
  const item = items[index]

  return (
    <>
      <ul className="grid auto-rows-[11rem] grid-cols-2 gap-2.5 sm:auto-rows-[14rem] md:grid-cols-4 lg:auto-rows-[16rem]" aria-label={label}>
        {items.map((it, i) => (
          <li key={it.name} className={i === 0 ? 'col-span-2 row-span-2' : i === 3 ? 'md:col-span-2' : ''}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group reveal-img relative block size-full overflow-hidden rounded-md bg-lake-2"
              aria-label={`Avaa kuva: ${it.caption}`}
            >
              <ResponsiveImage
                name={it.name}
                alt=""
                fill
                sizes={i === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
                imgClassName="size-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lake/85 to-transparent px-3 pt-8 pb-2.5 text-left text-sm font-medium text-paper opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                {it.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Kuvakatselu"
        onClose={() => opener.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        className="m-auto max-h-[100svh] w-full max-w-[min(96vw,1400px)] bg-transparent p-0 text-paper backdrop:bg-lake/92"
      >
        <figure className="relative flex flex-col items-center gap-3 p-3 sm:p-6">
          <div className="relative w-full">
            <ResponsiveImage
              key={item.name}
              name={item.name}
              alt={item.alt}
              sizes="96vw"
              imgClassName="mx-auto max-h-[78svh] w-auto rounded-md object-contain"
            />
          </div>
          <figcaption className="text-center text-base text-paper/90">
            {item.caption} <span className="text-paper/60">({index + 1} / {items.length})</span>
          </figcaption>
          <div className="flex gap-3">
            <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full bg-paper/12 hover:bg-paper/25" aria-label="Edellinen kuva">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full bg-paper/12 hover:bg-paper/25" aria-label="Seuraava kuva">
              <ChevronRight aria-hidden="true" />
            </button>
            <button type="button" onClick={close} className="grid size-12 place-items-center rounded-full bg-glow text-lake hover:bg-glow-light" aria-label="Sulje kuvakatselu">
              <X aria-hidden="true" />
            </button>
          </div>
        </figure>
      </dialog>
    </>
  )
}
