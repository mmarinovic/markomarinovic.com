import Image from 'next/image'

/** Marko's portrait for the current theme. `className` sets the size, `imageClassName` the corners. */
export function Portrait({ className, imageClassName }: { className: string; imageClassName: string }) {
  return (
    <span className={`relative block shrink-0 ${className}`}>
      <Image
        src="/portrait-black.jpg"
        alt="Black and white portrait of Marko Marinović"
        width={1024}
        height={1024}
        priority
        unoptimized
        className={`portrait-light size-full object-cover ${imageClassName}`}
      />
      <Image
        src="/portrait-white.jpg"
        alt=""
        aria-hidden="true"
        width={1024}
        height={1024}
        priority
        unoptimized
        className={`portrait-dark absolute inset-0 size-full object-cover ${imageClassName}`}
      />
    </span>
  )
}
