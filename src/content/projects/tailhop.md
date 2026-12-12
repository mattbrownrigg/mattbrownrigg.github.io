---
title: TailHop
order: 1
category: NLP Research
year: 2026
draft: false
blurb: A 6.8M-question benchmark showing that more reasoning widens, rather than closes, a model's gap on rare facts.
summary: >-
  Can more reasoning overcome long-tail knowledge gaps? A benchmark of 2- to
  12-hop Wikidata questions, annotated with how popular every entity on the
  chain is, that separates how rare a question is from how many facts it
  composes.
role: First Author
stack:
  - Python
  - vLLM
  - QLever
  - Wikidata
link:
  label: Get the dataset
  href: 'https://huggingface.co/datasets/jhu-clsp/tailhop'
---

Large models are trained on everything, but they do not *know* everything
equally. Knowledge thins out toward the **long tail**: the rare entities and
relations that appear too seldom to be reliably stored in a model's weights.
This project asks whether spending more inference-time reasoning can make up
for that, and whether a multi-hop question about a rare entity fails because
the model is missing a fact or because it cannot *compose* the facts it has.

To pull those apart, rarity and depth have to vary independently. **TailHop**
is **6.8 million** questions of **2 to 12 hops**, enumerated from a
self-hosted Wikidata index, with the English Wikipedia pageviews of every
entity on every chain. A question's popularity is the geometric mean of its
chain's pageviews, so the rareness axis comes from a different instrument than
the model's answers. The evaluation set draws **15,500** questions, 250 in each
hops × popularity-decade cell, and asks every hop on its own as well, which
separates composition failures from missing facts.

Every model gets worse as questions get rarer, open-weight and frontier
alike. GPT-6-Astra answers **84%** of the most popular decade and **31%** of
the rarest. More reasoning helps mainly on popular questions, so it **widens**
the gap to the tail rather than closing it. On rare questions, higher effort
mostly turns "I don't know" into a confident wrong answer, or into reasoning
that never finishes. In the tail, models fail because the facts are missing,
not because they cannot compose them. Web search was the only intervention we
tested that helped across the whole popularity range.

Below are an accuracy map for every model and effort setting, all 15,500
questions with each model's answers, and a hand-picked gallery of failures
with excerpts of the models' own reasoning.

> With [Arda Uzunoğlu](https://ardauzunoglu.github.io/) and [Daniel Khashabi](https://danielkhashabi.com/) at Johns Hopkins University.
> Get the [dataset](https://huggingface.co/datasets/jhu-clsp/tailhop) on
> Hugging Face, or read the [code](https://github.com/mattbrownrigg/comptail).
