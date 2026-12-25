---
layout: ../../components/GuideLayout.astro
title: "Symbologies"
description: "The eikomatrix format model eikomatrix-qr carries QR Code (ISO/IEC 18004), Micro QR Code and rMQR (ISO/IEC 23941): what each encodes and how each projects into the Matrix."
---

The format model eikomatrix-qr speaks three matrix-symbol syntaxes, and each of them projects into the same eikomatrix Matrix. The super-model does not know one syntax from another; the symbology vocabulary lives in the format model.

## QR Code

QR Code is the 2-D matrix symbol of ISO/IEC 18004. The eikomatrix-qr encoder resolves a symbol version from 1 to 40, an error-correction level from L, M, Q and H, and a data mask from 0 to 7. It encodes the Numeric, Alphanumeric, Byte, Kanji and Hanzi segment modes and carries ECI, FNC1 and Structured Append headers. A QR Code is decoded by the model-level decoder, which reads the format and version information, unmasks, de-interleaves, corrects the codewords and parses the segment stream.

## Micro QR Code

Micro QR Code is the compact member of ISO/IEC 18004. It places a single finder pattern instead of three, and its versions run from M1 to M4. M1 carries no error-correction level; M2 and M3 carry L and M, and M4 carries L, M and Q.

## rMQR

rMQR is the rectangular matrix symbol of ISO/IEC 23941. Its symbol sizes are rectangular rather than square, so a symbol can be fitted to the height of the surface that carries it.

## In the bindings

The three runtime bindings expose the same syntaxes: `Eikomatrix::Qr.make` in Ruby, `eikomatrix_qr.make` in Python, and `make`, `makeMicro` and `makeRmqr` in TypeScript. Each returns a code object with the module grid and the SVG and PNG projections.
