export const siteUrl = 'https://www.markomarinovic.com'
export const mediaUrl = 'https://media.markomarinovic.com'
export const author = 'Marko Marinović'
export const email = 'marinovic.marko@pm.me'

export const xHandle = 'markomarinovic'
export const xUrl = `https://x.com/${xHandle}`

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/texts', label: 'Texts' },
  { href: '/about', label: 'About' },
] as const

export type ProjectKind = 'product' | 'hack'

export interface ProjectSpec {
  input: string
  output: string
}

export interface Project {
  name: string
  href: string
  desc: string
  kind: ProjectKind
  label?: string
  repo?: string
  spec?: ProjectSpec
}

export const projects: Project[] = [
  {
    name: 'Lisk',
    href: 'https://lisk.com',
    desc: 'Money operations software for finance teams.',
    kind: 'product',
    label: 'Staff engineer',
  },
  {
    name: 'Blank',
    href: 'https://blankhq.co',
    desc: 'We build fintech apps, AI agents, stablecoin apps and smart wallets.',
    kind: 'product',
    label: 'Co-founder',
  },
  {
    name: 'Cicamica',
    href: 'https://cicamica.hr',
    desc: "Personalized children's storybooks, written and illustrated by AI.",
    kind: 'product',
    label: 'Co-founder / Technical advisor',
  },
  {
    name: 'Totebot',
    href: 'https://totebot.ai',
    desc: 'AI assistants that sell and support inside online stores.',
    kind: 'product',
    label: 'Co-founder / Technical advisor',
  },
  {
    name: 'dobartek.hr',
    href: 'https://dobartek.hr',
    desc: "Croatia's largest food-delivery platform.",
    kind: 'product',
    label: 'Co-founder',
  },
  {
    name: 'Crayon Castle',
    href: 'https://crayoncastle.app',
    desc: 'A colouring game for kids, built with Effect.',
    kind: 'product',
    label: 'Built with my daughter',
    repo: 'https://github.com/mmarinovic/crayon-castle',
  },
  {
    name: 'tailwindsql',
    href: 'https://github.com/mmarinovic/tailwindsql',
    desc: 'SQL queries written as Tailwind classes.',
    kind: 'hack',
    label: '1.3k stars',
    repo: 'https://github.com/mmarinovic/tailwindsql',
    spec: {
      input: '<DB className="db-users-where-id-1" />',
      output: 'SELECT * FROM users WHERE id = 1',
    },
  },
  {
    name: 'React2AWS',
    href: 'https://github.com/mmarinovic/React2AWS',
    desc: 'AWS infrastructure written like React components.',
    kind: 'hack',
    label: '443 stars',
    repo: 'https://github.com/mmarinovic/React2AWS',
    spec: {
      input: '<RDS className="engine-postgres multi-az" />',
      output: 'Terraform for a multi-AZ PostgreSQL database',
    },
  },
  {
    name: 'tailwindrs',
    href: 'https://tailwindrs.xyz',
    desc: 'Write Rust with HTML and Tailwind classes.',
    kind: 'hack',
    repo: 'https://github.com/mmarinovic/tailwindrs',
    spec: {
      input: '<div class="text-[Hello, {name}!]"></div>',
      output: 'println!("Hello, {name}!");',
    },
  },
  {
    name: 'just-ai',
    href: 'https://github.com/mmarinovic/just-ai',
    desc: 'Utility functions for JavaScript and TypeScript, computed by AI at runtime.',
    kind: 'hack',
    repo: 'https://github.com/mmarinovic/just-ai',
    spec: {
      input: 'await isEven(7)',
      output: 'asks an LLM at runtime, returns false',
    },
  },
  {
    name: 'Slopper',
    href: 'https://slopper.fun',
    desc: "Climb a timeline of AI slop. Don't get eaten.",
    kind: 'hack',
    label: 'Browser game',
    repo: 'https://github.com/mmarinovic/slopper',
  },
]

export const socials = [
  { label: 'X', href: xUrl, handle: `@${xHandle}` },
  { label: 'GitHub', href: 'https://github.com/mmarinovic', handle: 'mmarinovic' },
  { label: 'Email', href: `mailto:${email}`, handle: email },
] as const

export interface TimelineEntry {
  text: string
  /** Done alongside the main path, drawn as a branch. */
  side?: boolean
  milestone?: string
}

export const timeline: TimelineEntry[] = [
  { text: 'Spent high school playing video games, mostly Guild Wars and World of Warcraft', milestone: 'High school' },
  { text: 'Wrote my first line of code in high school. HTML and CSS, a button that showed an alert on click, and I was hooked' },
  { text: 'Wrote most of my high school code on paper, plus some C on an actual computer. For and while loops blew my mind' },
  { text: 'Went to FESB to study computing', milestone: 'FESB' },
  { text: 'Found ASP.NET MVC and C#. Mind blown, again' },
  { text: "Studied databases and was sure I'd end up a database engineer writing SQL all day" },
  { text: 'Built Authink with a few friends. It won an award at Microsoft Imagine VIP in Russia, then several more', side: true, milestone: 'Authink' },
  { text: 'Started pushing code for my university, building products for students' },
  { text: 'Landed a great internship at an LA company that had opened an office in Croatia' },
  { text: 'Went from intern to senior lead over a couple of years' },
  { text: 'Joined a food delivery startup on the side to build their tech', side: true },
  { text: "Got a call to build a crypto exchange as a side gig. That's how I found the space, and Ethereum", side: true },
  { text: 'Built that exchange and got deep into smart contracts and crypto' },
  { text: 'Went full time on a more serious exchange. Then the funding stopped' },
  { text: 'Started Blank with friends to bring our freelance work under one roof', milestone: 'Blank' },
  { text: 'Freelanced for a Swiss carsharing company', side: true },
  { text: 'NFTs happened. Launched a bunch of collections' },
  { text: 'Worked on DeFi, then got a call to build a token integration for a crypto casino' },
  { text: 'AI was starting to be a thing. Built a GPU lending marketplace and an AI apps marketplace' },
  { text: 'Kept working in fintech, traditional and crypto' },
  { text: 'Stablecoins are cool, so I joined Lisk. Still there now', milestone: 'Lisk' },
  { text: 'These days I mostly think about engineering and AI, and about using swarms of agents to build software crazy fast' },
  { text: 'Crypto is still cool' },
  { text: 'Dad of 2' },
]
