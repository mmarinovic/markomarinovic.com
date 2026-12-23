import Image from 'next/image'

const shared = { width: 160, height: 160, alt: '', priority: true, unoptimized: true }

export function Portrait({ className, imageClassName }: { className: string; imageClassName: string }) {
  return (
    <span aria-hidden="true" className={`relative block aspect-square shrink-0 ${className}`}>
      <Image {...shared} src="/portrait-black-small.jpg" className={`portrait-light size-full object-cover ${imageClassName}`} />
      <Image {...shared} src="/portrait-white-small.jpg" className={`portrait-dark absolute inset-0 size-full object-cover ${imageClassName}`} />
    </span>
  )
}
