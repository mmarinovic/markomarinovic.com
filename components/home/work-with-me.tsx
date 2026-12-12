import { email } from '@/lib/site'

const products = [
  { name: 'Cicamica', href: 'https://cicamica.hr', desc: 'storybooks written and illustrated by AI.' },
  { name: 'Totebot', href: 'https://totebot.ai', desc: 'AI assistants that sell inside online stores.' },
  { name: 'dobartek.hr', href: 'https://dobartek.hr', desc: 'online food delivery.' },
]

const offers = [
  {
    title: 'Applications',
    body: 'From the first version to the one your customers rely on. Shipped early, better every week.',
  },
  {
    title: 'Software architecture',
    body: 'Simple systems that stay simple as they grow. The hard decisions, made before they get expensive.',
  },
  {
    title: 'AI in your product',
    body: 'Chatbots, agents and features that do real work. Connected to your data, never careless with it.',
  },
]

export function WorkWithMe() {
  return (
    <section id="work-with-me" className="mt-20 sm:mt-28 scroll-mt-28">
      <div className="mb-6 border-b border-border pb-3">
        <h2 className="font-serif text-[26px] sm:text-[30px] leading-[1.15] tracking-[-0.015em] font-medium text-foreground">
          Work with me
        </h2>
      </div>

      <p className="max-w-[46ch] font-serif text-[21px] sm:text-[24px] leading-[1.4] tracking-[-0.01em] text-foreground">
        Most software is built fast or built right. You need both.
      </p>
      <p className="mt-4 max-w-[56ch] text-[16px] sm:text-[17px] leading-[1.6]">
        An idea that deserves to exist. A product that needs to grow. A team still doing by hand what software should do
        for them. That&apos;s where I come in.
      </p>

      <ul className="mt-8 divide-y divide-border border-y border-border">
        {offers.map((offer) => (
          <li key={offer.title} className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
            <span className="font-serif text-[19px] sm:text-[21px] leading-[1.3] text-foreground">{offer.title}</span>
            <span className="text-[16px] sm:text-[17px] leading-[1.6]">{offer.body}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10 max-w-[56ch] text-[16px] sm:text-[17px] leading-[1.6]">
        <p>
          I co-founded{' '}
          <a href="https://blankhq.co" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground transition-colors duration-200">
            Blank
          </a>
          , a software development studio. We don&apos;t only build for others. We build our own.
        </p>
        <ul className="mt-4 space-y-2">
          {products.map((product) => (
            <li key={product.name}>
              <a href={product.href} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground transition-colors duration-200">
                {product.name}
              </a>{' '}
              <span>— {product.desc}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4">And we work with clients across fintech, where every mistake costs money.</p>
      </div>

      <div className="mt-10 rounded-2xl border border-border p-6 sm:p-8">
        <p className="font-serif text-[21px] sm:text-[24px] leading-[1.35] text-foreground">
          Tell me what you&apos;re building.
        </p>
        <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.6]">
          A project. A question. Or just a conversation worth having. Write to me.
        </p>
        <a
          href={`mailto:${email}`}
          className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-foreground px-6 text-[16px] font-medium text-background transition-opacity duration-200 hover:opacity-85"
        >
          {email}
        </a>
      </div>
    </section>
  )
}
