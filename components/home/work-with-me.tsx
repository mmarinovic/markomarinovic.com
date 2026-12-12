import { email } from '@/lib/site'

const products = [
  { name: 'Cicamica', href: 'https://cicamica.hr', desc: 'personalized storybooks, written and illustrated by AI.' },
  { name: 'Totebot', href: 'https://totebot.ai', desc: 'AI assistants that sell inside online stores.' },
  { name: 'dobartek.hr', href: 'https://dobartek.hr', desc: 'online food delivery.' },
]

const offers = [
  {
    title: 'Applications',
    body: 'Web and mobile apps. I can start from an idea or pick up a codebase you already have.',
  },
  {
    title: 'Software architecture',
    body: 'Help deciding how a system should be built, ideally before the expensive decisions are made.',
  },
  {
    title: 'AI in your product',
    body: 'Chatbots, agents and AI features that work with your own data and are safe to put in front of customers.',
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
        If you need software built, I can probably help.
      </p>
      <p className="mt-4 max-w-[56ch] text-[16px] sm:text-[17px] leading-[1.6]">
        Usually it&apos;s a first version of a new idea, a product that&apos;s outgrowing its code, or a team that wants AI
        to take over some of the manual work.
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
          , a software development studio. Besides client work, we&apos;ve built a few products of our own:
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
        <p className="mt-4">Most of our client work is in fintech, so we&apos;re used to software where a mistake costs real money.</p>
      </div>

      <div className="mt-10 rounded-2xl border border-border p-6 sm:p-8">
        <p className="font-serif text-[21px] sm:text-[24px] leading-[1.35] text-foreground">
          Tell me what you&apos;re building.
        </p>
        <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.6]">
          Send me an email, even if it&apos;s just to talk through an idea.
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
