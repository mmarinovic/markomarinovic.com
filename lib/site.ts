export const siteUrl = 'https://www.markomarinovic.com'
export const mediaUrl = 'https://media.markomarinovic.com'
export const author = 'Marko Marinović'
export const email = 'marinovic.marko@pm.me'

export const xHandle = 'markomarinovic'
export const xUrl = `https://x.com/${xHandle}`

export const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/texts', label: 'Texts' },
  { href: '/prompts', label: 'Prompts' },
  { href: '/about', label: 'About' },
] as const

export type ProjectIcon = 'blank' | 'lisk' | 'cicamica' | 'totebot' | 'dobartek' | 'crayonCastle' | 'dotfiles' | 'database' | 'cloud' | 'code'

export interface Project {
  name: string
  href: string
  desc: string
  icon: ProjectIcon
  tag: string
  meta?: string
  repo?: string
}

export const projects: Project[] = [
  {
    name: 'Blank',
    href: 'https://blankhq.co',
    desc: 'We build fintech apps, AI agents, stablecoin apps and smart wallets.',
    icon: 'blank',
    tag: 'Co-founder',
  },
  {
    name: 'Lisk',
    href: 'https://lisk.com',
    desc: 'Money operations software for finance teams.',
    icon: 'lisk',
    tag: 'Staff engineer',
  },
  {
    name: 'Cicamica',
    href: 'https://cicamica.hr',
    desc: "Personalized children's storybooks, written and illustrated by AI.",
    icon: 'cicamica',
    tag: 'Co-founder / Technical advisor',
  },
  {
    name: 'Totebot',
    href: 'https://totebot.ai',
    desc: 'AI assistants that sell and support inside online stores.',
    icon: 'totebot',
    tag: 'Co-founder / Technical advisor',
  },
  {
    name: 'dobartek.hr',
    href: 'https://dobartek.hr',
    desc: "Croatia's largest food-delivery platform.",
    icon: 'dobartek',
    tag: 'Co-founder',
  },
  {
    name: 'tailwindsql',
    href: 'https://github.com/mmarinovic/tailwindsql',
    desc: 'SQL queries written as Tailwind classes.',
    icon: 'database',
    tag: 'Open source',
    meta: '1.3k★',
    repo: 'https://github.com/mmarinovic/tailwindsql',
  },
  {
    name: 'TailwindRS',
    href: 'https://tailwindrs.xyz',
    desc: 'Write Rust with HTML and Tailwind classes.',
    icon: 'code',
    tag: 'Open source',
    repo: 'https://github.com/mmarinovic/tailwindrs',
  },
  {
    name: 'React2AWS',
    href: 'https://github.com/mmarinovic/React2AWS',
    desc: 'AWS infrastructure written like React components.',
    icon: 'cloud',
    tag: 'Open source',
    meta: '443★',
    repo: 'https://github.com/mmarinovic/React2AWS',
  },
  {
    name: 'Crayon Castle',
    href: 'https://crayoncastle.app',
    desc: 'A colouring game for kids, built with Effect.',
    icon: 'crayonCastle',
    tag: 'Open source',
    meta: 'Built with my daughter',
    repo: 'https://github.com/mmarinovic/crayon-castle',
  },
  {
    name: '.dotfiles',
    href: 'https://github.com/mmarinovic/.dotfiles',
    desc: 'My Mac setup: apps, dotfiles and Claude skills, managed by one CLI.',
    icon: 'dotfiles',
    tag: 'Open source',
    repo: 'https://github.com/mmarinovic/.dotfiles',
  },
]

export const socials = [
  { label: 'X', href: xUrl },
  { label: 'GitHub', href: 'https://github.com/mmarinovic' },
  { label: 'Email', href: `mailto:${email}` },
]

export const sourceLabel = (href: string) =>
  href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export interface TimelineEntry {
  text: string
  /** Done alongside the main path, drawn as a branch. */
  side?: boolean
}

export const timeline: TimelineEntry[] = [
  { text: 'Spent high school playing video games, mostly Guild Wars and World of Warcraft' },
  { text: 'Wrote my first line of code in high school. HTML and CSS, a button that showed an alert on click, and I was hooked' },
  { text: 'Wrote most of my high school code on paper, plus some C on an actual computer. For and while loops blew my mind' },
  { text: 'Went to FESB to study computing' },
  { text: 'Found ASP.NET MVC and C#. Mind blown, again' },
  { text: "Studied databases and was sure I'd end up a database engineer writing SQL all day" },
  { text: 'Built Authink with a few friends. It won an award at Microsoft Imagine VIP in Russia, then several more', side: true },
  { text: 'Started pushing code for my university, building products for students' },
  { text: 'Landed a great internship at an LA company that had opened an office in Croatia' },
  { text: 'Went from intern to senior lead over a couple of years' },
  { text: 'Joined a food delivery startup on the side to build their tech', side: true },
  { text: "Got a call to build a crypto exchange as a side gig. That's how I found the space, and Ethereum", side: true },
  { text: 'Built that exchange and got deep into smart contracts and crypto' },
  { text: 'Went full time on a more serious exchange. Then the funding stopped' },
  { text: 'Started Blank with friends to bring our freelance work under one roof' },
  { text: 'Freelanced for a Swiss carsharing company', side: true },
  { text: 'NFTs happened. Launched a bunch of collections' },
  { text: 'Worked on DeFi, then got a call to build a token integration for a crypto casino' },
  { text: 'AI was starting to be a thing. Built a GPU lending marketplace and an AI apps marketplace' },
  { text: 'Kept working in fintech, traditional and crypto' },
  { text: 'Stablecoins are cool, so I joined Lisk. Still there now' },
  { text: 'These days I mostly think about AI in fintech, and about using swarms of agents to build software crazy fast' },
  { text: 'Crypto is still cool' },
  { text: 'Dad of 2. Ran a couple of marathons, best 3:18' },
]
