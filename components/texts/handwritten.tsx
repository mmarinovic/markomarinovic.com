import { Mynerve } from 'next/font/google'

const mynerve = Mynerve({ weight: '400', subsets: ['latin', 'latin-ext'], preload: false })

export function Handwritten({ text }: { text: string }) {
  return (
    <div className={`${mynerve.className} my-[1.6em] space-y-[0.8em] text-[24px] sm:text-[28px] leading-[1.5] text-foreground`}>
      {text.split(/\n\s*\n/).map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line">
          {paragraph}
        </p>
      ))}
    </div>
  )
}
