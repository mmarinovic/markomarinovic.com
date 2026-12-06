---
title: "I built the kids' app I couldn't find"
date: "2026-12-04"
description: "It started as a coloring app for my daughter. Now Crayon Castle is a free, open source castle of games for kids about color, learning and thinking: 50+ things to do, with no ads and no accounts."
---

My daughter loves coloring. We looked for nice coloring pages online and couldn't find any we really liked.

We wanted something cool and free, with no ads, and with exactly the pictures she wants to color, whatever she's into that week. So we built our own: [Crayon Castle](https://crayoncastle.app).

It didn't stay a coloring app for long. Today it's a castle of games for kids about color, learning and thinking. There are 50+ things to do across rooms called Color, Paint, Draw, Make, Learn, Think and Play, plus My stuff, which keeps everything a child has made.

![The Crayon Castle home screen, "Welcome to the castle!", with eight colorful room cards: Color, Paint, Draw, Make, Learn, Think, Play and My stuff, each showing how many things there are to do](/images/i-built-the-kids-app-i-couldnt-find/v2/home.jpg)

## What I didn't want

Most apps and games for kids aren't made for kids. They're made to keep kids playing and to make money from them.

Free games are full of ads. Characters beg you to keep playing, timers push you to hurry, and the best levels sit behind a purchase that's one tap away for a child who can't read the price. In the background, the app tracks what your kid does and builds a profile of them. [A 2022 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/) found manipulative design, like lures, fake time pressure and ads, in about 80% of apps that 3 to 5 year olds use.

I don't want any of that for my kids. So Crayon Castle has none of it:

- no ads and nothing to buy
- no accounts, no sign-up, no email
- no tracking, no analytics and no profiles
- no server behind it: everything a child makes stays on the device

But the answer isn't to keep kids away from screens. Disconnecting them from the internet means disconnecting them from the world they'll grow up in. It's their future, and they should learn young how to use it well. Today, one engineer can build them a safe place on the internet to learn and grow. That's what I wanted Crayon Castle to be.

## It started with coloring

The first version was coloring pages, and most of its features came out of watching her play:

- a mixing pot where you drop in colors and they blend like real paint
- half-drawn pictures, like half a snowman, to finish yourself
- a picture of the day
- an "Inspire me" button that shows a colored example when you don't know where to start
- a little magic reveal, with confetti, when a picture is done

Every round of feedback went straight to the agent, and the fix was usually ready before she'd finished her next picture.

![Coloring Kitty Cat: Fill, Paint, Pen, Stickers and Inspire me on the left, and a big crayon palette on the right](/images/i-built-the-kids-app-i-couldnt-find/v2/color.jpg)

Coloring is still there, with hundreds of pictures to choose from. But once the coloring worked, the question changed. Not "what else can we color?" but "what else can a kid do with color?"

## Four games I love

### Music painting

Every color is an instrument: piano, marimba, bells, flute, harp, music box, kalimba and drum. You paint lines on the music paper, and they sing while you paint. Press "Play my song" and a glowing line sweeps across and plays your picture back, slow like a turtle or fast like a rabbit. Or tap "Songs", and Twinkle Twinkle paints itself so you can paint on top of it.

![A child paints three colorful lines with bells, harp and marimba in Crayon Castle's Music painting, then taps Play my song and a glowing playhead plays the lines back as a tune](/images/i-built-the-kids-app-i-couldnt-find/v2/music-painting-sound.mp4)

Turn the sound on for this one.

It's in the Paint room because it's about joy, not brain training. It's just music.

### Trace letters

Pick a letter or a number. A big outline appears with a numbered dot where you start and an arrow showing the way. Follow it with your finger, and every stroke fills in with a new color. When the letter is done, stars pop and it says "You wrote B!"

![A finger traces the letter B stroke by stroke, following a numbered start dot and pink arrows, each stroke filling in a new color until stars pop and the board says "You wrote B!"](/images/i-built-the-kids-app-i-couldnt-find/v2/trace-letters.mp4)

It has the capital letters and numbers in English, and all 31 letters in Croatian, including Č, Ć, Đ, Š and Ž. It's practice for letter shapes and stroke order. A finger on glass isn't a pencil, so it doesn't pretend to teach handwriting.

### Sunbeam

A dark light table with lamps, mirrors and gems. You tap the mirrors to turn them, the beams swing to follow, and every gem wants its own color of light. Then a prism splits white light into red, green and blue, and the puzzle quietly teaches something surprising: light mixes to white, while ink mixes to dark.

![On a dark light table, a finger taps three mirrors one by one, turning them so the red, green and blue beams from a prism swing around to reach the gems until every gem glows](/images/i-built-the-kids-app-i-couldnt-find/v2/sunbeam-split.mp4)

It lives in the Think room. Before you turn a mirror you have to guess where the light will go, then check, and that's the fun part.

### Rainbow road

A board game for two: a grown-up and a kid, two kids passing the tablet, or a kid against the friendly Castle Knight. Spin or roll, then hop your crayon along the numbered squares while you count out loud. Every square you pass gets a splash of paint. First to the castle wins.

![Two players are picked on the "Who is racing?" screen, then take turns on Rainbow road: a finger taps the dice, then hops the player's token square by square along the numbered road, leaving a paint splash on each square](/images/i-built-the-kids-app-i-couldnt-find/v2/rainbow-road.mp4)

The numbers are the point. You say each one out loud as you hop, so counting turns into a race to the castle. The road grows with the child too: 10 squares and a spinner to start, then dice, then two dice that add up, up to a road of 100.

## Honest about what games can do

While building the newer games, I read a lot about what actually helps kids. The answer was humbling. Kids get better at what they practise. "Brain training" doesn't make anyone smarter in general, and music lessons don't either, so the castle doesn't promise that.

What does help is a grown-up playing along and talking about it. So every game has a "Play together" tip for grown-ups, with something to ask and something to talk about, like "Ask: where will the light go if you turn this mirror?" Many games end with an idea to take off the screen: "Hum the song you painted", or "Take 10 big hops across the room and count each one out loud."

The games also adapt. A child picks an age band, 3–4, 5–6 or 7–8, and the level moves up after wins and down after struggles, so it stays fun instead of frustrating.


## Open for everyone

It's open for everyone to fork, add their own pictures and games, and have fun. If your kid has an idea for a picture, a game or a language, [the repo is on GitHub](https://github.com/mmarinovic/crayon-castle). Or just open [crayoncastle.app](https://crayoncastle.app) and play together.

And if there's something your own kid wishes existed, build it. You don't need a team or a plan anymore. Build anything, and have fun with it.
