---
layout: ../../components/GuideLayout.astro
title: "Projection traits"
description: "ToMatrix and FromMatrix are the projection traits that connect a format model to the eikomatrix Matrix; the shared LossReport records the losses a projection incurred."
---

The projection traits connect a format model to the format-free Matrix. A format model implements them in its own crate, so the symbology vocabulary stays with the symbology and the super-model stays free of it.

## ToMatrix and FromMatrix

`ToMatrix` projects a format model into the eikomatrix Matrix: the model reads its own symbol, and the projection produces a Matrix. `FromMatrix` builds the format model from a Matrix, which can then encode or decode its symbol. Both traits are defined by `eikomatrix` and answer with the shared LossReport as their error; the implementation lives in the format model's crate, in its `eikomatrix.rs` module.

## The shared LossReport

A projection does not always carry every detail across. The shared `LossReport` is the type through which the traits report those losses: it is empty when the projection is faithful, and it carries one `LossEntry` per loss, each with a machine-readable code and a human-readable detail, when it is loud. The report doubles as the projection error, so a projection that cannot run answers with a report whose entry explains the failure.

## The implementors

`eikomatrix-qr` is the first format model that implements the traits: `QrMatrix` implements `ToMatrix` and `FromMatrix`, and the crate is published on crates.io at 0.1.2. The super-model itself is published on crates.io as `eikomatrix` 0.1.1. The crates live in the eikomatrix/eikomatrix and eikomatrix/eikomatrix-qr repositories; the [projects page](/projects/) links every package to its repository and registry page.

## The sibling projections

eikogram, the Eikogram Drawing Model, receives the SVG projection of a symbol, and eikopixel, the Eikogram Pixel Model, receives its PNG projection. Their sites are [eikogram.org](https://www.eikogram.org/) and [eikopixel.org](https://www.eikopixel.org/).
