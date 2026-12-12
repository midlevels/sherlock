# The Evidence Index

A static, vanilla TypeScript catalogue of evidence from the 56 Sherlock Holmes short stories and the novels *The Hound of the Baskervilles* and *The Valley of Fear*. The entries contain spoilers.

[View it live](https://midlevels.github.io/sherlock/)

## Run locally

Use Node.js 22.12+, 24, or 26+, then run:

```sh
npm install
npm run dev
npm test
npm run build
```

The catalogue includes all 56 short stories and both *The Hound of the Baskervilles* and *The Valley of Fear*. Story text and plot details are sourced from Project Gutenberg's public-domain Holmes collections. Deploy the contents of `dist/` to a static host; assets use relative paths, so the app also works under a subdirectory. Search, story, classification, sort, and year filters are saved in the URL. Press `/` to focus search or Escape to reset filters.

## Editorial notes

“Spiritual” is an interpretive category for ritual, folklore, and supernatural appearances; it does not assert that a supernatural explanation is true. “Negative” evidence records an informative absence or non-event, such as a watchdog’s silence. Red-herring tags identify misleading leads, not necessarily deliberate hoaxes.

Dates use the first day of the publication month as a sorting convention, not a verified day of publication. *The Hound of the Baskervilles* is indexed by the final serial month, April 1902; the serialization began in August 1901 and the first book edition was published in March 1902. *The Valley of Fear* is indexed by its first serial month, September 1914; its first book edition was published in February 1915. *The Cardboard Box* is dated to its first magazine publication, January 1893, rather than its later collection. The peg Holmes whittles in *The Musgrave Ritual* is not described as brass. Entries distinguish textual details from interpretive associations.

Evidence cards link to each story's chapter anchor in Project Gutenberg's [Adventures](https://www.gutenberg.org/cache/epub/1661/pg1661-images.html), [Memoirs](https://www.gutenberg.org/cache/epub/834/pg834-images.html), [Return](https://www.gutenberg.org/cache/epub/108/pg108-images.html), [His Last Bow](https://www.gutenberg.org/cache/epub/2350/pg2350-images.html), [Case-Book](https://www.gutenberg.org/cache/epub/69700/pg69700-images.html), [The Hound of the Baskervilles](https://www.gutenberg.org/cache/epub/2852/pg2852-images.html), and [The Valley of Fear](https://www.gutenberg.org/cache/epub/3289/pg3289-images.html). Every evidence card has a **Context** button under its classification; it opens the revealing sentence with the sentence before and after. The dialog closes with its × button, Escape, or a click outside. The Cardboard Box link targets its chapter in *The Memoirs of Sherlock Holmes*, where it appears in the source text.

The card ornament uses the Sherlock Holmes profile icon by Delapouite, adapted from [Game-icons.net](https://game-icons.net/1x1/delapouite/sherlock-holmes.html) and licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
