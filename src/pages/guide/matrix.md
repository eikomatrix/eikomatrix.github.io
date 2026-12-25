---
layout: ../../components/GuideLayout.astro
title: "The Matrix"
description: "The Matrix is the format-free matrix-symbol type of eikomatrix: the module grid — width, height and the row-major dark/light module buffer — together with the quiet zone."
---

The Matrix is the central type of eikomatrix. It is a format-free representation of a 2-D matrix symbol, and every format model that implements the projection traits projects its symbol into it or reads it from it.

## What the Matrix carries

A Matrix carries the module grid together with its quiet zone. The module grid is the width and the height of the symbol and the row-major buffer of dark and light modules, one boolean per module; the quiet zone is the light border, measured in modules, that a projection applies around the grid.

The quiet zone is metadata rather than part of the grid. The grid is the resolved symbol — the mask applied and the error correction in place — and the quiet zone is a resolved module count: a projection reads the count and applies the border itself.

## Boundaries

The crate declares no symbology concepts and performs no I/O. A Matrix knows nothing of a QR version, an error-correction level, a mask pattern number or a size class; the symbology vocabulary belongs to the format model, which implements the traits in its own crate. A projection that cannot carry every detail reports the loss through the shared LossReport described on the [projection traits page](/guide/traits/).

## A Matrix in Rust

`Matrix::new(width, height, modules, quiet_zone)` builds a Matrix from its module grid; an extent of zero, a module buffer whose length does not equal `width * height`, or an extent whose product overflows answers with a LossReport. `module(row, column)` returns the module for an in-bounds index and `None` otherwise, `is_dark` treats an out-of-bounds read as light, and `to_ascii` renders the grid as one line per row.

## Where the Matrix is implemented

`eikomatrix-qr` is the first format model that implements the traits against the Matrix: its `QrMatrix` implements `ToMatrix` and `FromMatrix`. The [projects page](/projects/) lists the packages with their repositories and registry pages.
