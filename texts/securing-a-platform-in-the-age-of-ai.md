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

- **Social engineering.** A fake voice or video of a director. A flawless email in any language. The goal is the same as always: an approval or a password.
- **Code analysis.** An AI reads your whole codebase and its documentation and suggests where to attack. What took a team now takes one person.
- **Session theft.** Malware on a laptop steals a signed-in session or a key, and walks straight past the password and the MFA.
- **Supply chain.** An infected open-source package, image or developer tool that runs on a laptop or in CI.
- **Attacks on AI agents.** Hidden instructions in code, a ticket or a web page lead an agent to do something harmful. This is prompt injection.
- **The inside helper.** Someone with legitimate access, alone or paid by someone else, now with AI tools that make the work easier.

None of these are new. All of them got cheaper.

## You can see it in the alerts

You don't have to take this on faith. Watch your vulnerability scanner.

Our production images are scanned continuously, and high and critical findings go straight to a chat channel. New findings in the packages and images we run used to be occasional. Now they arrive every day. On the busiest days there are 10 to 15.

That's what AI-assisted vulnerability research looks like from the defender's side. The time from a vulnerability being disclosed to it being exploited keeps shrinking. A patch that waits for next month's release is a patch that's too late. Our target is to patch within a day, or with the next deployment, depending on severity.

## The next 12 to 24 months

Here's what I'd prepare for. This is a view of the trend, not a forecast with numbers.

**More attacks, and cheaper ones.** Finding and exploiting vulnerabilities becomes automated. Patches have to ship in hours.

**Voices and faces you can't trust.** A call from the "director" or the "bank" will sound exactly like the real person. No identity check should rest on a voice or a face.

**Agents as a way in.** As agents write code and act inside your systems, hidden instructions in data become a new door. An agent should hold the least access it can do its work with.

**Stricter partners.** Regulators, banks and enterprise customers ask more about resilience, testing and suppliers. Independent tests and evidence become a condition of working together.

## The question that matters: an insider with the source code

Sooner or later someone asks it. What if someone leaks our source code? What if an AI reads all of it?

The answer has to be: so what?

The source code is a map of the building. It is not the keys. It speeds an attacker up, but on its own it must never reach your customers' data or money. That's Kerckhoffs's principle, and it's older than computers: a system must stay secure even when the attacker knows exactly how it works.

So check three things:

1. **The keys aren't in the code.** Every API key and signing key lives in production's secret store, and each service reads only its own.
2. **The code can't release itself.** Nobody pushes to the main branch. Every change is reviewed by a person, scanned in CI and approved before it reaches production.
3. **Production is out of reach.** Its own cloud account, a few named people with access, MFA on all of them.

If those hold, the real risk is narrower and easier to name: the code, *plus* a stolen key or session from one of the few people who can reach production. That's why the plan below starts with hardware keys.

## "Administrator" means something different in every layer

When people say "admin", they usually mean one thing. On a real platform there are at least six, and each one is a separate key to the system:

| Layer | What an admin there can do | How to protect it |
| --- | --- | --- |
| Back office | Every permission, staff, roles, approval rules | A second person approves each grant; a hardware key |
| Cloud production | Change production, read every secret | Its own account, a few named people, access on request |
| Cloud root | Everything; no rule can limit it | Keys in a safe; an alarm on every use |
| Source control | Branch rules, who approves, CI secrets | Changes only through pull requests |
| Third-party consoles | API keys, users, sometimes money | Named holders, hardware keys |
| Identity and app stores | Sign-in, app releases | Named holders, hardware keys |

Keep an access map for every layer: who has access, at what level, and the one person who can invite new people, with a named backup. Check it every three months. Nobody else adds people.

## Where platforms are usually weak

Even a platform with a sound baseline (isolated production, reviews and scans on every change, constant monitoring) tends to have the same gaps:

- **Roles that aren't used.** The role system supports narrow roles, but everyone who matters is Admin.
- **Approvals at the minimum.** Every sensitive action asks for one more person. The most sensitive ones could ask for two, and for the right role among them.
- **One-person changes.** Some settings that matter, like a customer's limits or the approval rules themselves, change at once with nobody else involved.
- **Agents with too much.** Coding agents run with full network access and secrets they don't need.
- **An audit trail nobody can prove.** Records can't be changed through the app, but nothing outside the database proves none were.
- **Sign-ins that can be phished.** A password and a six-digit code can both be typed into a fake page.

None of this is exotic. Most of it is settings.

## The 100-day plan

Quick wins first. The outside test by day 100.

**Days 1–14: start now.**
- Hardware keys for the cloud, root, source control, third-party consoles and email. Two per person, one as a backup. A YubiKey is about €70.
- Cloud root locked away: two keys, kept in a safe in two places, an alarm on every use.
- Every laptop with an encrypted disk, automatic updates, a screen lock and the firewall on.
- The access map, per layer.
- Narrow roles and two approvers on the most sensitive actions. These are settings. They can change this week.
- Ask several firms for penetration-test offers.

**Days 15–45.**
- Staff sign in to the back office with a passkey, not an authenticator code.
- Cloud access on request, through central sign-in, expiring by itself. No permanent users.
- The back office behind a VPN.
- Coding agents get only the network and the secrets their work needs.
- Pick the pen-test firm and agree the scope.

**Days 46–80.**
- A second person on the last one-person changes.
- A chained audit trail: each record seals the one before it, and a copy of the seal goes to locked storage outside the database.
- The external pen test runs. White box: the testers get the source code and attack like the insider.
- Decide on 24/7 monitoring, an outside team that watches the alerts at night and on weekends.

**Days 81–100.**
- Every finding fixed and retested by the same firm.
- The administrator list reviewed again.
- A short report to management.

It adds up to about 30 to 40 days of engineering work. The costs are small next to it: around €140 per person for keys, €15,000 to €45,000 for a pen test, and monitoring per month if you choose it.

## Don't bet on hard

For years, a lot of security quietly rested on the idea that some attacks were too much work. That idea is gone.

So build for an attacker who has your source code, a perfect copy of your CEO's voice, and all the time in the world. Put a key in every door to production. Make sure no one person can move what matters. Have someone from outside try to break in, once a year and after every major change.

None of it is hard. It just has to be done before someone tests it for you.
