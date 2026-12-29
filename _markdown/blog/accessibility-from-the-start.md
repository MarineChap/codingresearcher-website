---
title: "Accessibility belongs at the start of a project | CodingResearcher"
description: "How I ended up exploring web accessibility, and why it is now one of the first questions I ask when a project starts."
url: "https://codingresearcher.com/blog/accessibility-from-the-start.html"
lang: "en"
---

[Blog](https://codingresearcher.com/blog/index.html) · Accessibility · 29 December 2026 · 4 min read

# Accessibility belongs at the start of a project

I hadn't planned to look into this subject. Now I think it belongs in every new project, from day one.

I didn't set out to work on accessibility. I set out to build [DysAdapt](https://dysadapt.com/), an app that adapts school worksheets for children with dyslexia, dyspraxia or ADHD. Along the way, I found myself exploring a question I had never really dug into: who can actually use what I build?

You might expect a tool made for these children to be accessible by nature. It isn't. A worksheet can be beautifully adapted and still leave a child with dyspraxia stuck, simply because the exercise only works by dragging labels with a mouse.

## One thing led to another

I started on my own, with the standards: WCAG, the international guidelines, and the RGAA, the method used in France to check them, with its 106 criteria. Put like that, it doesn't sound like much fun. Then I came across [A11y Quest](https://rgaa-checker.com/a11y-quest), a small game (in French) where you face nine obstacles that some people meet on the web every day. Five minutes of it says more than a long speech, and I loved it.

I went on with a course, *Accessibility for EdTech Developers*, by InnovateEDU. And I started looking at the websites around me differently, starting with my own.

## What changed the way I look at it

The first surprise came from listening to DysAdapt with a screen reader, the software that reads the screen aloud to people who can't see it. I typed a wrong password:

### On screen

An error message appears in the form.

### In the headphones

Nothing. You wait, without knowing why you are not logged in.

The page looked perfectly fine. I would never have found the problem by looking at it.

The second surprise was this website. I had reviewed it in September and thought it was in good shape. The full audit found **18 failed criteria**: titles that only looked like titles, a page that scrolled sideways on a phone, image descriptions that were far too long.

There was no ill will in it. These are simply questions we don't think to ask at the beginning.

## Take town halls

Thinking about town halls is what made me see how much is at stake. Signing a child up for school meals, booking an appointment for an identity card, finding the opening hours: more and more of this goes through their website. When an online shop is unusable, you pick another one. You can't pick another town hall.

Across the European Union, the websites of public sector bodies [have to be accessible](https://digital-strategy.ec.europa.eu/en/policies/web-accessibility) and publish an accessibility statement. But a small town doesn't always have someone to follow the subject, and its website is often built by an outside supplier. If accessibility isn't written into the order, it is likely to be forgotten.

Adding a tool on top afterwards doesn't solve it either. The European Commission puts it simply: “It is best to fix accessibility issues at their source.”

## Afterwards, it is harder

That is what I take away from all this. Most of these defects would have cost almost nothing if someone had asked the question on day one.

A colour with enough contrast, chosen at the start, is right on every page. An exercise designed to work without dragging doesn't need to be redesigned. Later on, you have to go back over what already exists. In DysAdapt, new PDF worksheets now carry the structure a screen reader needs, but the older ones don't: they have to be generated again.

It reminds me of something I know well from research labs: reproducibility. Easy to plan at the beginning, painful to add the week before publication.

## The questions I now ask on day one

- Can everything be done with the keyboard, without a mouse?
- What does the page say to someone who can't see it?
- Is any information given by colour alone?
- Is it still readable when enlarged, or on a small phone?
- Are the words simple, and the instructions short?
- Who will try it, among the people concerned?

None of them requires an expert. They just need to be on the table when the project starts, alongside the budget, the deadline and the choice of technology.

And this isn't only about public services. Since 28 June 2025, the [European Accessibility Act](https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng) has also covered services sold to consumers, such as online shops, banking and e-books, with an exemption for very small service companies.

Beyond the law, it is everywhere. In a lab, it is a red and green figure that a colour-blind colleague can't read, an experiment interface that only works with a mouse, or an online questionnaire that excludes some of the participants without anyone noticing.

## And now?

I'm still learning. I'm self-taught on these standards, and an AI assistant helps me with the measurements and the screen reader sessions. It sometimes gets things wrong, so I check every finding.

But I enjoy this work, and it is close to what I have always done: making software work for someone other than the person who wrote it. So I now offer it to anyone who has a website, whether it is brand new or ten years old: [see the accessibility audit](https://codingresearcher.com/accessibility-audit.html).

[← All articles](https://codingresearcher.com/blog/index.html)

## Is your website usable by everyone?

Send me its address. The first look is free.

[Email me](mailto:marine@codingresearcher.com?subject=Accessibility%20-%20first%20look)

marine@codingresearcher.com
