---
layout: ../../components/BlogPostLayout.astro
title: "Introducing eikomatrix: the Eikomatrix Matrix Symbol Model"
date: 2026-12-25
description: "eikomatrix is the format-free 2-D matrix-symbol super-model: the Matrix module grid and its quiet zone, the ToMatrix and FromMatrix projection traits, and the shared LossReport. This post introduces the model, the QR Code and rMQR format model eikomatrix-qr, the runtime bindings, and the boundary between the matrix and the symbology."
authors:
  - Eikomatrix Team
---

## The problem

Two-dimensional (2-D) matrix symbols describe their subject as a grid of dark and light modules, and the symbologies that use such a grid disagree about almost everything else. QR Code, standardised as ISO/IEC 18004, resolves a symbol version, an error-correction level and a mask pattern during encoding, and it places three finder patterns at three corners so that a scanner can find the grid at any rotation. Micro QR Code reduces the same machinery to a single finder pattern and a set of smaller symbol sizes. rMQR, standardised as ISO/IEC 23941, stretches the grid into a rectangle so that a symbol fits the shape of the surface it is printed on.

A tool that treats a matrix symbol as an opaque grid of modules can render, print and read it, but it has no object that represents the symbol itself. Each encoder, each decoder and each inspection is written again for every symbology, and a symbol that a QR encoder produces cannot be handed to a consumer of another symbology in a form independent of QR's own vocabulary of versions, error-correction levels, masks and segment modes.

A second failure mode is structural. Most tools give one symbology the role of the hub, the form through which every other symbol must pass, so the capabilities of the whole system become bounded by the features of that one symbology at one point in its history. The alternative is to put the shared meaning in a model of its own — the module grid and the quiet zone around it — and to keep each symbology's vocabulary in the crate that owns the symbology.

## The model

eikomatrix is that model for 2-D matrix symbols. It is the Eikomatrix Matrix Symbol Model, the matrix-symbol super-model of the claricle package map, and it is published on crates.io at 0.1.1 from the [eikomatrix/eikomatrix](https://github.com/eikomatrix/eikomatrix) repository.

One model for the resolved symbol separates two questions that symbology-specific tools tend to tangle together: what the symbol *says* — the symbology's vocabulary of versions, masks, error-correction levels and segment modes — and what the symbol *is* — a grid of dark and light modules with a quiet zone. The first question belongs to the format model and is answered per symbology; the second belongs to the Matrix and is answered once. A consumer that only needs the grid never has to learn either symbology's vocabulary, and a new symbology can join the family without changing the consumer.

The central type is the `Matrix`. A Matrix carries the module grid — the width and height of the symbol, and the row-major buffer of dark and light modules — together with the quiet zone, which is the light border measured in modules that projections apply around the grid. The quiet zone is metadata rather than part of the grid: a projection reads the count and applies the border itself.

The projection traits are `ToMatrix` and `FromMatrix`. A format model implements `ToMatrix` to project its own model into a Matrix, and `FromMatrix` to build its own model from a Matrix. Both traits answer with the shared `LossReport`: the report is empty when a projection is faithful, and it carries one `LossEntry` per loss, each with a machine-readable code and a human-readable detail, when a projection cannot carry a detail across. The LossReport doubles as the projection error, so a projection that cannot run states its reason in the same terms as a projection that ran with a loss.

### What the Matrix holds, and what it does not

The Matrix is pure data. It carries the width and height of the symbol in modules, the row-major buffer of dark and light modules, and the quiet zone as a count of modules. Two matrices are equal when their extents, module grids and quiet zones agree — the property that lets two independent implementations be compared by projecting both onto the super-model, without either one knowing the other's serialization.

It serializes nothing and performs no I/O. A Matrix cannot be asked for a QR version or a Data Matrix size class, because the type does not have those concepts; it holds the resolved symbol, with the mask already applied and the error correction already in place, and the quiet zone as a resolved module count. A projection that needs a border reads the count and applies the border itself.

## The boundary

The boundary of eikomatrix is stated in the crate itself: it declares no symbology concepts and performs no I/O. A Matrix knows nothing of a QR version, an error-correction level, a mask pattern number or any other symbology's vocabulary; it holds the resolved symbol — the mask already applied and the error correction already in place — and the quiet zone as a resolved module count. The encoding, the decoding and the vocabulary of the symbology belong to the format model's crate.

This division has a practical consequence. A new symbology joins the package map without changing eikomatrix, because a new implementor needs only to implement the traits, and a consumer of the model can inspect a matrix symbol without depending on any symbology crate.

## The format model

The first format model is `eikomatrix-qr`, published on crates.io at 0.1.2 from the [eikomatrix/eikomatrix-qr](https://github.com/eikomatrix/eikomatrix-qr) repository. It is a clean-room implementation of ISO/IEC 18004:2024, which covers QR Code and Micro QR Code, and of ISO/IEC 23941:2022 for rMQR. The engine encodes and decodes QR Code versions 1 to 40, Micro QR Code M1 to M4 and rMQR; it carries the Numeric, Alphanumeric, Byte, Kanji and Hanzi segment modes, ECI, FNC1 and Structured Append, error correction and mask selection; and it exposes an explicit `QrMatrix` model together with a model-level decoder.

The decoder reverses the encoding pipeline. It reads the format and version information, unmasks, de-interleaves and Reed–Solomon-corrects the codewords, and parses the segment stream, including the ECI, Structured Append and FNC1 headers, for QR Code, Micro QR Code and rMQR matrices. The behaviour of the engine is cross-checked against established references: Segno for the feature-complete QR matrix, Nayuki's qrcodegen for the core encoding algorithm, and rmqrcode for the rMQR references.

eikomatrix-qr also carries the eikomatrix projection: `QrMatrix` implements `ToMatrix` and `FromMatrix`, so a QR symbol projects into the super-model and comes back. Its SVG and PNG output is not an ad-hoc drawing path. SVG is produced through the eikogram Drawing Model and PNG through the eikopixel Surface, so a symbol's drawing projection and its raster projection travel the same super-models as the rest of the package map.

## Working with the model

The Ruby package is the native binding to the `eikomatrix` Rust crate, and it shows the shape of the model directly:

```ruby
require "eikomatrix"

matrix = Eikomatrix::Matrix.new(3, 2, [true, false, false, false, false, true], 2)
matrix.width      # => 3
matrix.height     # => 2
matrix.quiet_zone # => 2
matrix.modules    # => [true, false, false, false, false, true] (row-major, true = dark)
matrix.rows       # => [[true, false, false], [false, false, true]]
matrix.to_ascii   # => "#..\n..#\n"
```

A matrix that cannot be built raises `Eikomatrix::LossError`, carrying the `Eikomatrix::LossReport`: the report is empty when a projection is faithful, and it carries one `LossEntry` per loss — a machine-readable code and a human-readable detail — when a projection cannot carry a detail across. The report doubles as the projection error, so a projection that cannot run states its reason in the same terms as a projection that ran with a loss.

## The runtimes

The engine reaches three language runtimes, and each binding lives in its own repository, the same way the parsanol family is split.

`eikomatrix-qr-ruby` is the Ruby binding, built with Magnus and published on RubyGems as [eikomatrix-qr](https://rubygems.org/gems/eikomatrix-qr) 0.1.7. It provides `Eikomatrix::Qr.make`, which encodes text as a QR Code, Micro QR Code or rMQR symbol and exposes the module grid, the version, the error level and the mask, and it projects the symbol to SVG and PNG.

`eikomatrix-qr-py` is the Python binding, built with PyO3 and maturin and published on PyPI as [eikomatrix-qr](https://pypi.org/project/eikomatrix-qr/) 0.1.0. It provides `eikomatrix_qr.make`, with the same options for the error-correction level, the version, the mask, ECI and FNC1, and the same SVG and PNG projections.

`eikomatrix-qr-ts` is the TypeScript binding, built with wasm-bindgen and published on npm as [@eikomatrix/qr](https://www.npmjs.com/package/@eikomatrix/qr) 0.1.0. It provides `make`, `makeMicro`, `makeRmqr` and `makeStructured`, and the resulting code objects expose the module grid and the SVG and PNG projections.

The `eikomatrix` command is the fifth package: the Ruby gem [eikomatrix](https://rubygems.org/gems/eikomatrix) 0.1.0, published from the [eikomatrix/eikomatrix-ruby](https://github.com/eikomatrix/eikomatrix-ruby) repository. `eikomatrix validate FILE...` decodes each file as a matrix symbol and reports whether it is valid. A matrix-symbol file is a module-grid text file — one line per row, `#` dark and `.` light, as `to_ascii` emits — or a PNG projection. The exit code is 0 when every file is a valid symbol, 1 when a file is not a valid symbol, and 2 for a usage error or an unreadable file. With `--json`, the command emits one object per file carrying the status and, for a valid symbol, its kind, version, error level, mask, extent, quiet zone, payload, ECI, FNC1 and Structured Append header. The same command is also available as a Rust binary in the eikomatrix-qr workspace.

## The syntaxes

The syntaxes of the program are the matrix-symbol formats that its model and format model speak. QR Code is covered by `eikomatrix-qr` at versions 1 to 40, with the standard's Numeric, Alphanumeric, Byte, Kanji and Hanzi segment modes and the standard's error-correction levels L, M, Q and H. Micro QR Code is covered at M1 to M4, where M1 carries no error-correction level and the larger sizes carry L, M or Q. rMQR is covered as the rectangular family of ISO/IEC 23941, with the version and error-correction rules the standard defines. Each of these symbols projects into the same Matrix, so a consumer of the super-model sees the module grid and the quiet zone and nothing else it has to know.

The complete matrix of syntaxes and roles, with the project that provides each cell, is published on the About page and is generated from the project register, so the matrix cannot drift from the facts that the register states.

## The register

The register on this site is the authoritative statement of what each project is.

| Project | Role | Published |
|---------|------|-----------|
| eikomatrix | Super-model: the Matrix, ToMatrix and FromMatrix, LossReport | crates.io 0.1.1 |
| eikomatrix-qr | Format model: QR Code, Micro QR Code and rMQR encoder and decoder | crates.io 0.1.2 |
| eikomatrix-qr-ruby | Binding: Ruby | RubyGems eikomatrix-qr 0.1.7 |
| eikomatrix-qr-py | Binding: Python | PyPI eikomatrix-qr 0.1.0 |
| eikomatrix-qr-ts | Binding: TypeScript | npm @eikomatrix/qr 0.1.0 |
| eikomatrix-ruby | Command: the eikomatrix validate command | RubyGems eikomatrix 0.1.0 |

The program is organized by model family: the eikomatrix organization on GitHub carries the matrix-symbol family — the super-model, the format model, the bindings, the command and this site — the eikogram organization carries the vector family, and the eikopixel organization carries the raster family. The claricle organization is the suite and hub: the claricle gem and its command-line tool compose the family libraries. The program is maintained by Ribose Inc.

## Status

The super-model crate is published on crates.io at 0.1.1, the QR format model at 0.1.2, the Ruby binding at 0.1.7, the Python and TypeScript bindings at 0.1.0, and the `eikomatrix` command at 0.1.0. The QR engine is a clean-room implementation of ISO/IEC 18004:2024 and ISO/IEC 23941:2022, cross-checked against Segno, Nayuki's qrcodegen and rmqrcode; its decoder reverses the encoding pipeline for QR Code, Micro QR Code and rMQR matrices.

The boundary of what exists is stated rather than implied: the Ruby `eikomatrix` command validates module-grid text files and reports PNG projections as invalid, while the Rust `eikomatrix` command validates PNG projections too; the remaining work is tracked in the issues of the respective repositories.

## Boundaries

The boundaries of the program are stated as sentences rather than silences. eikomatrix is the format-free Matrix and nothing more: it does not encode a symbol, does not read or write a file, and declares no symbology vocabulary. The format model is where the symbology lives, and a symbology is not required to pass through a hub format, because the hub is the model itself. The drawing projection of a symbol belongs to the eikogram Drawing Model and its raster projection belongs to the eikopixel Surface; eikomatrix neither draws nor rasterises. This post introduces the program and its purpose; it does not document the interfaces of the crates, which are documented in their respective repositories.

## Getting started

The quickstart section of the home page shows the packages in use, and the [projects page](/projects/) presents the full register with role, status and links for every package. A Rust program adds the super-model and the format model with `cargo add eikomatrix` and `cargo add eikomatrix-qr`; a Ruby program installs the binding with `gem install eikomatrix-qr`; a Python program installs it with `pip install eikomatrix-qr`; and a TypeScript program installs it with `npm install @eikomatrix/qr`. The guide describes [the Matrix](/guide/matrix/), the [projection traits](/guide/traits/) and [the symbologies](/guide/symbologies/).
