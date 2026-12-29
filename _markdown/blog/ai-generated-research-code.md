---
title: "AI-generated research code: from prototype to solid"
description: "AI is good at research prototypes. What I find in AI-generated lab code, and five steps to make it solid before you publish."
url: "https://codingresearcher.com/blog/ai-generated-research-code.html"
lang: "en"
---

[Blog](https://codingresearcher.com/blog/index.html) · Research code · 29 December 2026 · 4 min read

# AI-generated research code: from prototype to solid

AI makes good prototypes. When it's time to publish, you need something you can rely on.

I use AI in my own work, so I'm not going to tell you to do without it. To explore a dataset, plot a figure or find your way around a library you don't know, it saves a lot of time.

But a script that produced a figure once is not yet code you can build on. It's a prototype. That's fine, as long as everyone knows it.

## What I find in this code

I have taken over AI-generated code for clients. Three things keep coming back:

- **Duplicated code.** The same calculation exists in several places. You fix one copy, and the others stay wrong.
- **Abandoned attempts, only half removed.** An idea didn't work, you asked for another one, and pieces of the first are still there. Nobody knows which ones matter.
- **Code that doesn't do what you think.** The function is called “remove outliers”, for example, but the threshold isn't the one you had in mind.

None of this stops the script from running. That's what makes it hard to see.

## “It runs” doesn't mean “it's right”

A [2026 study](https://arxiv.org/abs/2609.22049) looked at 527 accounts from researchers who code with AI, most of them at US universities. More than half said they ran the code to check it. Automated tests appear in 3% of the accounts, and review by another person in 2%.

The same study found that the less experienced programmers trusted the AI more than themselves. Yet they are the ones for whom a mistake is hardest to spot.

[Another study](https://arxiv.org/abs/2502.17348) points to a risk that is specific to science: the AI can suggest a change that pushes a parameter outside its reasonable range, without the researcher noticing. The paper then describes one analysis, and the code does another.

## Five steps from prototype to solid

### 1. Keep one version

Choose the version that produced your results and put it in Git. From then on, you can delete things without fear: the old versions are still in the history.

### 2. Remove before you add

Delete the abandoned attempts. Keep one function per calculation, and use it everywhere. Code is much easier to check when there is less of it.

### 3. Put the parameters in one place

Thresholds, filters, time windows, excluded subjects: gather them in a single file, then compare them one by one with your methods section. It isn't exciting, but this is where the paper and the code drift apart.

### 4. Test it on a case where you know the answer

Build a small dataset by hand, with a result you can work out yourself. Run the code on it, and keep this check as an automated test. The AI can write the test, but the expected result has to come from you.

### 5. Have someone else run it

Give the repository to a colleague, on another computer, with only the README to help. Then try to explain each function to them. The one you can't explain is the one to look at first.

## What about confidentiality?

With an online assistant, what you paste leaves your computer. Before sending it unpublished data, information about participants or a partner's code, check what your institution and your agreements allow.

For my part, I use an online AI only if the client agrees and if it really helps the project. The rest of the time, I use a local model, which runs on my own machine.

## Do you have to do this every time?

No. A quick plot to see whether an idea holds can stay a prototype, and be thrown away. The work is worth it when:

- the results are going into a paper;
- other people in the lab start using the code;
- the next experiment depends on it.

If you are at the first of these, my [10-point checklist for publishing research code](https://codingresearcher.com/publish-your-code.html) takes over from here. And if your PhD students all have this question, it is also the subject of one of my [workshops](https://codingresearcher.com/workshops.html).

[← All articles](https://codingresearcher.com/blog/index.html)

## Is your prototype about to become a paper?

Tell me about your code and what worries you. The first look is free.

[Email me](mailto:marine@codingresearcher.com?subject=AI%20prototype%20-%20first%20look)

marine@codingresearcher.com
