---
title: "I turned learning Vim into an RPG"
date: "2026-12-09"
description: "World of Vim is a small RPG inside Neovim: eleven zones, quest givers, bosses and XP, where every challenge has a par worked out by a solver and a coach that tells you where your keys went."
---

I've been writing software for 13 years, and for most of them I never really learned Vim. I knew what it could do. I'd seen people fly through a file with `ciw`, `%` and a macro. My hands just didn't do it. They pressed `jjjjjjj` and reached for the mouse.

Knowing a motion and having it in your fingers are two different things. The second one only comes from practice, and practice is boring. So I made it a game: [World of Vim](https://github.com/mmarinovic/wov.nvim), a small RPG that runs inside Neovim.

The name is a nod to the game I spent high school in. Everything else is original: the zones, the quest givers, the story and the jokes.

![A World of Vim challenge: a page of Lua with a glowing letter to walk onto, and a quest panel in the corner showing lanterns 1 of 4, keys 16 / par 40 and the clock](/images/world-of-vim/v1/game.jpg)

## How it plays

`:WoV` opens a world map. There are eleven zones, and each one teaches a set of keys:

- Homerow Forest is `h j k l` and counts like `7j`
- Wordwood is `w b e` and friends
- Findfar Cliffs is `f t ; ,` and the line jumps
- then insert mode, deleting and changing, text objects, copy and paste, big jumps, search and replace, the dot command, and finally macros in the Macro Citadel

![The world map: level, XP bar, stars and streak at the top, the zones with their keys and status, and details of the selected zone with its story and quest trail](/images/world-of-vim/v1/map.jpg)

Each zone has a quest giver who tells you what you're about to learn, with a tip for your hands, then three learn quests, optional practice, and a boss with a time limit. Beat the boss and the next zone opens. Along the way you earn XP, stars and achievements, like *No Arrows Attached* or *Macro Mage*.

![A quest offer: the h j k l keycaps with arrows, where to put your fingers, the job and the reward, with a and q to accept or decline](/images/world-of-vim/v1/quest.jpg)

There are two kinds of challenge. In a move challenge you walk onto a glowing spot. In an edit challenge you make your buffer match a target shown next to it, with the differences highlighted as you type.

The text is real: pages of TypeScript, Lua and prose. No grids of dots. The point is that what you practise is what you'll edit tomorrow.

## Par makes it honest

Every challenge has a par: the fewest keys that can do it. Your keys are counted live in the corner. Finish and you get a star, reach par and you get two, reach par fast and you get three.

Par only works if it's real, so it isn't guessed. A solver searches for the shortest solution, and the test suite replays every challenge's solution in a clean Neovim to prove par can be reached. If a challenge's par is wrong, the build fails.

Counting has to be honest too. I use LazyVim, which is full of things that change what keys do: completion, autopairs, `j` mapped to `gj`, flash on `f`. A game buffer turns all of that off for itself only, and keys are counted as you typed them, not as mappings expand them. `ciw` is three keys, `<Esc>` is one.

## A coach, not a score

A score tells you that you were slow. It doesn't tell you why. So after every challenge the result card reads the keys you actually pressed and points at the waste:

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

It catches repeats a count would do in one go, `Esc` pressed when you were already in normal mode, a word backspaced away letter by letter, and commands the par run used that you didn't. Under that is the par solution, one command per line in plain words: `ci(` is "change inside ( )", `3dw` is "delete 3 words".

Press `w` and the par solution plays itself on a fresh copy of the challenge, one command at a time, with a narrator ticking off each step. Seeing the short way right after doing it the long way is what makes it stick.

## Practise on your own code

The most useful part is `:WoV here`. Open any file, put the cursor somewhere, and run it. World of Vim copies the code around the cursor into a game buffer, so your file is never touched, and builds a tour of six challenges through it: moves, plus the edits real work is made of, like renaming an identifier, deleting a line, or rewriting what's inside `( )`.

Par for these has to be found on the spot, on code the game has never seen. So there's a model of Vim's motions written in Lua, ported from Neovim's own C, fast enough to search a screen of code in a blink. Every solution is then replayed in real Neovim before you see it, and a test checks the model against real Neovim, motion by motion, from random spots in real code.

## Keeping it up

The game is the start, not the goal. A few things carry it into everyday editing:

- **Daily quest**: five challenges picked from your weakest spots, with spaced repetition bringing old ones back, and a streak to keep
- **The Arena**: keystroke golf, fewest keys wins, every trick allowed
- **Strict mode**: outside the game, press `j` four times in a row and it suggests `4j` or `}` instead
- **The endgame**: after every boss, expeditions count habits in your real editing, like 50 text objects or 300 moves without an arrow key

## Built with an agent

I didn't write the code by hand. I wrote a brief: the zones, the feel, the rules for par and the tests that had to exist. An agent built it. I played it and sent back what felt wrong. The test that replays every challenge is what made that safe: the agent could add a hundred challenges, and the build would say whether every one of them was fair.

## Try it

It needs Neovim 0.10 or newer and has no dependencies. With lazy.nvim:

```lua
return { "mmarinovic/wov.nvim", cmd = "WoV", opts = {} }
```

Then run `:WoV`. The code is open source [on GitHub](https://github.com/mmarinovic/wov.nvim). If a challenge feels unfair, or you know a shorter way than par, open an issue. That's a bug.
