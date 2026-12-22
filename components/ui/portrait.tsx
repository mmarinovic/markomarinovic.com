import Image from 'next/image'

type Props = { className: string; imageClassName: string; small?: boolean }

export function Portrait({ className, imageClassName, small = false }: Props) {
  const suffix = small ? '-small' : ''
  const size = small ? 160 : 1024

  return (
    <span className={`relative block aspect-square shrink-0 ${className}`}>
      <Image
        src={`/portrait-black${suffix}.jpg`}
        alt={small ? '' : 'Black and white portrait of Marko Marinović'}
        width={size}
        height={size}
        priority
        unoptimized
        className={`portrait-light size-full object-cover ${imageClassName}`}
      />
      <Image
        src={`/portrait-white${suffix}.jpg`}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        priority
        unoptimized
        className={`portrait-dark absolute inset-0 size-full object-cover ${imageClassName}`}
      />
    </span>
  )
}
