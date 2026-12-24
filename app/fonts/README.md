# Fonts

The site's fonts, kept in the repository so a build fetches nothing from a
font service. Before 2026-12-09 they came from Google Fonts through
`next/font/google` at build time, and a failed download failed the build.

| File | Used for | Made from |
| --- | --- | --- |
| `JetBrainsMono-wght.woff2` | every page (`app/layout.tsx`), weights 100 to 800 | `ofl/jetbrainsmono/JetBrainsMono[wght].ttf` |
| `JetBrainsMono-Regular.ttf` | the share image (`app/opengraph-image.tsx`), which needs TTF | the same file, set to weight 400 |
| `HankenGrotesk-latin-wght.woff2`, `HankenGrotesk-latin-ext-wght.woff2` | running text on every page (`app/layout.tsx`), weights 100 to 900 | the package `@fontsource-variable/hanken-grotesk` 5.3.1, its "latin" and "latin-ext" files, unchanged |
| `ResumeSans-Regular.woff2`, `ResumeSans-Bold.woff2` | the CV (`app/resume/page.tsx`) | `ofl/carlito/Carlito-Regular.ttf`, `Carlito-Bold.ttf` |

Source: the `google/fonts` repository at commit
`1179807583d55291a13604e30b6affd988d08bb4`. Each file is cut down with fontTools
4.69 to the characters Google Fonts serves as its "latin" and
"latin-ext" sets, the two the site uses (the "ć" in the owner's name is in
"latin-ext"):

```sh
pyftsubset <font>.ttf --layout-features='*' --flavor=woff2 \
  --unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD,U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF'
fonttools varLib.instancer JetBrainsMono[wght].ttf wght=400   # for the TTF, before cutting
```

Hanken Grotesk is the exception: its two files are the ones Fontsource
publishes, already cut to those two sets, and they are used as two font
families in a row, so a letter the first file lacks ("č", "ć", "š", "ž",
"đ") comes from the second.

## Licences

All three fonts are under the SIL Open Font License 1.1: `OFL-JetBrainsMono.txt`,
`OFL-HankenGrotesk.txt` and `OFL-Carlito.txt`, copied from the same commit. The MIT licence of this
repository does not cover them.

Carlito's licence reserves the font name "Carlito", and a cut-down font is
a modified version, which may not carry a reserved name. So the cut-down
files are renamed "Resume Sans" inside the font (its name table); nothing
else in them is changed. JetBrains Mono reserves no name.
