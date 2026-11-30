# Local fonts

The application loads its fonts through `next/font/local` (`app/layout.tsx`); production builds and
visitors never request Google Fonts.

## IRONVEIL fonts (loaded)

Since the IRONVEIL rebrand (2026-11-30) the site loads only these files, taken unchanged from the
fontsource 5.3.0 npm packages (`@fontsource/ibm-plex-sans-thai`, `@fontsource-variable/jetbrains-mono`):

| File | Family / subset / weight | SHA-256 | Bytes |
| --- | --- | --- | --- |
| `IBMPlexSansThai-latin-400.woff2` | IBM Plex Sans Thai, latin, 400 | `82ddd36544e4776857cce6ab26d0e509d10c1eeddf872c1b16f421489b0096a7` | 17,736 |
| `IBMPlexSansThai-latin-600.woff2` | IBM Plex Sans Thai, latin, 600 | `2a1bc932c82cf188c06d8f29797dd31bc0604229571e08f340d816aa9e4014b4` | 18,992 |
| `IBMPlexSansThai-latin-700.woff2` | IBM Plex Sans Thai, latin, 700 | `ed45a51e88e4dac8cd8e0279327b96d3c899bb4c8a4acccd07f296c470284bba` | 18,016 |
| `IBMPlexSansThai-thai-400.woff2` | IBM Plex Sans Thai, thai, 400 | `2d66381c26d32bf2a95bfe559d1a5ed5475fcdac3fa128e45a33301010d42056` | 11,804 |
| `IBMPlexSansThai-thai-600.woff2` | IBM Plex Sans Thai, thai, 600 | `ea935955dc3bccb684f8fb772dbd429250dd0d3dfee9483995a3ee3456471df8` | 11,804 |
| `IBMPlexSansThai-thai-700.woff2` | IBM Plex Sans Thai, thai, 700 | `0862e44c00761da16f929a078d2c6d5ed302b9eef84b143bc1c5a1c8a3a31878` | 11,944 |
| `JetBrainsMono-Latin-Variable.woff2` | JetBrains Mono, latin, variable 100–800 | `18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e` | 40,404 |

CSS variables: `--font-plex-latin`, `--font-plex-thai` and `--font-jetbrains-mono`. `app/globals.css`
builds `--sans` as Latin Plex, then Thai Plex (each glyph comes from the subset that has it), and
`--mono` from JetBrains Mono; `app/ironveil.css` maps the design's font names to those (`--iv-sans`,
`--iv-mono`), SVG `<text>` included.

Licences: both families are under the SIL Open Font License 1.1. Each family's full licence text with
its copyright notice ships next to the files, copied unchanged from the fontsource 5.3.0 package
`LICENSE`, and again in `public/fonts-licenses/` so the static export distributes it:

- IBM Plex Sans Thai: [OFL-IBMPlexSansThai.txt](OFL-IBMPlexSansThai.txt) (Copyright 2019 IBM Corp.).
- JetBrains Mono: [OFL-JetBrainsMono.txt](OFL-JetBrainsMono.txt) (Copyright 2020 The JetBrains Mono
  Project Authors).

`OFL.txt` belongs to the Noto fonts below.

## Noto Thai fonts (no longer loaded)

The Noto files below are kept in the repository but are not loaded since the rebrand. The section is
the original record of their source.

Both WOFF2 files are lossless format
conversions of the official variable Noto Thai v2.002 fonts. No glyphs, weights,
width axes or layout features were subset or removed.

The layout declares the original weights: Sans 400/500/600/700 and Serif
400/600/700, with `display: swap` and the original CSS variables. Automatic
fallback families remain Arial (Sans) and Times New Roman (Serif). Both fonts
retain weight 100–900, width 62.5–100, all 87 assigned Thai characters and all
95 printable Basic Latin characters. Arrow symbols use the existing system
fallbacks.

## Source and conversion

Pinned Google Fonts commit: `2750b521bd22ce141f12617194ab0e04cf5d12d5`.
The official metadata identifies source commit
`f8f3f024703f9d939d02f4e2fe16f1d5a39ca963` in
[notofonts/thai](https://github.com/notofonts/thai).

| Local WOFF2 file | Official TTF source | Source TTF SHA-256 | WOFF2 SHA-256 |
| --- | --- | --- | --- |
| `NotoSansThai-Variable.woff2` | [Google Fonts](https://raw.githubusercontent.com/google/fonts/2750b521bd22ce141f12617194ab0e04cf5d12d5/ofl/notosansthai/NotoSansThai%5Bwdth%2Cwght%5D.ttf) | `5a1c559bb539583c8a1fd99d1c5b9491e5e14478c9cd2bd0970d5c3096cc9ef8` | `1818fefa9e7b12ce86654fc3bab74a7abdf905324a251ce74647505eda5cf6a3` |
| `NotoSerifThai-Variable.woff2` | [Google Fonts](https://raw.githubusercontent.com/google/fonts/2750b521bd22ce141f12617194ab0e04cf5d12d5/ofl/notoserifthai/NotoSerifThai%5Bwdth%2Cwght%5D.ttf) | `34a7ad11647c845303aabdde639059806c56b84719e5d2ceb28eb038711bdf53` | `e70485db74da1fdeee3328388c884148fa7a1437eb827c0970ccf5c9503f388e` |

Conversion tools: FontTools **4.67.0**, Brotli **1.2.0**. For each pinned TTF:

```python
from fontTools.ttLib import TTFont
font = TTFont(source_path, recalcBBoxes=False, recalcTimestamp=False)
font.flavor = 'woff2'
font.save(output_path)
```

Round-trip verification against each source TTF retained identical character
maps, glyph order, variation axes and all 467 glyph outlines (coordinates,
contour endpoints and flags). `cmap`, `fvar`, `gvar`, `avar`, `HVAR`, `GPOS`,
`GSUB` and the remaining checked tables (17 total) were byte-identical when
read back.
The two WOFF2 files total **241,352 bytes**, compared with **510,840 bytes**
for the source TTFs.

Both families use the identical copyright notice and SIL Open Font License 1.1;
the complete license text is in [OFL.txt](OFL.txt), with upstream trailing
whitespace normalized and wording preserved. Keep it when
copying or redistributing the fonts. Internal font names, outlines and features
remain unchanged.

To update, choose a new official commit, download both TTFs and their OFL files,
verify licenses, repeat the lossless conversion and round-trip checks, update
these checksums, and run the static build without a Google Fonts response. The
showcase generator and migration copy this four-file package to each new site.
