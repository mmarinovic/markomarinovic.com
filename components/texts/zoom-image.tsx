'use client'

import Image from 'next/image'
import { useRef } from 'react'

/** An article image that opens full size in a modal when clicked. Escape or any click closes it. */
export function ZoomImage({ src, alt, className }: { src: string; alt: string; className: string }) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Enlarge image: ${alt}`}
        className="block w-full cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      >
        <Image src={src} alt={alt} width={0} height={0} unoptimized className={className} />
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        closedby="any"
        className="zoom m-auto max-h-none max-w-none bg-transparent p-0"
      >
        <form method="dialog">
          <button type="submit" aria-label="Close" className="block cursor-zoom-out">
            <Image
              src={src}
              alt={alt}
              width={0}
              height={0}
              unoptimized
              className="block h-auto max-h-[94vh] w-auto max-w-[96vw] rounded-lg object-contain shadow-2xl"
            />
          </button>
        </form>
      </dialog>
    </>
  )
}
