import type { NextConfig } from 'next'

const removedTextSlugs = [
  'evolving-into-product-engineers',
  'high-agency',
  'learn-to-ship',
  'empowering-ai-agents-with-rag',
  'hidden-cost-of-choosing-the-coolest-tech-stack',
  'mcp-servers',
  '10x-developers-myth',
  'dont-rely-on-motivation',
  'take-things-seriously',
  'about-token-launches',
  'the-meaning-of-choice-in-a-connected-world',
  'being-a-full-stack-developer',
  'blockchain-interoperability',
  'impact-of-ai-on-software-devs',
  'choosing-a-blockchain-for-your-project',
  'become-better-dev',
  'account-abstraction',
  'learn-the-fundamentals-now',
  'dont-outsource-your-thinking',
  'when-ai-writes-code',
  'balancing-ai-automation-human-escalation',
  'biggest-lie-in-software-development',
  'how-sports-make-better-tech-leaders',
  'understanding-ai-for-software-developers',
  'ai-agents-sending-crypto',
  'bitcoin-ordinals',
  'a-ledger-in-production',
  'what-reconciliation-actually-is',
  'building-a-reconciliation-system',
  'trading-tokens-on-a-bonding-curve',
  'ai-agent-as-cms',
  'vibecoding-is-not-real',
  'ai-is-just-another-abstraction-layer',
  'trump-lauches-meme-coin',
  'launching-nft-collections',
  'frontend-used-to-be-simple',
  'cool-things-about-near',
  'bored-ape-breakdown',
  'why-i-run',
]

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...removedTextSlugs.flatMap((slug) => [
        { source: `/essays/${slug}`, destination: '/texts', permanent: true },
        { source: `/texts/${slug}`, destination: '/texts', permanent: true },
      ]),
      { source: '/essays', destination: '/texts', permanent: true },
      { source: '/essays/:slug', destination: '/texts/:slug', permanent: true },
      { source: '/prompts', destination: 'https://github.com/mmarinovic/prompts', permanent: true },
      { source: '/prompts/strava-story', destination: 'https://github.com/mmarinovic/prompts/tree/main/strava-story', permanent: true },
      { source: '/prompts/strava-story/story.py', destination: 'https://raw.githubusercontent.com/mmarinovic/prompts/main/strava-story/story.py', permanent: true },
      { source: '/prompts/strava-year-in-review', destination: 'https://github.com/mmarinovic/prompts/tree/main/strava-year-in-review', permanent: true },
      { source: '/prompts/christmas-studio', destination: 'https://github.com/mmarinovic/prompts/tree/main/christmas-studio', permanent: true },
      { source: '/prompts/:slug', destination: 'https://github.com/mmarinovic/prompts', permanent: true },
    ]
  },
}

export default nextConfig
