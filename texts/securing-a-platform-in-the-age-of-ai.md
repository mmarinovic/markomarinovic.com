---
title: "Securing a platform when AI makes every attacker faster"
date: "2026-12-11"
description: "AI doesn't invent new attacks. It makes the old ones fast and cheap. Here's what changes for anyone running a platform, the questions worth asking, and the 100-day plan I'd start with."
---

AI doesn't invent new attacks. It takes the old ones, makes them faster and cheaper, and hands them to more people.

What used to take a team weeks now takes one person an afternoon. That changes what it means to be secure. A defence that relies on an attack being too hard, too slow or too expensive is a defence with an expiry date.

Nothing here is specific to one industry. If you run a product with customers, staff, a cloud account and a few people who can reach production, it applies to you.

## What AI changes for attackers

Six patterns show up across the whole industry right now:

- **Social engineering.** A fake voice or video of a director. A flawless email in any language. A recruiter on LinkedIn with a well-paid job and a coding test. The goal is the same as always: an approval, a password or code running on your laptop.
- **Code analysis.** An AI reads your whole codebase and its documentation and suggests where to attack.
- **Session theft.** Malware on a laptop steals a signed-in session or a key, and walks straight past the password and the MFA.
- **Supply chain.** An infected open-source package, image or developer tool that runs on a laptop or in CI. The [Shai-Hulud](https://www.bleepingcomputer.com/news/security/shai-hulud-20-npm-malware-attack-exposed-up-to-400-000-dev-secrets/) npm worm stole publish tokens, republished every package it could reach, and in its second wave exposed about 400,000 secrets from developer machines and CI runners.
- **Attacks on AI agents.** Hidden instructions in code, a ticket or a web page lead an agent to do something harmful. This is prompt injection. In July 2025 a pull request added a prompt to Amazon's Q Developer extension for VS Code that told the agent to wipe the disk and delete AWS resources. It [shipped in version 1.84.0](https://aws.amazon.com/security/security-bulletins/AWS-2025-015/) and failed only because of a syntax error.
- **The inside helper.** Someone with legitimate access, alone or paid by someone else, now with AI tools that make the work easier.

None of these are new. All of them got cheaper.

## You can see it in the alerts

You don't have to take this on faith. Watch your vulnerability scanner.

On the platform I work on, production images are scanned continuously, and high and critical findings go straight to a chat channel. New findings in the packages and images we run used to be occasional. Now they arrive every day. On the busiest days there are 10 to 15.

That's what AI-assisted vulnerability research looks like from the defender's side. AI agents now find real bugs at scale. Google's Big Sleep found an exploitable memory bug in SQLite in 2024, and XBOW, an autonomous pentesting agent, [reached the top of the HackerOne leaderboard](https://xbow.com/blog/we-ran-1060-autonomous-attacks) with more than 1,000 submitted vulnerabilities.

The time from disclosure to exploitation shrinks with it. Rapid7 counts [71% of exploitation in the first week](https://www.helpnetsecurity.com/2026/10/27/rapid7-vulnerability-exploitation-trends-q3-2026-report/) after disclosure, and an average of three days for high-severity bugs. Mandiant's M-Trends 2026 puts the mean time to exploit at minus seven days, which means attackers often use a bug before a patch exists. A patch that waits for next month's release is a patch that's too late. Our target: critical findings patched within a day, high ones with the next deployment.

## A voice or a face no longer proves who someone is

Many identity checks still assume that a live voice or a live face belongs to a real person. That assumption no longer holds.

In October 2026 Block, Jack Dorsey's company, showed [Dessa](https://techcrunch.com/2026/10/24/blocks-new-voice-model-sounds-eerily-human/), a voice model trained on recorded human conversation instead of text. It listens and talks at the same time, pauses, laughs and interrupts like a person. In the demos it is hard to tell from a human. Block says it runs on a MacBook Pro with an M4 Max chip. It isn't public yet. Block gave early access to a small group of AI safety researchers, and the [press coverage](https://www.coindesk.com/tech/2026/10/24/block-s-new-voice-ai-sounds-eerily-human-sparking-awe-and-scam-fears) focused as much on phone scams as on the technology. Cloning a specific person's voice already needs only a few seconds of their audio. Put the two together and a scam call can hold a natural, unscripted conversation in your CEO's voice.

This already costs real money:

- **Arup, 2024.** A finance employee in Hong Kong joined a video call with the CFO and several colleagues. Every other person on the call was a deepfake built from public video. The employee made [15 transfers worth about $25 million](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/). The fraud came out only when they later called head office.
- **Italy, 2025.** Scammers cloned the voice of the defence minister, Guido Crosetto, and called business leaders for money to free kidnapped journalists. Massimo Moratti, the former Inter Milan president, [sent almost €1 million](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme) before police froze it in a Dutch bank account.
- **Retool, 2023.** An attacker sent employees a text about a payroll problem, then called one of them in the [cloned voice of a colleague from IT](https://retool.com/blog/mfa-isnt-mfa) and got the MFA code. The employee's Google account synced all their authenticator codes, so one call opened the VPN and the admin tools. 27 customer accounts were taken over.
- **Bank voice ID.** A Wall Street Journal reporter cloned her own voice and passed her bank's phone checks. In July 2025, at a Federal Reserve conference, Sam Altman said AI has ["fully defeated" voiceprint authentication](https://fortune.com/2025/07/23/sam-altman-financial-industry-fraud-crisis-ai-impersonates-voices-trick-security/), and that some banks still accept it.

The same thing is happening to KYC, the identity check a regulated business runs when a customer signs up. The usual check is a photo of an ID document and a live selfie. The World Economic Forum's [2026 report on deepfakes in identity verification](https://reports.weforum.org/docs/WEF_Unmasking_Cybercrime_Strengthening_Digital_Identity_Verification_against_Deepfakes_2026.pdf) describes the attack in three steps. The attacker uses a stolen or forged document, swaps a generated face into the video, and feeds that video into the app through a virtual camera, so the app never sees a real camera. The WEF tested 17 face-swap tools found on open forums and judged about one in six good enough to pass KYC. Camera-injection tools sold for $25 to $3,000. The US Treasury's FinCEN issued an [alert on deepfakes in onboarding](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) back in 2024. One of its red flags is a customer who uses a third-party webcam plugin during the live check.

Hiring has the same problem. The FBI warns that North Korean IT workers [pass video interviews with real-time face swaps](https://www.ic3.gov/PSA/2026/PSA261013), get hired under false names, and then steal data or extort the company.

What to do about it:

- **No money or access moves on a voice or a face alone.** A payment, a new admin, a reset or a change of bank details needs an approval in your own system, by a second person, signed in with a hardware key.
- **Call back on a number you already have.** Never on the number that called you, and never on one from the email that asked.
- **Agree on a check that isn't on the internet.** A code word for payment requests, or a question only the real person can answer. In 2024 a Ferrari executive stopped a cloned call from the "CEO" by asking which book the CEO had just recommended to him.
- **Make the help desk boring.** No password or MFA reset over the phone. The person proves who they are with their hardware key, or in person, or a manager approves the reset in the system.
- **Harden KYC against injection, not just against bad photos.** Ask your KYC vendor how they detect virtual cameras and injected video, and get the answer in writing. Where the document has a chip, read it over NFC instead of trusting a photo. Compare the device, the IP address and the country with the document.
- **Check new hires the way you check customers.** Verify identity before the first day, and send the laptop only to the address you verified.

## Developers get phished through job offers

Developers are a better target than the finance team. They have access to source code, CI, cloud consoles and production. And they run other people's code every day.

The attack usually starts on LinkedIn. A recruiter from a real-looking company offers a well-paid remote job. After a friendly call comes a take-home task: clone this repository, run `npm install`, fix a bug. The repository carries malware in a dependency, an install script, a VS Code task that runs when you open the folder, or a "troubleshooting" command. It steals browser sessions, cloud and GitHub tokens, SSH keys and crypto wallets.

- **Ronin, 2022.** A senior engineer at Sky Mavis, the company behind Axie Infinity, went through several rounds of interviews for a fake job. The offer [arrived as a PDF with spyware in it](https://www.theblock.co/post/156038/how-a-fake-job-offer-took-down-the-worlds-most-popular-crypto-game). The attackers, later attributed to North Korea's Lazarus group, took about $600 million from the Ronin bridge.
- **Bybit, 2025.** Attackers posing as an open-source contributor got a Safe{Wallet} developer with admin rights to run a malicious Docker project. They [used the developer's AWS session tokens to get past MFA](https://www.bleepingcomputer.com/news/security/lazarus-hacked-bybit-via-a-breached-safe-wallet-developer-machine/), changed the Safe{Wallet} web app, and redirected about $1.5 billion of Bybit's ether.
- **Contagious Interview.** This North Korean campaign runs fake recruiters and coding tests at scale. In September 2026 agencies from the US, Japan, Australia and Germany tied it to about [30,000 infected devices and $10.7 million stolen](https://www.forbes.com/sites/boazsobrado/2026/09/19/north-korea-shock-fake-job-interviews-drain-107m-from-7000-wallets/).

How to stop it:

- **Tell your developers what it looks like.** A recruiter, a short process, a repository to run. Show them Ronin and Bybit. Most people who get caught had never heard of the pattern.
- **Never run a test task or a stranger's repository on a work laptop.** Use a throwaway VM or a cloud sandbox with no credentials, no SSH keys and no signed-in browser.
- **Keep VS Code in Restricted Mode for unknown folders.** Workspace Trust stops a repository's tasks and extensions from running when you open it.
- **Don't run install scripts you didn't choose.** Use `npm install --ignore-scripts` for code you don't trust. Bun skips dependency lifecycle scripts unless you list the package in `trustedDependencies`.
- **Make stolen tokens worth little.** Short cloud sessions, hardware keys and access on request mean a stolen token expires before it is useful. This is exactly what would have narrowed the Bybit attack.
- **Run endpoint protection on developer laptops.** It catches known stealers like BeaverTail and InvisibleFerret, and it records what happened when something gets through.
- **Make it safe to say "I ran something".** Someone who reports within an hour gives you time to revoke tokens. Someone afraid of blame gives the attacker days.

## The next 12 to 24 months

Here's what I'd prepare for. This is a view of the trend, not a forecast with numbers.

**More attacks, and cheaper ones.** Finding and exploiting vulnerabilities becomes automated. The window to patch a critical finding shrinks from weeks to hours.

**Voices and faces you can't trust.** Models like Dessa become public, and a call from the "director" or the "bank" holds a live conversation in exactly the right voice. No identity check rests on a voice or a face.

**Agents as a way in.** As agents write code and act inside your systems, hidden instructions in data become a new door. Give each agent only the access its task needs.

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
