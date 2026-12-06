---
title: "The curves that protect the internet"
date: "2026-12-05"
description: "Every HTTPS connection and every Bitcoin transaction leans on the same idea: a curve, a clock and a number nobody can guess. Here's how it works, with pictures instead of formulas."
---

Every time you open a website over HTTPS, and every time someone moves bitcoin, a curve helps do the security work. About half of the certificates that prove a website is who it says it is are signed with a curve, most often one called P-256. Bitcoin uses another, called secp256k1. They run on the same idea, and you can understand that idea without any formulas.

This is a primer on how it works, why it's hard to break, and what could change that.

## Public and private keys

You have two keys. A private key, which you keep secret, and a public key, which you can show to anyone.

The private key signs things. The public key lets anyone check that a signature really came from you, without learning the private key. Your browser uses this to check that it's really talking to your bank. A Bitcoin wallet uses it to prove that you're allowed to spend your coins.

The whole system rests on one property. Getting from the private key to the public key is easy. Getting back from the public key to the private key is practically impossible. The rest of this piece is about how a curve gives you exactly that.

## Math on a clock

Normal arithmetic doesn't work well here, for two reasons. Numbers keep growing as you multiply them, and computers can't store endlessly long numbers. And fractions like 1/3 have to be rounded, while a signature has to come out exactly the same on every computer, down to the last digit, or the check fails.

So this kind of math uses a clock. Every number lives on the clock, and when you go past the top, you wrap around to the start. On a normal 12-hour clock, 10 o'clock plus 5 hours is 3 o'clock, not 15. Numbers never grow beyond the size of the clock, and every answer is a whole number, exact everywhere.

The clock size matters. Try jumping forward 4 hours at a time, starting at 0.

![A 12-hour clock and a 17-hour clock side by side, both jumping 4 hours at a time. The 12-hour clock is stuck on 0, 4 and 8. The 17-hour clock reaches all 17 hours. Then the 12-hour clock gives way to Bitcoin's clock, a ring with about 1.16 × 10⁷⁷ hours, whose hand stays at 0 while a counter climbs to a trillion jumps](/images/elliptic-curves-primer/v3/clock-jumps.mp4)

As you can see in the video:

1. Both clocks start at 0 and jump forward 4 hours at a time.
2. The 12-hour clock visits 0, 4 and 8, and lands back on 0. It's stuck on three numbers, and the other nine are never reached.
3. 17 is a prime number, a whole number that only divides evenly by 1 and itself. The 17-hour clock goes 0, 4, 8, 12, 16, 3, 7 and so on, and reaches every hour once before it returns to 0.
4. Bitcoin uses a prime-sized clock too, with about 1.16 × 10⁷⁷ hours. That's a number with 78 digits. After a trillion jumps, the hand has barely moved.
5. At a billion jumps a second, going once around that clock would take about 10⁶⁰ years.

On a prime-sized clock, any jump size reaches every number before repeating, as long as the jump isn't 0 or a whole lap. Nothing gets stuck, which is why real cryptography uses prime-sized clocks.

## The curve

The second ingredient is a curve. Bitcoin's is written y² = x³ + 7. Pick a number for x, multiply three copies of it together (x × x × x) and add 7. A point is on the curve when y times y gives that same result.

![The curve y² = x³ + 7 drawn on a grid: a smooth line that comes in from the top right, bends around the left side near x = −1.9, and goes back out to the bottom right, mirrored across the horizontal axis](/images/elliptic-curves-primer/v3/curve-y2-x3-7.svg)

Why add 7, and not 5 or 8? The 7 isn't special on its own. Almost any number gives a curve like this one. Only 0 is ruled out: y² = x³ has a sharp point at the center, where the adding rule in the next section breaks. The number works like a dial. Different numbers give curves with different numbers of points, and designers keep turning the dial until that count is a prime number, for the same reason the clock above should be prime-sized: nothing gets stuck in a smaller loop. For Bitcoin's clock, 7 is the smallest number that gives a prime count. The number you add doesn't have to be prime itself. It just happens to be here.

P-256 has a slightly different formula, but the same shape and the same rules.

## Adding two points

Curves like this one have a useful property: you can add two points on them and get a third point that's also on the curve.

![Points P and Q sit on the curve. A line through them hits the curve a third time, and that point flips across the horizontal axis to give P + Q. Then Q slides along the curve onto P, the line turns into the line that just touches the curve at P, and the flipped point becomes 2P](/images/elliptic-curves-primer/v3/point-addition.mp4)

As you can see in the video:

1. Pick two points on the curve, P and Q.
2. Draw a straight line through them.
3. The line hits the curve once more. Flip that point across the horizontal axis, and you have P + Q.
4. Now slide Q along the curve until it sits on top of P. The line turns with it.
5. When Q reaches P, the line just touches the curve at P. Its other hit, flipped, is P + P, or 2P.

It looks like an odd rule, but it behaves like real addition. The order doesn't matter, and you can keep adding. There's one special case. If the line is straight up and down, it never hits the curve a third time. The sum is then a special "zero" point that sits off the grid, at infinity, and adding zero to any point leaves it unchanged.

## The curve on a clock

Now combine the two ingredients. Draw the curve with clock arithmetic instead of normal numbers, and the smooth line turns into a scatter of separate dots. Here it is on a tiny 97-hour clock.

![The smooth curve breaks into particles that settle onto a 97 by 97 grid. The grid then fills column by column. A side panel shows x³ + 7 for each x, a small 97-hour clock dial spinning to where it wraps, and which y values fit. It ends with 78 dots mirrored across the middle row. Then a straight line through two dots, G and 2G, wraps off one edge and back on the other, hits a third dot, and flips to 3G](/images/elliptic-curves-primer/v3/curve-on-a-clock.mp4)

As you can see in the video:

1. The video starts with the smooth curve from before. With normal numbers, decimals are allowed, so the points form a continuous line.
2. On a 97-hour clock, only the whole hours 0 to 96 exist. The same rule, y² = x³ + 7, now picks out separate dots: a dot is a pair (x, y) where y × y and x³ + 7 land on the same hour.
3. Go through every x from 0 to 96. Work out x³ + 7 and wrap it around the 97-hour clock. For x = 5, that's 132, which wraps to 35.
4. Keep every y whose y × y wraps to the same number. 36 × 36 is 1,296, which also wraps to 35, and so does 61 × 61. So x = 5 gets two dots. Some x values have no y that fits, and get no dots.
5. Every column gets the same treatment. For x = 65, x³ + 7 is 274,632, which wraps to 25, and the dots are at y = 5 and y = 92.
6. You end up with 78 dots. Add the invisible zero point from the last section, and the curve has 79 points in all. 79 is a prime number, which is exactly what you want. With + 8 instead of + 7, this clock would give 84 points, which isn't prime. The dots mirror each other across the middle of the grid, because y and 97 − y always give the same y × y on this clock.
7. The adding rule still works. A line through G = (1, 28) and 2G = (68, 81) runs off one edge of the grid and comes back on the opposite edge, like Pac-Man. Its third hit is (53, 59), and flipping it gives (53, 38), which is G + 2G = 3G.

## From a private key to a public key

Everyone using the same curve agrees on one starting dot. Your private key is a random number, and it says how many copies of the starting dot to add together. The dot you get is your public key.

One detail matters later. This toy curve has 79 points, counting the invisible zero, so adding 79 copies of the start brings you back to zero and the count starts over. Counting copies therefore happens on a 79-hour clock, even though the dots live on a 97-hour grid.

![On the left, 256 coin flips fill a 16 by 16 grid, and the bits become a private key written in hex and in decimal. Then the toy key 53 appears in binary, 110101. A cursor walks along the bits while arcs jump across the 97-hour clock's dots, doubling for every bit and adding the start for every 1, until they land on the public key, 53 × start](/images/elliptic-curves-primer/v3/private-to-public.mp4)

As you can see in the video:

1. Flip a coin 256 times. Heads is 1, tails is 0. Each flip is one bit.
2. Those 256 ones and zeros are one huge number, and that number is your private key. A wallet stores it as 64 hexadecimal characters, a compact way of writing numbers with the digits 0 to 9 and the letters a to f. In decimal, it's up to 78 digits long. The one in the video has 78.
3. A real key is too big to draw, so the video switches to a toy key, 53, on the 97-hour clock. In binary, 53 is 110101.
4. You don't add the starting dot 53 times one by one. You read the binary digits from left to right. Each digit after the first doubles what you have, and each 1 also adds one more copy of the start. That gives 1, 2, 3, 6, 12, 13, 26, 52 and finally 53 copies, in 8 steps instead of 52.
5. The dot you land on, 53 × start, is your public key.

That doubling is why going forward is fast. A real 256-bit key takes about 380 steps, well under a millisecond.

## Why you can't go backward

Now try it the other way. You know the starting dot and the public key, and you want the private key.

![On the 97-hour clock, an attacker tries 1 × start, 2 × start, 3 × start and so on, each try landing on a different dot. One try lands close to the public key on screen and still misses. Try 53 hits it. Then the real numbers appear: about 1.16 × 10⁷⁷ possible keys, a shortcut of about 3.4 × 10³⁸ steps, and a timeline that zooms out until the age of the universe is a thin red sliver next to 10.8 trillion years](/images/elliptic-curves-primer/v3/guessing.mp4)

As you can see in the video:

1. You know the starting dot and the public key. You don't know the private key.
2. So you try 1 × start, 2 × start, 3 × start and so on. Each try adds one more copy of the start, with the same line-and-flip rule, and you check whether you've landed on the public key.
3. Where each try lands looks random. One try lands close to the public key on screen, and that tells you nothing. Try 53 hits it, so the private key is 53. On a 97-hour clock, that takes a split second.
4. Bitcoin's real curve has 115,792,089,237,…,494,336 possible private keys, about 1.16 × 10⁷⁷. That's close to the size of its clock, but a different number. The best known shortcut for regular computers cuts the work to about 2¹²⁸ curve additions, that is, 2 multiplied by itself 128 times, roughly 3.4 × 10³⁸.
5. Even at 10¹⁸ curve additions a second, far faster than any computer that exists, that takes about 10.8 trillion years. The universe is 13.8 billion years old, so the search would take about 780 times as long.

Easy to go one way, practically impossible to go back. That's the whole lock.

## The shortcut: why 256 bits only buys 128

Where does that 2¹²⁸ come from? Bitcoin's curve has about 2²⁵⁶ possible keys, so trying them all would take about 2²⁵⁶ steps. The best known attack, called Pollard's rho, gets by with the square root of that, because it doesn't look for the key. It looks for a repeat.

![On the 97-hour clock, a walk of points starts at a mix of the start and the public key. Each step adds one of three fixed mixes, chosen by the point it's on. At step 11 the walk lands on point 5 again. The points rearrange into the shape of the Greek letter ρ, a tail running into a loop, and the two recipes for the repeated point give the private key, 53. Then two bars compare 2²⁵⁶ tries for brute force with 2¹²⁸ steps for the walk](/images/elliptic-curves-primer/v3/pollard-rho.mp4)

As you can see in the video:

1. Make points that mix the two points you know: a × start + b × public key. You pick a and b, so you always know each point's recipe. What you don't know is how many copies of the start it adds up to, because that depends on the private key.
2. Walk from point to point. Each step adds one of three fixed mixes, and which one depends only on the point you're on. Here, x + y on a 3-hour clock picks the mix.
3. Because the next point depends only on the current one, the walk is bound to land on a point it has already visited. Here, point 11 is point 5.
4. From there it would go round the same loop forever. Drawn out, the walk is a tail running into a loop, the shape of the Greek letter ρ, which gives the attack its name.
5. The repeated point has two recipes: 19 × start + 20 × public key, and 37 × start + 45 × public key. The public key is k copies of the start, so 19 + 20k and 37 + 45k must land on the same hour of the 79-hour clock. That means 25 × k has to land where −18 does, which is hour 61. Only k = 53 does that: 25 × 53 = 1,325, which wraps to 61. It took 12 points, where trying every key could take up to 78.
6. Repeats come quickly for the same reason that 23 people in a room have a better-than-even chance that two share a birthday: you're comparing every pair. Among n possible points, a repeat is expected after about √n of them. For Bitcoin, √(2²⁵⁶) = 2¹²⁸. The square root halves the number of bits, so a 256-bit key gives 128 bits of security, meaning about 2¹²⁸ steps to break it.

Real attackers run thousands of these walks at once on graphics cards and wait for two of them to collide. The largest curve keys broken this way in public are about 112 to 117 bits, by academic teams using clusters of game consoles and custom chips. Bitcoin also has a public set of puzzle keys that are deliberately small, and one of them, puzzle 135, was [reportedly cracked](https://habr.com/ru/articles/1064866/) in 2026. It only fell because its key was known to sit in a small range, which cut the work to about 2⁶⁷ steps. A full 256-bit key needs about 2¹²⁸ steps, 2⁶¹ times more than that, which is far out of reach.

Curves are chosen so that nothing faster than this generic attack is known. That's also why curve keys are so short: RSA has faster attacks, so it needs 3,072-bit keys for the same 128-bit security.

In practice, keys that do get stolen are almost never broken by math. They leak through mistakes around it: wallets that generated keys from numbers that weren't random enough, signing software with bugs, malware, and stolen backup words.

## Two curves

Bitcoin's curve is called secp256k1. P-256 is also called secp256r1. Both are the same machine with different settings, and neither was invented for Bitcoin. Both come from a list of standard curves called SEC 2, published in 2000 by a group of companies led by Certicom. Bitcoin's creator picked secp256k1 from that list.

Bitcoin's settings are very simple, the 7 in y² = x³ + 7 and a clock of a specific, easy-to-describe size. P-256's settings include a long number derived from a starting value that the NSA supplied in the 1990s with no explanation. For years people wondered whether it hid a trapdoor, and that's one reason people trusted simple curves more. In 2026, [researchers reported](https://www.anthropic.com/news/ecdsa-curve-origins) that the starting value came from an ordinary random-number generator seeded from a computer's clock in 1997, which makes a hidden trapdoor much less likely.

You'll also read that Bitcoin's creator picked secp256k1 because he didn't trust the NSA. I couldn't find any evidence of his reasons. Neither curve is known to be broken.

## What a quantum computer would change

Everything above assumes a regular computer. A quantum computer works differently. It uses qubits, which can be set up so that many possibilities exist together until you read the result.

In 1994, a mathematician named Peter Shor found a method that a large quantum computer could use to go backward, from a public key to the private key. It's often described as trying every key at once. That's not quite right, because if you read a quantum computer that holds every answer, you get one random answer, and that's useless.

The trick is to look for a pattern instead of an answer.

![On the left, a grid of all pairs (a, b), where each pair stands for a × start + b × public key. It fills with one color per landing dot, then everything dims except the pairs that land on the start, which form tilted lines. On the right, a grid of possible results starts fully lit and ripples as waves interfere, until only tilted lines of green cells survive. One result, (3, 1), is read out, and dividing 1 by 3 on a 79-hour clock gives the private key, 53](/images/elliptic-curves-primer/v3/quantum.mp4)

As you can see in the video:

1. Take pairs of numbers, a and b, and work out a × start + b × public key. Since the public key is 53 × start, that's the same as (a + 53b) × start.
2. A regular computer can only check one pair at a time.
3. A quantum computer can hold every pair at once, all 6,241 of them in this toy version.
4. It works out where every pair lands, all together. In the video, each landing dot has its own color.
5. Look at all the pairs that land on one dot, here the start itself. They form tilted lines. Every dot gives lines with the same tilt, and the tilt is set by the private key.
6. Then the quantum computer makes the pairs interfere, like ripples on a pond. Where waves line up they grow, and where they clash they cancel. Everything that doesn't match the tilt cancels out.
7. Read the result once. You don't get one of the pairs. You get two numbers that describe the tilt, here (3, 1). One possible result, (0, 0), says nothing, and if you get it, you simply run again.
8. One division turns the pair into the private key. The 79 points on this tiny curve repeat every 79 copies, so the division happens on a 79-hour clock: 1 ÷ 3 = 53, because 3 × 53 = 159, which wraps to 1.

Two limits matter.

- It needs a public key to start from. If a public key has never been shown, there's nothing to attack.
- It needs a large, stable quantum computer. Today's best machines have around a thousand qubits, and they make frequent errors. Recent estimates for breaking a 256-bit curve range from tens of thousands to hundreds of thousands of qubits, of far better quality than today's. Nobody knows when, or whether, such a machine will exist.

That's why the internet is already switching to post-quantum cryptography, new locks built on different math puzzles that Shor's method doesn't help with. Encrypted traffic can be recorded today and decrypted later, so it pays to switch early. NIST, the US standards body, published the first standards in 2024, and most browsers already use them.

Bitcoin can switch too. It's software plus rules that its users agree on, and the rules can change. The tricky part is coins whose public keys are already visible on the blockchain, which would have to move to a new kind of address first.

## The short version

Your private key is a huge random number. Your public key is that many copies of a shared starting point, added together on a curve drawn on a clock. Going forward takes a few hundred steps. Going backward has no known shortcut better than about 2¹²⁸ steps, which no computer that exists can do. A large quantum computer could, which is why the internet is already moving to new locks.
