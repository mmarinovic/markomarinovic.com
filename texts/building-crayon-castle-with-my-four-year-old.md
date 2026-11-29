---
title: "Building Crayon Castle with my four-year-old"
date: "2026-11-29"
description: "We couldn't find nice coloring pages online, so my daughter and I built our own coloring game. She was the product owner, I picked the tech, and it's free and open source for any family to grow."
---

My daughter loves coloring. We looked for nice coloring pages online and couldn't find any we really liked.

We wanted something cool and free, with no ads and no tracking, that we could keep making better. So we built our own: [Crayon Castle](https://crayoncastle.app).

## She was the product owner

My daughter is four. She can't read code, and she doesn't need to.

She talked to Opus by voice on my phone and told it what she wanted. A lot of the app started there. A mixing pot where you drop in colors and they blend like real paint. Half a snowman for her to finish herself. A picture of the day. An "Inspire me" button that shows a colored example when she doesn't know where to start. And a little magic reveal, with confetti, when a picture is done.

When something broke, she didn't come to me and say "it doesn't work when I click this dot". She told the phone. The agent picked it up, and it was fixed right away.

## My part

I handled the tech, because that's the part I enjoy. I'd say "use Effect", "use Bun", "use oxlint", "use Tailwind". She never needed to know any of it.

I also set the direction: what the project is, and how it should grow.

Usually I want to understand every line I ship. Crayon Castle was the opposite. Here I wanted the outcome. How the flood fill works under the hood didn't matter to me. If the paint lands where she taps, it works.

There are levels of understanding. Knowing the internals has its place. Here, what mattered were the concepts and the direction, and those I did have to understand and decide on.

## Built to be shared

**It's free, forever.** Crayon Castle is MIT-licensed open source. No paywalls, no ads, no tracking, no accounts. Everything stays on the device, it works offline, and you can install it like an app.

**Adding a pack is easy.** A pack is a folder of SVG pictures with a small YAML file that names it. There are almost 500 pictures in 28 packs so far.

**Adding a language is easy too.** Every language is one file. You copy the English one and translate it. English and Croatian are already in, and every picture has a name in each language, so kids can search in their own words.

## It grows with every family

That's the part I like most. Crayon Castle is just getting started, and we don't have to build the rest alone.

Any parent can fork it and open a PR. Their kids can do what mine did: say what they want, and watch it appear. What one family adds, every other kid gets to color.

If your kid has an idea for a picture, a pack or a language, [the repo is on GitHub](https://github.com/mmarinovic/crayon-castle). Or just open [crayoncastle.app](https://crayoncastle.app) and color.
