---
title: "Building Crayon Castle with my four-year-old"
date: "2026-11-29"
description: "We couldn't find nice coloring pages online, so my daughter and I built our own coloring game. She was the product owner, I picked the tech, and it's free and open source for any family to grow."
---

My daughter loves coloring. We looked for nice coloring pages online and couldn't find any we really liked.

We wanted something cool and free, with no ads and no tracking, that we could keep making better. So we built our own: [Crayon Castle](https://crayoncastle.app).

## She was the product owner

My daughter is four. She can't read code, and she doesn't need to.

She said what she wanted by talking to Opus, by voice, on my phone, and a lot of the app started that way. A mixing pot where you drop in colors and they blend like real paint. Half a snowman for her to finish herself. A picture of the day. An "Inspire me" button that shows a colored example when she doesn't know where to start. And a little magic reveal, with confetti, when a picture is done.

When something broke, she didn't come to me and say "it doesn't work when I click this dot". She told the phone. The agent picked it up, and it was fixed right away.

## I picked the tech

My part was the technology, because that's the part I enjoy. I'd say "use Effect", "use Bun", "use oxlint", "use Tailwind". She never needed to know any of it.

I also set the direction: what the project is, and how it should grow. That part didn't come from her, and it didn't come from the agent either.

## How much code did I need to understand?

I've been writing about learning engineering in the agent era, and one line keeps coming back: you can't review what you couldn't have written. Crayon Castle is the other side of that.

Here I wanted the outcome. How the flood fill works under the hood didn't matter to me. If the paint lands where she taps, it works.

There are levels of understanding. If you enjoy knowing the internals, great. But for a project like this, what matters are the concepts and the direction. Those I did have to understand, and decide on.

## The concepts that matter

**It's free, forever.** Crayon Castle is open source under the MIT licence. No money, no ads, no tracking, no accounts. Everything stays on the device, it works offline, and you can install it like an app.

**Adding a pack is easy.** A pack is a folder of SVG pictures with a small YAML file that names it. A parent can fork the repo, drop in some pictures, and open a pull request. There are about 500 pictures in 31 packs so far.

**Adding a language is easy too.** Every language is one file. You copy the English one and translate it. English and Croatian come first, and every picture can carry its name in each language, so a child can search in their own words.

## It grows with every family

That's the part I like most. Crayon Castle isn't finished, and it doesn't have to be finished by us.

Any parent can fork it and open a PR. Their kids can do what mine did: say what they want, and watch it appear. Every family that does adds something for everyone else.

If your kid has an idea for a picture, a pack or a language, [the repo is on GitHub](https://github.com/mmarinovic/crayon-castle). Or just open [crayoncastle.app](https://crayoncastle.app) and color.
