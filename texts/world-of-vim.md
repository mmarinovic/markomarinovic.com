---
title: "I turned learning Vim into an RPG"
date: "2026-12-09"
description: "World of Vim is a small RPG inside Neovim: eleven zones, quest givers, bosses and XP, where every challenge has a par worked out by a solver and a coach that tells you where your keys went."
---

You don't lack knowledge. You lack reps.

I've been writing software for 13 years, and for most of them I never really learned Vim. I knew what it could do. I'd watched people fly through a file with `ciw`, `%` and a macro. My hands didn't care. They pressed `jjjjjjj` and reached for the mouse.

Knowing a motion and owning it are two different things. The first comes from reading. The second only comes from practice, and practice is boring. So what do you do when the thing you need is the thing you avoid?

You turn it into a game.

That's [World of Vim](https://github.com/mmarinovic/wov.nvim): a small RPG that runs inside Neovim. The name is a nod to the game I spent high school in. Everything else is original: the zones, the quest givers, the story and the jokes.

![A World of Vim boss fight in a full Neovim window: a page of TypeScript with glowing tracks to walk onto, the keys and clock along the top, and the quest panel on the right showing 0 of 8 tracks, keys 7 / par 40 and the time left](/images/world-of-vim/v3/game.jpg)

## A map with dark spots

`:WoV` opens a world map. Think of it as everything Vim can do, with most of it still in the dark. Each of the eleven zones lights up one set of keys:

- Homerow Forest is `h j k l` and counts like `7j`
- Wordwood is `w b e` and friends
- Findfar Cliffs is `f t ; ,` and the line jumps
- then insert mode, deleting and changing, text objects, copy and paste, big jumps, search and replace, the dot command, and finally macros in the Macro Citadel

![The World of Vim map in a full Neovim window: level, XP bar and stars at the top, the zones with their keys and status, and the selected zone's story and quest trail](/images/world-of-vim/v3/map.jpg)

Every zone follows the same arc. A quest giver tells you what you're about to learn, with a tip for your hands. Then come three learn quests, optional practice, and a boss with a time limit. Beat the boss and the next zone opens. The quest is locked until you've earned it. Along the way you collect XP, stars and achievements, like *No Arrows Attached* or *Macro Mage*.

![A boss offer in a full Neovim window: Forester Hollis, the Hollow Stag, the h j k l keycaps, a tip, the reward, and a or d to accept or decline](/images/world-of-vim/v3/quest.jpg)

There are two kinds of challenge. In a move challenge, you walk onto a glowing spot. In an edit challenge, you make your buffer match a target shown next to it, with the differences highlighted as you type.

And the text is real: pages of TypeScript, Lua and prose. No grids of dots. What you practise today is what you'll edit tomorrow.

## Par makes it honest

A game you can cheat teaches you nothing.

So every challenge has a par: the fewest keys that can do it. Your keys are counted live in the corner. Finish and you get one star. Reach par and you get two. Reach par fast and you get three.

But who decides what par is? Not me. A guess would be a lie, and a lie would be worse than no score at all. A solver searches for the shortest solution, and the test suite replays every challenge's solution in a clean Neovim to prove par can be reached. If a challenge's par is wrong, the build fails.

The counting has to be honest too. I use LazyVim, which is full of things that change what keys do: completion, autopairs, `j` mapped to `gj`, flash on `f`. A game buffer turns all of that off for itself only, and keys are counted as you typed them, not as mappings expand them. `ciw` is three keys. `<Esc>` is one.

## A coach, not a score

A score tells you that you were slow. It doesn't tell you *why*. And without the why, you'll make the same mistake tomorrow.

So after every challenge, the result card reads the keys you actually pressed and points at the waste:

```
  ★☆☆  Cleared  It counts. Barely.
  keys 11 / par 5   ⏱ 0:12.4   +14 xp

  coach
  llllll → 6l  −4  or f{char} to land on a letter

  par run  5 keys
  w   next word
  WW  next WORD ×2
  ww  next word ×2
```

It catches three kinds of waste: repeats a count would do in one go, `Esc` pressed when you were already in normal mode, and a word backspaced away letter by letter. It also shows the commands the par run used that you didn't. Under that is the par solution, one command per line in plain words: `ci(` is "change inside ( )", `3dw` is "delete 3 words".

Press `w` and the par solution plays itself on a fresh copy of the challenge, one command at a time, with a narrator ticking off each step. You do it the long way. Then you watch the short way.

That contrast is what makes it stick.

## Practise on your own code

Here's the part I use most. Open any file, put the cursor somewhere, and run `:WoV here`.

World of Vim copies the code around the cursor into a game buffer, so your file is never touched. Then it builds a tour of six challenges through it: moves, plus the edits real work is made of, like renaming an identifier, deleting a line, or rewriting what's inside `( )`.

Now the game is your codebase.

That raised a hard question. How do you find par on code the game has never seen, in the time it takes to blink? The answer is a model of Vim's motions written in Lua, ported from Neovim's own C, fast enough to search a screen of code on the spot. Every solution is then replayed in real Neovim before you see it, and a test checks the model against real Neovim, motion by motion, from random spots in real code.

## The game is the start, not the goal

The goal is your everyday editing. A game you play for a week and forget changes nothing. So a few things carry it out of the game and into your work:

- **Daily quest**: five challenges picked from your weakest spots, with spaced repetition bringing old ones back, and a streak to keep
- **The Arena**: keystroke golf, fewest keys wins, every trick allowed
- **Strict mode**: outside the game, press `j` four times in a row and it suggests `4j` or `}` instead
- **The endgame**: after every boss, expeditions count habits in your real editing, like 50 text objects or 300 moves without an arrow key

## Built with an agent

I didn't write the code by hand. I wrote a brief: the zones, the feel, the rules for par and the tests that had to exist. An agent built it. I played it and sent back what felt wrong.

What made that safe? The test that replays every challenge. The agent could add a hundred challenges, and the build would say whether every one of them was fair. I didn't have to trust the agent. I had to trust the test.

## Try it

You already know what Vim can do. The question is whether your hands do.

It needs Neovim 0.10 or newer and has no dependencies. With lazy.nvim:

```lua
return { "mmarinovic/wov.nvim", cmd = "WoV", opts = {} }
```

Run `:WoV` and pick your first zone. The code is open source [on GitHub](https://github.com/mmarinovic/wov.nvim).
