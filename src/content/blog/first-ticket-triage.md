---
cover: "/images/blog/triage-flow.jpg"
category: "Networking"
title: "How I Triage a First-Line Support Ticket"
date: 2025-09-12
tags: ["IT Support", "Workflow"]
excerpt: "A repeatable five-step method for turning a vague 'it doesn't work' into a resolved ticket — without guessing."
---

## Why triage matters

Most support tickets fail not because the tech is hard, but because the
problem was framed wrong from the start. A vague ticket wastes two people's
time — the user's and yours.

I learned this during my IT Support training at Taitotalo, in lab simulations
where we had to clear 20+ user issues per week. The pattern is always the
same: **slow triage causes fast escalations.**

## The five steps

1. **Reproduce** — can I see the failure myself? If I can't reproduce it, I
   don't yet understand it.
2. **Scope** — one user, one device, one app, or many? Each answer sends you
   down a different path.
3. **Isolate** — what is the last known-good state? Did it work yesterday?
   Does safe mode work?
4. **Resolve or escalate** — do I have the rights and the knowledge to fix
   it? If not, escalate with the diagnosis attached, not just the symptom.
5. **Document** — write the fix so the next person doesn't repeat the
   diagnosis. This is the step most people skip, and it's the step that
   saves the most time long-term.

## A worked example

> "Outlook won't open."

- **Reproduce**: launches, then hangs at the splash screen. Yes, I see it.
- **Scope**: one user, one device. Webmail works fine → not an account issue.
- **Isolate**: Outlook opens in safe mode → almost certainly an add-in.
- **Resolve**: disable the third-party add-in, restart, relaunch Outlook.
- **Document**: ticket note + a one-liner in the shared KB.

Total time: ~4 minutes. Without triage, the same ticket can drag on for an
hour while you uninstall and reinstall Office for no reason.

## The mindset

The goal of triage is not to know the answer fast. It's to **narrow the
question** fast. Once the question is small enough, the answer is usually
obvious — or the escalation is obvious. Either way, you move forward.