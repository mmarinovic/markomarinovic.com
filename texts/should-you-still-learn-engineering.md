---
title: "Should you still learn engineering when agents write the code?"
date: "2026-11-29"
description: "Agents multiply what you know. Bring deep understanding and one engineer can ship what used to take a team; bring nothing and you get confident code nobody understands. Here's why learning engineering is worth more than ever, and how to learn now."
---

Today anyone can generate a website, a CLI, even something that looks complex, in an afternoon. So should you still spend hundreds of hours learning how to build it yourself?

I'd go further than yes. Learning engineering is worth more now than it has ever been. The reasons have changed, and so has the way to learn.

## Agents multiply what you know

Bring a deep understanding of how systems work and how they fail, and one engineer can now ship what used to take a whole team: a real product, from the first idea to production. Bring nothing, and the agent multiplies that too. You get a lot of confident code, fast, that nobody understands.

So the gap between engineers who understand their systems and engineers who don't is about to be the widest it has ever been. That's the ambition worth having. Not keeping up with the agents, but being the engineer who can point a swarm of them at a hard problem and know the result is right.

You can't get there without learning. A generated service looks the same whether it's solid or about to fall over. The difference is in places like these:

- a worker that processes the same job twice
- retries without jitter, all hitting the server at the same moment
- a background task that never stops
- a cancelled request killing work halfway through

None of these show up when you click through it yourself. They show up in production, when users hit the servers.

You catch them only if you've made those mistakes yourself. You've spent hours on trial and error, through the frustration and the despair, until it finally clicked. You can't review what you couldn't have written, and AI doesn't give you that path. It skips straight to the answer.

## How strong engineers work with agents

The engineers getting the most out of agents right now aren't the ones avoiding AI, and they aren't the ones accepting whatever it writes.

They set up the environment so the agent's output is as predictable as possible: the stack, the conventions, the checks it has to pass. Fewer surprises means less time spent steering. Then they direct the agents and check their work. They bring the design and the taste. The agent brings the speed.

They also know how closely to read what comes back. I build a lot of fintech. On those projects I have to understand the code and what the team is pushing, and keep the whole mental model in my head. On personal projects that ship to solve one particular problem, I usually don't look at the code at all. I pick the stack, write the tech design, and make sure everything works the way I expect. [Crayon Castle](/texts/building-crayon-castle-with-my-four-year-old), a coloring game I built with my four-year-old, is one of those.

That's what strong fundamentals buy you: you know when to read every line, and when to let the agent rip.

## Juniors and seniors are afraid of different things

Juniors are afraid there won't be a career to pursue. Seniors are afraid of losing their mojo and falling behind. I understand both.

If you're starting out, this is a better time to learn than it has ever been. You have a patient teacher available at any hour, and the engineers who understand their systems are the ones every team needs. Senior interviews still test fundamentals, often without AI: system design, concurrency, "a payment request of €150k to the bank times out, do you retry it?"

I started from zero and spent nights learning C#. Now, with more experience, picking up something new feels different. Does it even make sense anymore? Should I care about Rust, or the latest UI library, if I'm not even reading the code?

I think I should. When I picture myself a year from now, I want to be in the conversations and the design discussions knowing what I'm talking about. When I review a tech design or put my name on a commit, I'm the one who stands behind it. That doesn't change because an agent wrote the code.

## How to learn now

I've always been a fan of learning by doing: trying things out before jumping to the book. I tried it the other way around once, reading a book about Rust before writing any code. That doesn't work for me.

### Solve your own problem

Build a backend service, a CLI or a web app that solves a problem you actually have. Working with agents creates plenty of new frustrations for developers. Pick one that annoys you and build the fix.

### Use AI as a teacher

The risk with AI isn't that it's wrong. It's that it does the discovering for you, and then you haven't learned anything.

So set rules. You write the code. The AI explains, reviews and gives hints, in steps: first a question, then a pointer to the docs, then a toy example of the idea. Never the answer.

### Build first, read later

AI makes this way of learning easier than ever. When you hit something you don't know, the explanation is seconds away, so you can start building on day one.

Build first, and keep a log of every surprise and every doubt. Then read the book. Every chapter answers a question you already had: "oh, that's why it works", or "oh, that's a better way to do it, I was doing it in a weird way". It sticks because you've already walked the path.

## It will feel unproductive

Writing code by hand while you learn something new is frustrating. You'll feel unproductive. You'll ask yourself why you're spending 50 hours on this program when you're one prompt away from a swarm of agents finishing it in 30 minutes.

Because as an engineer, you still need to grow your judgment and learn the patterns.

You don't want to be in a design review where someone asks why you built it this way, and you can't explain the tradeoffs.

You don't want to be the one who says "I don't know exactly, the agents built it" when production is down and every minute costs money.

You don't want to be the engineer who's stuck the moment the agent is, or the moment the AI subscription runs out.

And the reward is real. Those 50 hours don't go away. They come back every time you point an agent at a problem and know, before it finishes, what a good answer looks like.

## Make it a daily practice

You don't need to quit agents or change how you work. Just make thinking part of your day.

Before you prompt, think through the problem yourself. Write some of the code by hand, even if it's one function. When the agent hands something back, question it: why this approach, what happens when it fails, what would you have done differently. Small habits, every day.

If you want to go deeper, grab a new language or a concept you've never touched, and learn it the way we did before: trial and error. Do the design first, then build it. Let an agent explain and guide you when you're stuck, but type every line yourself. Keep a log of every doubt, and read the book when you're done.

You'll find you've still got it. You'll get sharper, and every agent you direct will be sharper too.

This is the most exciting time to be an engineer that I can remember. The tools have never been this powerful. Use them to get better, not to stop thinking.
