---
layout: ../../components/GuideLayout.astro
title: "Getting started"
description: "The published eikomatrix packages install with Cargo, RubyGems, PyPI or npm; package names and versions are the ones in their registries."
---

The eikomatrix packages are published across four registries. The Rust crates `eikomatrix` and `eikomatrix-qr` install with Cargo. The Ruby gem `eikomatrix-qr`, the Python package `eikomatrix-qr` and the TypeScript package `@eikomatrix/qr` wrap the `eikomatrix-qr` engine, and the `eikomatrix` gem carries the command.

## Installation

The super-model and the format model install with Cargo:

```sh
cargo add eikomatrix
cargo add eikomatrix-qr
```

The runtime bindings install with the package manager of their runtime:

```sh
gem install eikomatrix-qr
pip install eikomatrix-qr
npm install @eikomatrix/qr
```

The eikomatrix command installs with `gem install eikomatrix`.

`eikomatrix` is published at 0.1.1 and `eikomatrix-qr` at 0.1.2 on crates.io; the Ruby gem `eikomatrix-qr` is at 0.1.7, the Python package `eikomatrix-qr` at 0.1.0, the npm package `@eikomatrix/qr` at 0.1.0, and the `eikomatrix` gem at 0.1.0. The registry pages are linked from the [projects page](/projects/) and from the home page quickstart.

## What the packages are

`eikomatrix` is the Eikomatrix Matrix Symbol Model: the format-free Matrix, the ToMatrix and FromMatrix projection traits, and the shared LossReport. `eikomatrix-qr` is the QR Code, Micro QR Code and rMQR encoder and decoder. The bindings wrap that engine for Ruby, Python and TypeScript, and the eikomatrix command validates matrix-symbol files.

## Where to go next

The [Matrix page](/guide/matrix/) describes the module grid and the quiet zone, the [projection traits page](/guide/traits/) describes ToMatrix, FromMatrix and the shared LossReport, and the [symbologies page](/guide/symbologies/) describes the QR Code, Micro QR Code and rMQR syntaxes. The drawing and raster projections are eikogram at [eikogram.org](https://www.eikogram.org/) and eikopixel at [eikopixel.org](https://www.eikopixel.org/).
