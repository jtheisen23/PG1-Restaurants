# Team photos

Drop headshots in this folder and they appear automatically on the site —
no code change needed.

## Naming

The filename must be the person's name, lowercased, with hyphens instead of
spaces. Punctuation is dropped.

    Mookie Golden   ->  mookie-golden.jpg
    Loredana Carter ->  loredana-carter.jpg
    Dom Lopes       ->  dom-lopes.jpg

Accepted extensions: `.jpg` `.jpeg` `.png` `.webp` `.avif`

Anyone without a matching file shows an initials monogram instead, so a
partial set still looks deliberate.

## Image specs

- Square, at least 600x600 (they render as circles, so keep the face centred)
- Under ~500KB each; Next.js resizes and re-encodes them at build time
