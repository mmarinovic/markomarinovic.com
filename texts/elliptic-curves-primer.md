---
title: "The curves that protect the internet"
date: "2026-12-05"
description: "Every HTTPS connection and every Bitcoin transaction leans on the same idea: a curve, a clock and a number nobody can guess. Here's how it works, with pictures instead of heavy math."
---

You trust a curve every day, and you've probably never seen it.

Every time you open a website over HTTPS, and every time someone moves bitcoin, a curve does part of the security work. On the web, it does two jobs. It sets up the secret key that encrypts your connection. It also sits inside many of the certificates that prove a website is who it says it is, most often a curve called P-256. Bitcoin signs its transactions with another curve, called secp256k1.

Different curves. Same idea. And you don't need a math background to understand it.

This is a primer on three things: how it works, why it's hard to break, and what could change that.

## Public and private keys

You have two keys. A private key, which you keep secret. A public key, which you can show to anyone.

The private key signs things. The public key lets anyone check that a signature really came from you, without learning the private key. That's how your browser knows it's really talking to your bank. That's how a Bitcoin wallet proves you're allowed to spend your coins.

The whole system rests on one property:

Going from the private key to the public key is easy. Going back is practically impossible.

The rest of this piece is about how a curve gives you exactly that.

## Math on a clock

Normal arithmetic fails here, for two reasons. Numbers keep growing as you multiply them, and a computer can't store endlessly long numbers. And fractions like 1/3 have to be rounded, while a signature has to come out identical on every computer, down to the last digit, or the check fails.

So this kind of math runs on a clock. Every number lives on the clock, and when you go past the top, you wrap around to the start. On a normal 12-hour clock, 10 o'clock plus 5 hours is 3 o'clock, not 15. Numbers never grow beyond the size of the clock. Every answer is a whole number, exact everywhere.

But not every clock works. Try jumping forward 4 hours at a time, starting at 0.

![A 12-hour clock and a 17-hour clock side by side, both jumping 4 hours at a time. The 12-hour clock is stuck on 0, 4 and 8. The 17-hour clock reaches all 17 hours. Then the 12-hour clock gives way to Bitcoin's clock, a ring with about 1.16 × 10⁷⁷ hours, whose hand stays at 0 while a counter climbs to a trillion jumps](/images/elliptic-curves-primer/v3/clock-jumps.mp4)

On the 12-hour clock you visit 0, 4 and 8, and land back on 0. You're stuck on three hours. The other nine stay dark forever.

Now look at the 17-hour clock. 17 is a prime number, a whole number that only divides evenly by 1 and itself, and the same jumps reach every hour once before coming back to 0. Bitcoin's clock is prime too, with about 1.16 × 10⁷⁷ hours, a number with 78 digits. Jumping 4 hours at a time, a billion jumps a second, going once around it would take about 10⁶⁰ years.

```widget
clock-playground
```

That's why real cryptography uses prime-sized clocks. Whatever jump size you pick, you reach every hour, so nothing gets stuck in a smaller loop.

A prime clock gives you something else too: division, which means undoing a multiplication. On the 17-hour clock, 4 × 13 = 52, which wraps to 1, so multiplying by 13 undoes multiplying by 4. On a prime clock, every number except 0 has a partner like that. The curve below needs that, and so do the attacks later on.

Here's the catch. A giant clock on its own isn't a lock. If everyone jumped 4 hours at a time and your private key just said how many jumps, anyone who saw where you landed could divide by 4 on the clock and get your key back instantly.

You need a way to combine things that has no division button.

That's what the curve is for.

## The curve

Bitcoin's curve is written y² = x³ + 7. Pick a number for x, multiply three copies of it together (x × x × x) and add 7. A point (x, y) is on the curve when y × y equals that number.

![The curve y² = x³ + 7 drawn on a grid: a smooth line that comes in from the top right, bends around the left side near x = −1.9, and goes back out to the bottom right, mirrored across the horizontal axis](/images/elliptic-curves-primer/v3/curve-y2-x3-7.svg)

P-256 has a slightly different formula, but the same shape and the same rules. And the 7? Almost any number could stand in for it. Once the curve is drawn on a clock, you'll see how that number gets chosen.

## Adding two points

Curves like this one have a strange and useful property. You can add two points on them and get a third point that's also on the curve.

Pick two points, P and Q, and draw a straight line through them. In almost every case, the line hits the curve at exactly one more spot. Flip that spot across the horizontal axis, and you have P + Q.

![Points P and Q sit on the curve. A line through them hits the curve a third time, and that point flips across the horizontal axis to give P + Q. Then Q slides along the curve onto P, the line turns into the line that just touches the curve at P, and the flipped point becomes 2P](/images/elliptic-curves-primer/v3/point-addition.mp4)

What about adding a point to itself? Slide Q along the curve onto P. The line turns with it until it just touches the curve at P. Its other hit, flipped, is P + P, or 2P.

It looks like an odd rule. It behaves like real addition. The order doesn't matter, and you can keep adding.

There's one special case. When a line goes straight up and down, it never hits the curve a third time. The sum is then a special "zero" point that sits off the grid, at infinity, and adding zero to any point leaves it unchanged.

## The curve on a clock

Now combine the two ingredients. Draw the curve with clock arithmetic.

A 97-hour clock has only the whole hours 0 to 96, so the smooth line breaks into separate dots. A dot is a pair (x, y) where y × y and x³ + 7 land on the same hour.

![The smooth curve breaks into particles that settle onto a 97 by 97 grid. The grid then fills column by column. A side panel shows x³ + 7 for each x, a small 97-hour clock dial spinning to where it wraps, and which y values fit. It ends with 78 dots mirrored across the middle row. Then a straight line through two dots, G and 2G, wraps off one edge and back on the other, hits a third dot, and flips to 3G](/images/elliptic-curves-primer/v3/curve-on-a-clock.mp4)

How do you find the dots? Four steps:

1. Go through every x from 0 to 96. Work out x³ + 7 and wrap it around the clock. For x = 5, that's 132, which wraps to 35.
2. Keep every y whose y × y wraps to the same number. 36 × 36 is 1,296, which also wraps to 35, and so does 61 × 61. So x = 5 gets two dots. Some x values have no y that fits, and get no dots.
3. Every dot has a twin across the middle of the grid, because y and 97 − y always give the same y × y on this clock. 36 and 61 are one such pair.
4. You end up with 78 dots. Add the invisible zero point, and the curve has 79 points in all.

The adding rule still works on the dots. In the video, a line through a dot labelled G, (1, 28), and its double, 2G, (68, 81), runs off one edge of the grid and comes back on the opposite edge, like Pac-Man. Its third hit is (53, 59), and flipping it gives (53, 38): 3G, three copies of G added together.

```widget
curve-adder
```

Now, the 7. Almost any number can stand in for it, as long as it isn't 0: y² = x³ has a sharp point where the adding rule breaks. Think of the number as a dial. Turn it, and the number of points on the curve changes.

Designers want that count to be a prime number, for the same reason the clock should be prime-sized: nothing gets stuck in a smaller loop. On this clock, + 7 gives 79 points, which is prime. + 8 would give 84, which isn't, while + 5 also gives 79 and would work just as well. For Bitcoin's real clock, 7 is the smallest positive number that gives a prime count.

That's why it was picked.

## From a private key to a public key

Everyone using the same curve agrees on one starting dot, like G above. Your private key is a random number, and it says how many copies of the starting dot to add together. The dot you land on is your public key.

![On the left, 256 coin flips fill a 16 by 16 grid, and the bits become a private key written in hex and in decimal. Then the toy key 53 appears in binary, 110101. A cursor walks along the bits while arcs jump across the 97-hour clock's dots, doubling for every bit and adding the start for every 1, until they land on the public key, 53 × start](/images/elliptic-curves-primer/v3/private-to-public.mp4)

1. Flip a coin 256 times. Heads is 1, tails is 0. Each flip is one bit, and together they make one huge number: your private key. In normal digits, it's up to 78 digits long. Programmers write it more compactly, as 64 characters.
2. A real key is too big to draw, so the video switches to a toy key, 53. Written in ones and zeros (binary), 53 is 110101.
3. You don't add the starting dot 53 times one by one. Start with one copy for the leading 1. Then read the remaining digits from left to right: each one doubles what you have, and if it's a 1, you add one more copy of the start. That gives 1, 2, 3, 6, 12, 13, 26, 52 and finally 53 copies, in 8 steps instead of 52.
4. The dot you land on, 53 × start, is your public key.

That doubling is why going forward is fast. A real 256-bit key takes about 380 steps, well under a millisecond.

Going backward is another story. There's no known way to divide one point by another and get the count back.

Keep one detail in mind for later. This toy curve has 79 points, counting the zero, so adding 79 copies of the start brings you back to zero and the count starts over. That gives you two clocks: the 97-hour one the dots are drawn on, and a 79-hour one that counts copies.

## Why you can't go backward

Now switch sides. You're the attacker.

You know the starting dot. You know the public key. You want the private key: how many copies it took. Is there a formula? No. So what's left? Trying. Add the start once, twice, three times and so on, one line-and-flip each time, and check whether you've landed on the public key.

![On the 97-hour clock, an attacker tries 1 × start, 2 × start, 3 × start and so on, each try landing on a different dot. One try lands close to the public key on screen and still misses. Try 53 hits it. Then the real numbers appear: about 1.16 × 10⁷⁷ possible keys, a shortcut of about 3.4 × 10³⁸ steps, and a timeline that zooms out until the age of the universe is a thin red sliver next to 10.8 trillion years](/images/elliptic-curves-primer/v3/guessing.mp4)

Where each try lands looks random. In the video, try 41 lands close to the public key on screen, and that tells you nothing. Close means nothing here. Try 53 hits it. On a 97-hour clock, that takes a split second.

```widget
key-game
```

Now scale it up. Bitcoin's real curve has 115,792,089,237,…,494,336 possible private keys, about 1.16 × 10⁷⁷. That's close to the size of its clock, but a different number. The best known shortcut, explained in the next section, cuts the work to about 2¹²⁸ curve additions, where 2¹²⁸ means 128 twos multiplied together: roughly 3.4 × 10³⁸.

Even at 10¹⁸ additions a second, a billion billion and far faster than any computer that exists, that takes about 10.8 trillion years. The universe is 13.8 billion years old. The search would take about 780 times as long.

Easy to go one way. Practically impossible to go back.

That's the whole lock.

## The shortcut: why 256 bits only buys 128

Where does that 2¹²⁸ come from?

Bitcoin's curve has about 2²⁵⁶ possible keys, so trying them all would take about 2²⁵⁶ steps. The best known attack, called Pollard's rho, gets by with the square root of that. How? It doesn't look for the key. It looks for a repeat.

In the video, the attacker walks from dot to dot. Every dot on the walk is a mix of the two points they know, so they always know its recipe.

![On the 97-hour clock, a walk of points starts at a mix of the start and the public key. Each step adds one of three fixed mixes, chosen by the point it's on. At step 11 the walk lands on point 5 again. The points rearrange into the shape of the Greek letter ρ, a tail running into a loop, and the two recipes for the repeated point give the private key, 53. Then two bars compare 2²⁵⁶ tries for brute force with 2¹²⁸ steps for the walk](/images/elliptic-curves-primer/v3/pollard-rho-2.mp4)

1. Each point is a × start + b × public key, with a and b that the attacker keeps track of. What they don't know is how many copies of the start that adds up to, because that depends on the private key.
2. Each step adds one of three fixed mixes, picked by a fixed rule from the point's own coordinates, so the same point always takes the same step.
3. There are only 79 points, so the walk is bound to land on a point it has already visited. Here, point 11 is point 5.
4. From there it would go round the same loop forever. Drawn out, the walk is a tail running into a loop, the shape of the Greek letter ρ, which gives the attack its name.

The repeated point has two recipes: 19 × start + 20 × public key, and 37 × start + 45 × public key. The second recipe has 18 more copies of the start and 25 more copies of the public key, yet lands on the same dot. So the extra 25 copies of the public key have to cancel out 18 copies of the start.

On the 79-hour clock that counts copies, that means 25 times the private key lands 18 hours before 0, at hour 61. Only 53 does that: 25 × 53 = 1,325, which wraps to 61. It took 12 points, where trying every key could take up to 78.

Why do repeats come so quickly? For the same reason that 23 people in a room have a better-than-even chance that two share a birthday: you're comparing every pair. Among n possible points, a repeat is expected after about √n of them. For Bitcoin, √(2²⁵⁶) = 2¹²⁸.

Cryptographers call that 128 bits of security: about 2¹²⁸ steps to break a 256-bit key. That's not half the work. It's 2¹²⁸ times less. And it's still far out of reach.

Real attackers run thousands of these walks at once on graphics cards and wait for two of them to collide. The largest full-size curve keys broken this way in public are about 112 to 117 bits long, by academic teams using clusters of game consoles and programmable chips.

Bitcoin also has a set of public puzzle keys that are deliberately weak: each is known to sit in a small range. One of them, puzzle 135, was [reportedly cracked](https://habr.com/ru/articles/1064866/) in 2026 with a close cousin of this walk built for exactly that case. Its expected cost was about 2⁶⁷ steps. A full 256-bit key needs about 2¹²⁸, which is 2⁶¹ times more work: over two billion billion times as much.

Curves are chosen so that nothing faster than this general attack is known. That's also why curve keys are so short. An older system called RSA has faster attacks against it, so it needs 3,072-bit keys for the same 128-bit security.

So how do keys actually get stolen? Almost never by math. They leak through the mistakes around it: wallets that generated keys from numbers that weren't random enough, signing software with bugs, malware, and stolen backup words.

The lock holds. The hands holding the key slip.

## Two curves

Bitcoin's curve is called secp256k1. P-256 is also called secp256r1. Same machine, different settings, and neither was invented for Bitcoin.

P-256 came from NIST, the US standards body, in the late 1990s. Both appear in SEC 2, a list of standard curves published in 2000 by a group of companies led by Certicom, and Bitcoin's creator picked secp256k1 from that list. Why that one? Nobody knows exactly.

Bitcoin's settings are very simple: the 7 in y² = x³ + 7 and a clock of a specific, easy-to-describe size. P-256's settings include a long number derived from a starting value that the NSA supplied in the 1990s with no explanation.

For years people wondered: did it hide a backdoor? That doubt is one reason people trusted simple curves more. In 2026, [researchers reported](https://www.anthropic.com/news/ecdsa-curve-origins) that the starting value came from an ordinary random-number generator seeded from a computer's clock in 1997, which makes a hidden backdoor much less likely. Neither curve is known to be broken.

## What a quantum computer would change

Everything above assumes a regular computer. A quantum computer plays by different rules. Its qubits can hold many possibilities at once, but reading them out gives you only one.

In 1994, a mathematician named Peter Shor found a method that a large quantum computer could use to go backward, from a public key to the private key.

You'll often hear it described as trying every key at once. That's not quite right. Reading a quantum computer that holds every answer gives you one random answer, which is useless. The trick is to stop looking for the answer and look for a pattern instead.

In the video, each square on the left is one pair of numbers, (a, b), standing for a × start + b × public key. The grid on the right holds the possible results.

![On the left, a grid of all pairs (a, b), where each pair stands for a × start + b × public key. It fills with one color per landing dot, then everything dims except the pairs that land on the start, which form tilted lines. On the right, a grid of possible results starts fully lit and ripples as waves interfere, until only tilted lines of green cells survive. One result, (3, 1), is read out, and dividing 1 by 3 on a 79-hour clock gives the private key, 53](/images/elliptic-curves-primer/v3/quantum.mp4)

1. A regular computer checks one pair at a time. A quantum computer can hold all 6,241 pairs of this toy version at once (79 × 79, every pair of hours on the 79-hour clock) and work out where each one lands. In the video, each landing dot has its own color.
2. Look at the pairs that land on one dot, here the start itself. They form tilted lines. Every dot gives lines with the same tilt, and the tilt is set by the private key.
3. Then the quantum computer makes the pairs interfere, like ripples on a pond. Where waves line up they grow, and where they clash they cancel. Everything that doesn't fit the pattern cancels out.
4. Read the result once. You don't get one of the pairs. You get two numbers that describe the pattern, here (3, 1). One possible result, (0, 0), says nothing, and if you get it, you simply run again.
5. One division on the 79-hour clock turns the result into the private key: divide the second number by the first. 1 ÷ 3 asks what number, times 3, lands on 1. The answer is 53, because 3 × 53 = 159, which wraps to 1.

So should you panic? Not yet. Two limits matter.

- It needs a public key to start from. In Bitcoin, most kinds of address hide the public key until you spend from them. The newest kind, and the very earliest coins, show it from the start. A website's public key is always visible.
- It needs a large, stable quantum computer. Today's machines have up to a few thousand physical qubits, and they make frequent errors. Breaking a 256-bit curve would take one to two thousand error-corrected qubits, and because many noisy qubits have to team up to make one reliable one, most estimates call for hundreds of thousands of physical qubits. The most optimistic designs need tens of thousands. Nobody knows when, or whether, such a machine will exist.

### The race at spend time

The first limit is weaker than it looks. Hiding your public key protects you only until you spend. The moment you send a transaction, the key is out in the open, and your coins sit there until a miner confirms it. Bitcoin finds a block every 10 minutes on average. Could an attacker recover your key inside that window and send your coins somewhere else first?

In December 2026, five researchers, four of them from Google Quantum AI, published [a paper](https://arxiv.org/abs/2612.13694) that asks exactly that. Their answer rests on one observation: most of Shor's method doesn't need your key at all.

The work splits in two. The first part needs only the curve and the shared starting point, so it can run before any target appears. The machine is *primed*, and then it waits. The second part starts when a public key shows up, and it's the only part that has to race the clock. Worse, one primed machine can go after many keys, one at a time, paying only for the second part each time.

Then they split that second part across a fleet. Their estimate:

- On one primed machine, a Bitcoin key takes about 292 seconds.
- Spread across at most 13 machines linked by a quantum network, or at most 37 linked by ordinary networking, it takes about 21 seconds.
- That raises the chance of finishing before the next block from about 61% to about 96%.

Ethereum makes a new block every 12 seconds, which was too fast for this kind of race. For the first time, the paper puts it within reach too. And Ethereum shows an account's public key in its first outgoing transaction, so most keys there are exposed long before any race starts.

Now read the fine print. This is a preprint, not yet peer-reviewed. It assumes fast quantum hardware, with error correction running about once a microsecond, and each machine needs 1,457 error-corrected qubits. The paper doesn't say how many physical qubits that takes. No such machine exists today, let alone 13 of them.

But the direction is clear. Hiding your key won't save you, and neither will spending fast. The authors' conclusion is that only new signatures, built on post-quantum math, will.

Remember the other job curves do on the web: setting up the secret key that encrypts a connection. That's where the problem is most urgent. Encrypted traffic can be recorded today and decrypted later, once a big enough quantum computer exists.

So the internet isn't waiting. It's already switching that job to post-quantum cryptography: new locks built on different math puzzles that Shor's method doesn't help with. NIST published the first standards in 2024, and most browsers already use them to set up connections. Signatures, including website certificates and Bitcoin's, mostly haven't switched yet.

Bitcoin can switch too. It's software plus rules that its users agree on, and the rules can change. The hard part is existing coins, especially those whose public keys are already visible on the blockchain. Their owners would have to move them to a new kind of address before a big enough quantum computer exists. Coins in lost wallets can't be moved at all.

## The short version

Your private key is a huge random number. Your public key is that many copies of a shared starting point, added together on a curve drawn on a clock.

Going forward takes a few hundred steps. Going backward has no known shortcut better than about 2¹²⁸ steps, which no computer that exists can do. A large quantum computer wouldn't need to search: Shor's method finds the key in far fewer steps.

The lock is strong today. It won't be strong forever. That's why the internet is already building new ones.
