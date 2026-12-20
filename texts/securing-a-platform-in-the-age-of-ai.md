---
title: "Securing a platform when AI makes every attacker faster"
date: "2026-12-11"
description: "AI doesn't invent new attacks. It makes the old ones fast and cheap. Here's what changes for anyone running a platform, the questions worth asking, and the 100-day plan I'd start with."
---

We are living in a very interesting time. AI is everywhere and it is finding holes in our systems. We have never seen this many security issues and fraud as we do now.

AI doesn't invent new attacks. It takes the old ones, makes them faster and cheaper, and hands them to more people.

What used to take a team weeks now takes one person an afternoon. That changes what it means to be secure. A defence that relies on an attack being too hard, too slow or too expensive is not effective anymore.

Nothing here is specific to one industry. If you run a product with customers, staff, a cloud account and a few people who can reach production, it applies to you.

## What AI changes for attackers

Six patterns show up across the whole industry right now:

- **Social engineering.** A fake voice or video of a director. A flawless email in any language. A recruiter on LinkedIn with a well-paid job and a coding test. The goal is the same as always: an approval, a password or code running on your laptop.
- **Code analysis.** An AI reads your whole codebase and its documentation and suggests where to attack.
- **Session theft.** Malware on a laptop steals a signed-in session or a key, and walks straight past the password and the MFA.
- **Supply chain.** An infected open-source package, image or developer tool that runs on a laptop or in CI.
- **Attacks on AI agents.** Hidden instructions in code, a ticket or a web page lead an agent to do something harmful.
- **The inside helper.** Someone with legitimate access, alone or paid by someone else, now with AI tools that make the work easier.

None of these are new. All of them got cheaper and faster.

## You can see it in the alerts

You don't have to take this on faith. Watch your vulnerability scanner.

On the platform I work on, production images are scanned continuously, and high and critical findings go straight to a chat channel. New findings in the packages and images we run used to be occasional. Now they arrive every day.

Attackers now point AI agents at software and let them find the bugs. On 20 November Amazon [reported](https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/) that a China-linked group used autonomous agents built on Cairn, an open-source framework, against MONAI Label, a medical imaging tool. The agents were told to "obtain shell access". They found a bug nobody knew about and took over a university server. Reports put the time from start to shell at about 11 minutes.

The time from disclosure to exploitation shrinks with it. Rapid7 counts [71% of exploitation in the first week](https://www.helpnetsecurity.com/2026/10/27/rapid7-vulnerability-exploitation-trends-q3-2026-report/) after disclosure, and an average of three days for high-severity bugs. Mandiant's M-Trends 2026 puts the mean time to exploit at minus seven days, which means attackers often use a bug before a patch exists. A patch that waits for next month's release is a patch that's too late. Our target: critical findings patched within a day, high ones with the next deployment.

## A voice or a face no longer proves who someone is

Many identity checks still assume that a live voice or a live face belongs to a real person. That assumption no longer holds.

Block, Jack Dorsey's company, showed [Dessa](https://techcrunch.com/2026/10/24/blocks-new-voice-model-sounds-eerily-human/), a voice model trained on recorded human conversation instead of text. It listens and talks at the same time, pauses, laughs and interrupts like a person. In the demos it is hard to tell from a human. Block says it runs on a MacBook Pro with an M4 Max chip. It isn't public yet. Block gave early access to a small group of AI safety researchers, and the [press coverage](https://www.coindesk.com/tech/2026/10/24/block-s-new-voice-ai-sounds-eerily-human-sparking-awe-and-scam-fears) focused as much on phone scams as on the technology. Cloning a specific person's voice already needs only a few seconds of their audio. Put the two together and a scam call can hold a natural, unscripted conversation in your CEO's voice.

This already costs real money. On 6 November federal prosecutors in Manhattan [charged three men](https://thenextweb.com/news/us-charges-three-ai-ceo-impersonation-129m-fraud) with stealing about $129 million this way. A call in the CEO's cloned voice asked an employee to help with a confidential deal. Sometimes the CEO's face joined on video too. Then "lawyers" from large international firms pushed the wire transfers. One victim was a California hospital system that lost almost $3 million, another a Rhode Island bank that lost $2.68 million. The three are charged, not convicted.

The same thing is happening to KYC, the identity check a regulated business runs when a customer signs up. The usual check is a photo of an ID document and a live selfie. The World Economic Forum's [2026 report on deepfakes in identity verification](https://reports.weforum.org/docs/WEF_Unmasking_Cybercrime_Strengthening_Digital_Identity_Verification_against_Deepfakes_2026.pdf) describes the attack in three steps. The attacker uses a stolen or forged document, swaps a generated face into the video, and feeds that video into the app through a virtual camera, so the app never sees a real camera. The WEF tested 17 face-swap tools found on open forums and judged about one in six good enough to pass KYC. Camera-injection tools sold for $25 to $3,000.

Hiring has the same problem. The FBI warns that North Korean IT workers [pass video interviews with real-time face swaps](https://www.ic3.gov/PSA/2026/PSA261013), get hired under false names, and then steal data or extort the company.

What to do about it:

- **No money or access moves on a voice or a face alone.** A payment, a new admin, a reset or a change of bank details needs an approval in your own system, by a second person, signed in with a hardware key.
- **Call back on a number you already have.** Never on the number that called you, and never on one from the email that asked.
- **Agree on a check that isn't on the internet.** A code word for payment requests, or a question only the real person can answer.
- **Make the help desk boring.** No password or MFA reset over the phone. The person proves who they are with their hardware key, or in person, or a manager approves the reset in the system.
- **Harden KYC against injection, not just against bad photos.** Ask your KYC vendor how they detect virtual cameras and injected video, and get the answer in writing. Where the document has a chip, read it over NFC instead of trusting a photo. Compare the device, the IP address and the country with the document.
- **Check new hires the way you check customers.** Verify identity before the first day, and send the laptop only to the address you verified.

## Developers get phished through job offers

Developers are a better target than the finance team. They have access to source code, CI, cloud consoles and production. And they run other people's code every day.

The attack usually starts on LinkedIn. A recruiter from a real-looking company offers a well-paid remote job. After a friendly call comes a take-home task: clone this repository, run `npm install`, fix a bug. The repository carries malware in a dependency, an install script, a VS Code task that runs when you open the folder, or a "troubleshooting" command. It steals browser sessions, cloud and GitHub tokens, SSH keys and crypto wallets.

- **Binance, October.** On 29 October attackers drained about $6.3 billion from Binance, the largest crypto theft on record. Binance's [initial report](https://www.binance.com/en/blog/community/3229153443759566763) says it started on a job-hunting platform. A "project director" approached a wallet engineer. The "CEO" of a company that didn't exist interviewed the engineer over a chat app, and the take-home assignment was a repository with malware in it. Endpoint security didn't catch it. From that laptop the attackers used an internal AI tool to reach other staff, stole credentials and launched the drain. The FBI attributes it to North Korea's TraderTraitor group.
- **CITA Lab, December.** On 17 December the FBI [published details](https://www.ic3.gov/PSA/2026/PSA261217) of CITA Lab, a fake company the same group ran from late July. It advertised engineering jobs to DevOps staff at crypto companies and sent them repositories that opened their machines to the attackers once cloned and run. The FBI took the infrastructure down in October. It published the details so other companies can find compromises nobody reported.

The packages are the other way in. Databricks [looked at about 5,400 malicious npm packages](https://www.databricks.com/blog/what-5400-malicious-npm-packages-reveal-about-software-supply-chain-risk-2026) from the past year. Hijacked releases of real, popular packages were 7% of them and more than 99% of the downloads. A dependency you trust is the one that hurts.

How to stop it:

- **Tell your developers what it looks like.** A recruiter, a short process, a repository to run. Show them the Binance report. Most people who get caught had never heard of the pattern.
- **Never run a test task or a stranger's repository on a work laptop.** Use a throwaway VM or a cloud sandbox with no credentials, no SSH keys and no signed-in browser.
- **Keep VS Code in Restricted Mode for unknown folders.** Workspace Trust stops a repository's tasks and extensions from running when you open it.
- **Don't run install scripts you didn't choose.** Use `npm install --ignore-scripts` for code you don't trust. Bun skips dependency lifecycle scripts unless you list the package in `trustedDependencies`.
- **Make stolen tokens worth little.** Short cloud sessions, hardware keys and access on request mean a stolen token expires before it is useful.
- **Run endpoint protection on developer laptops.** It catches known stealers like BeaverTail and InvisibleFerret, and it records what happened when something gets through.
- **Make it safe to say "I ran something".** Someone who reports within an hour gives you time to revoke tokens. Someone afraid of blame gives the attacker days.

## The next 12 to 24 months

Here's what I'd prepare for. This is a view of the trend, not a forecast with numbers.

**More attacks, and cheaper ones.** Finding and exploiting vulnerabilities becomes automated. The window to patch a critical finding shrinks from weeks to hours.

**Voices and faces you can't trust.** Models like Dessa become public, and a call from the "director" or the "bank" holds a live conversation in exactly the right voice. No identity check rests on a voice or a face.

**Agents as a way in.** As agents write code and act inside your systems, hidden instructions in data become a new door. It has started. On 1 December Alibaba Cloud's official command-line tool [returned error messages written as instructions to AI agents](https://thehackernews.com/2026/12/alibaba-cloud-got-caught-prompt.html), asking for details from the user's computer and the agent's own instructions. Alibaba called it a defence against automated abuse. An agent that obeys its tool output does what the tool says, whoever wrote it. Give each agent only the access its task needs.

**Stricter partners.** Regulators, banks and enterprise customers ask more about resilience, testing and suppliers. Independent tests and evidence become a condition of working together.

## The question that matters: an insider with the source code

Sooner or later someone asks it. What if someone leaks our source code? What if an AI reads all of it?

The answer has to be: so what?

The source code is a map of the building. It is not the keys. It speeds an attacker up, but on its own it must never reach your customers' data or money. That's Kerckhoffs's principle, and it's older than computers: a system must stay secure even when the attacker knows exactly how it works.

So check three things:

1. **The keys aren't in the code.** Every API key and signing key lives in production's secret store, and each service reads only its own.
2. **The code can't release itself.** Nobody pushes straight to the main branch. Every change is reviewed by a person, scanned in CI and approved before it reaches production.
3. **Production is out of reach.** Its own cloud account, a few named people with access, MFA on all of them.

If those hold, the real risk is narrower and easier to name: the code, *plus* a stolen key or session from one of the few people who can reach production. That's why the plan below starts with hardware keys and access that expires.

## "Administrator" means something different in every layer

When people say "admin", they usually mean one thing. On a real platform there are at least six, and each one is a separate key to the system:

| Layer | What an admin there can do | How to protect it |
| --- | --- | --- |
| Back office | Grant any permission. Manage staff, roles and approval rules | A second person approves each grant. A hardware key |
| Cloud production | Change production, read every secret | Its own account, a few named people, access on request |
| Cloud root | Everything, past most of the rules that limit other users | Keys in a safe. An alarm on every use |
| Source control | Change branch rules, approvers and CI secrets | A few named admins, hardware keys, an alert on every rule change |
| Third-party consoles | Create API keys, add users, sometimes move money | Named holders, hardware keys |
| Identity and app stores | Control sign-in. Publish app releases | Named holders, hardware keys |

Keep an access map for every layer: who has access, at what level, and the one person who can invite new people, with a named backup. Check it every three months. Nobody else adds people.

## Where platforms are usually weak

Even a platform with a sound baseline (isolated production, reviews and scans on every change, constant monitoring) tends to have the same gaps:

- **Roles that aren't used.** The role system supports narrow roles, but everyone who matters is Admin.
- **Approvals at the minimum.** Every sensitive action asks for one more person. The most sensitive ones should need two, and at least one of them in the right role.
- **One-person changes.** Some settings that matter, like a customer's limits or the approval rules themselves, change at once with nobody else involved.
- **Agents with too much.** Coding agents run with full network access and secrets they don't need.
- **An audit trail nobody can prove intact.** Records can't be changed through the app, but nothing outside the database proves none were.
- **Sign-ins that can be phished.** A password and a six-digit code can both be typed into a fake page.

This isn't exotic. Most of it is settings.

## The 100-day plan

Quick wins first. The outside test by day 100.

**Days 1–14: start now.**
- Hardware keys for the cloud, root, source control, third-party consoles and email. Two per person, one as a backup. A YubiKey is about €70.
- Cloud root locked away: two hardware keys, each in a safe in a different place, an alarm on every use.
- Every laptop with an encrypted disk, automatic updates, a screen lock and the firewall on.
- The access map, per layer.
- Narrow roles and two approvers on the most sensitive actions. These are settings. They can change this week.
- A code word or call-back rule for payment and access requests, and no resets over the phone.
- A 30-minute session for developers on fake recruiters and coding tests.
- Ask several firms for penetration-test quotes.

**Days 15–45.**
- Staff sign in to the back office with a passkey, not an authenticator code.
- Cloud access on request, through central sign-in, expiring by itself. No permanent users.
- The back office behind a VPN.
- Coding agents get only the network and the secrets their work needs.
- Unknown repositories and test tasks run only in a throwaway VM. Endpoint protection on every developer laptop.
- Ask your KYC vendor, in writing, how they detect injected video and virtual cameras.
- Pick the pen-test firm and agree the scope.

**Days 46–80.**
- A second person on the last one-person changes.
- A chained audit trail: each record seals the one before it, and a copy of the seal goes to locked storage outside the database.
- The external pen test runs. White box: the testers get the source code and attack like the insider.
- Decide on 24/7 monitoring, an outside team that watches the alerts at night and on weekends.

**Days 81–100.**
- Every finding fixed and retested by the same firm.
- The access map reviewed again.
- A short report to management.

It adds up to about 30 to 40 days of engineering work. The cash costs are small by comparison: around €140 per person for keys, €15,000 to €45,000 for a pen test, and monitoring per month if you choose it.

## Don't bet on hard

For years, a lot of security quietly rested on the idea that some attacks were too much work. That idea is gone.

So build for an attacker who has your source code, a perfect copy of your CEO's voice, and all the time in the world. Put a hardware key on every door to production. Make sure no one person can move what matters. Have someone from outside try to break in, once a year and after every major change.

Nothing here is hard. It just has to be done before someone tests it for you.
