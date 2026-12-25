---
layout: ../../components/GuideLayout.astro
title: "The eikomatrix guide"
description: "The guide explains the Eikomatrix Matrix Symbol Model: the Matrix module grid and quiet zone, the ToMatrix and FromMatrix projection traits, the shared LossReport, and the QR Code and rMQR format model."
---

The guide documents eikomatrix role by role. Each page covers one part of the matrix-symbol super-model, states what it provides, names the projects that provide it, and points at their repositories for interface documentation.

## The roles

The register assigns every project exactly one role. eikomatrix is the super-model: it holds the format-free Matrix and the projection traits. eikomatrix-qr is the format model: it implements the traits in its own crate and owns the QR Code, Micro QR Code and rMQR vocabulary. The bindings carry that engine to Ruby, Python and TypeScript, and the eikomatrix command validates matrix-symbol files. The hub and tool of the package map is claricle.

| Role | Provides | Projects |
|------|----------|----------|
| Super-model | The format-free Matrix and quiet zone, the ToMatrix and FromMatrix traits, the shared LossReport | eikomatrix |
| Format model | The QR Code, Micro QR Code and rMQR encoder and decoder | eikomatrix-qr |
| Bindings | The same engine wrapped for Ruby, Python and TypeScript | eikomatrix-qr-ruby, eikomatrix-qr-py, eikomatrix-qr-ts |
| Command | Validate matrix-symbol files | eikomatrix-ruby |

## Where to start

The getting-started page covers the published packages and how they are installed. Readers who want the model itself begin with the Matrix page; readers who implement a format model begin with the projection traits page. The complete register, with status and links for every project, is on the [projects page](/projects/).
