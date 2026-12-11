import type { Prompt } from '@/lib/prompts'

export const prompts: Prompt[] = [
  {
    title: "Strava story",
    date: "2026-12-11",
    description: "An 8-second Instagram story for any run or ride: the route drawing itself on a dark map, then the splits and heart-rate zones.",
    href: "/prompts/strava-story",
    model: "Claude",
  },
  {
    title: "Strava year in review",
    date: "2026-12-11",
    description: "A year of Strava data as an Instagram carousel, an X thread and a video of every route on a dark map of your town.",
    href: "/prompts/strava-year-in-review",
    model: "Claude",
  },
  {
    title: "Christmas studio",
    date: "2026-12-10",
    description: "A Christmas studio session from a few phone photos of your family. Every photo a different scene, every face kept as it is.",
    href: "/prompts/christmas-studio",
    model: "Nano Banana 3",
    image: "/images/prompts/christmas-studio/card.png",
  },
]
