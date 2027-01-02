import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/about', destination: '/#timeline', permanent: true },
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
