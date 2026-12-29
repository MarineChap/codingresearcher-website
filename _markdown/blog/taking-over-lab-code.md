---
title: "Taking over lab code when its author has left | CodingResearcher"
description: "The PhD student or engineer who wrote the lab's code has left. How to take it over step by step, without breaking ongoing experiments."
url: "https://codingresearcher.com/blog/taking-over-lab-code.html"
lang: "en"
---

[Blog](https://codingresearcher.com/blog/index.html) · Research code · 29 December 2026 · 4 min read

# Taking over lab code when its author has left

The software still runs, but the person who wrote it is gone, and nobody dares to touch it.

In [the story of Anna](https://codingresearcher.com/blog/how-lab-software-is-born.html), I described how a handy little tool becomes the lab's software. The story often ends the same way: Anna leaves for another job, and nobody knows how to continue her work.

I have worked on this situation. In one lab, the software that displayed the visual stimuli had been written by an engineer who had since left, then updated in a hurry for years. There were two versions that had long gone separate ways, and the experiments of about ten students depended on them. That project is described in my [use-cases](https://codingresearcher.com/use-cases.html).

Here is the order I would follow.

## First, don't rewrite everything

It's tempting. The code is hard to read, and starting again looks faster. But old code contains decisions that nobody wrote down: a delay added for one particular device, a correction for a faulty sensor. If you start from scratch, you will discover them again one by one, during experiments.

## Understand before you change anything

### Gather all the copies

Look on the server, the laptops, the acquisition computer, the USB sticks. Save each copy as it is, then put them in Git. Only then can you compare them.

### Protect the computer where it still works

Don't update it yet. Note the operating system, the versions of the language and libraries, and the drivers. This is sometimes the only place where that information exists.

### Ask the users

What do they really use? What do they avoid? Which workarounds do they pass on to each other? You may find that part of the software is no longer used by anyone.

### Write to the author, if you can

Prepare a few precise questions rather than “how does it work?”. For example: which version produced the figures in the paper? What should we absolutely not change? What did you mean to fix?

## Find a result you already know

Before changing anything, take old data and try to get a known result again, such as a published figure. If you succeed, you have your reference: after each change, you check that the result is still the same.

If you don't succeed, it's better to know now. The version, the parameters or the data are not the right ones, and that is the first problem to solve.

## Repair in small steps

One change at a time, checked against the reference, then given to the users. Start with what blocks people, not with what is ugly.

In the lab I mentioned, this meant bringing the two versions back into one while the students went on with their experiments. Their protocols kept working all the way through, and a latency bug was fixed along the way.

## When should you rewrite?

Sometimes it is the right choice:

- the hardware or the language is no longer supported;
- nobody can get a known result again, even with the original data;
- the lab only needs a small part of what the software does.

Even then, keep the old version running until the new one gives the same results.

## If the person hasn't left yet

This is the best time to act. Before the last week, ask for four things:

- one version, in a repository that belongs to the lab and not to a personal account;
- an installation done by someone else, with the author watching without touching the keyboard;
- the list of which script produced which figure, and from which data;
- one page on the choices that look strange, and why they were made.

For what comes next, I wrote an article on [documentation that a lab can keep up to date](https://codingresearcher.com/blog/lab-documentation.html).

And name someone to look after the code. Not to do everything, but so that there is always one person who knows which version is the right one.

[← All articles](https://codingresearcher.com/blog/index.html)

## Does this sound like your lab?

Tell me about your code and what's getting in the way. The first look is free.

[Email me](mailto:marine@codingresearcher.com?subject=Research%20code%20-%20first%20look)

marine@codingresearcher.com
