---
title: Combinatorial High-throughput Analysis & Optimization for Synthesis
shortTitle: CHAOS
order: 4
category: Database Engineering
year: 2026
draft: false
blurb: A first-principles database that pairs disordered high-entropy oxides with the ordered phases they compete against.
summary: >-
  A first-principles database linking disordered high-entropy oxide ensembles
  with 96,000+ ordered binary and ternary reference oxides, searchable through
  an extended AFLUX API or in plain language through CHAOS-Agent.
role: Co-First Author
stack:
  - C++
  - SQLite
  - AFLUX
  - AFLOW
link:
  label: Read the Paper
  href: 'https://s4e.ai/chaos.html'
screenshots:
  - caption: >-
      Elemental coverage of the oxide calculations. (a) Disordered high-entropy
      oxides, (b) binary and (c) ternary reference oxides; each cell counts the
      calculations containing that element.
    src: '../../media/chaos-fig1-elements.png'
  - caption: >-
      Lattice-distortion descriptors. Each disordered oxide is modelled as an
      ensemble of relaxed supercell representatives, here for (Co,Cu,Fe,Ni)O,
      with the correlations and distributions of the five structural
      descriptors.
    src: '../../media/chaos-fig2-distortion.png'
  - caption: >-
      Composition-only descriptors against calculated distortion. Size and
      electronegativity mismatch scatter on their own; projected onto their
      principal components, the high-distortion systems separate.
    src: '../../media/chaos-fig5-descriptors.png'
  - caption: >-
      Entropy-forming ability (EFA) against a descriptor compatibility score
      for 493 rocksalt systems. High-EFA systems relax less and have smaller
      size and electronegativity mismatches.
    src: '../../media/chaos-fig6-efa.png'
  - caption: >-
      Predicting EFA from the descriptors. Combining distortion and chemistry
      descriptors reaches a Spearman ρ of 0.81 and an AUC of 0.92; the top
      10% of the ranking holds 3.3 times more high-EFA systems than chance.
    src: '../../media/chaos-fig7-prediction.png'
  - caption: >-
      CHAOS-Agent benchmark. With database access, five language models passed
      between 10% and 57% of 49 search questions on the first attempt; without
      it, none passed any.
    src: '../../media/chaos-fig8-agent.png'
---

CHAOS — *Combinatorial High-throughput Analysis & Optimization for Synthesis* — is
a first-principles database for **high-entropy oxides**. Whether a disordered,
many-cation oxide forms depends on how it competes with the many ordered phases
that differ from it in crystal structure and oxygen content, so CHAOS stores
both: disordered oxide ensembles, each a set of relaxed supercells, alongside
**12,599 binary and 83,537 ternary reference oxides** across all seven crystal
systems. The reference entries cover every one-cation subsystem and 98% of the
two-cation subsystems of the disordered oxides.

Each disordered entry carries a library of descriptors. **Lattice-distortion
descriptors** come from the relaxed supercells themselves: how far the lattice
moves from its prototype, how far the atoms are displaced, and an elastic
solubility penalty. **Chemical descriptors** are what an experimentalist can work
out without DFT: electronegativity mismatch on four scales, atomic-size mismatch
on seven radius tabulations, a geometric entropy-to-mismatch parameter, and
valence-electron concentration. Across **503 equimolar rocksalt systems**, the
two families correlate only weakly, so the relaxed structures add information
that composition alone does not.

That pairing makes CHAOS a screening tool. Trained on composition alone, a
ridge model ranks the **entropy-forming ability** of 493 four-cation rocksalt
oxides with an out-of-fold Spearman ρ of **0.76**; adding the distortion
descriptors raises it to **0.81**, with an AUC of **0.92** for picking out the
top quartile. All six systems in the cohort whose full cation set matches a
synthesized rocksalt high-entropy oxide land in that top quartile, and the
screen leaves **22 untested compositions** for synthesis, such as
(Cd,Mg,Mn,Zn)O.

The records are reached through the **CHAOS Search API**, which adopts AFLOW's
**AFLUX** query language and extends it. A query is filtered in two stages: SQL
first, then a **C++** filter that adds conditions AFLUX cannot express on its own,
such as a single component of a stress or stiffness tensor, a property of any atom
of a given element, or the nearest-neighbour distance between a pair of species.
Every record carries a `chaos_id` whose prefix names the organization that
produced it, so a value can always be traced back to its source. On top of the
same API, **CHAOS-Agent** answers questions in plain language through a Model
Context Protocol server: with database access, every model tested passed some
first-attempt searches; without it, none passed any.

On the paper I am a **co-first author**, contributing equally with Jiayue Hu and
Shao-Yu Tseng. With them I built the CHAOS infrastructure, and I built the
search API and the data services behind it.

> With Jiayue Hu, Shao-Yu Tseng, Corey Oses and the Entropy for Energy (S4E)
> Laboratory at Johns Hopkins University. To use CHAOS, visit
> [chaos.s4e.ai](https://chaos.s4e.ai); the analysis dataset and benchmark are on
> [GitHub](https://github.com/entropy4energy/2026-chaos-heo-discovery).
