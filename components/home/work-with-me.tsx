import { email } from '@/lib/site'

const offers = [
  {
    title: 'Applications',
    body: 'Web and mobile apps, from the first version to the one your customers rely on every day.',
  },
  {
    title: 'Software architecture',
    body: 'Systems that stay simple as they grow. The hard decisions made early, before they get expensive.',
  },
  {
    title: 'AI in your product',
    body: 'Chatbots, agents and AI features that do real work, connected to your data without giving it away.',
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
        You have an idea, a product that needs to grow, or a feeling that AI should be doing more of the work. I can help.
      </p>

      <ul className="mt-8 divide-y divide-border border-y border-border">
        {offers.map((offer) => (
          <li key={offer.title} className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
            <span className="font-serif text-[19px] sm:text-[21px] leading-[1.3] text-foreground">{offer.title}</span>
            <span className="text-[16px] sm:text-[17px] leading-[1.6]">{offer.body}</span>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-[56ch] text-[16px] sm:text-[17px] leading-[1.6]">
        I co-founded Blank, a software development studio. We built products of our own: Cicamica, personalized
        storybooks written and illustrated by AI; Totebot, AI assistants for online stores; and dobartek.hr, an online
        food-delivery platform. And we work with clients across the fintech industry.
      </p>

      <div className="mt-10 rounded-2xl border border-border p-6 sm:p-8">
        <p className="font-serif text-[21px] sm:text-[24px] leading-[1.35] text-foreground">
          Tell me what you&apos;re building.
        </p>
        <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.6]">
          A project, a question, or just to exchange thoughts. Email is the best way to reach me.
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
