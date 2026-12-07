const textByCollection: Record<string, string> = {
  'The Adventures of Sherlock Holmes': 'https://www.gutenberg.org/cache/epub/1661/pg1661-images.html',
  'The Memoirs of Sherlock Holmes': 'https://www.gutenberg.org/cache/epub/834/pg834-images.html',
  'The Return of Sherlock Holmes': 'https://www.gutenberg.org/cache/epub/108/pg108-images.html',
  'His Last Bow': 'https://www.gutenberg.org/cache/epub/2350/pg2350-images.html',
  'The Case-Book of Sherlock Holmes': 'https://www.gutenberg.org/cache/epub/69700/pg69700-images.html',
  'The Hound of the Baskervilles': 'https://www.gutenberg.org/cache/epub/2852/pg2852-images.html',
  'The Valley of Fear': 'https://www.gutenberg.org/cache/epub/3289/pg3289-images.html',
};

const textOverrides: Record<string, string> = {
  'lastbow-cardboard-box': 'The Memoirs of Sherlock Holmes',
};

const anchorsByStoryId: Record<string, string> = {
  'speckled-band': 'chap08',
  musgrave: 'chap06',
  hound: 'chap01',
  'valley-fear': 'chap01',
  'devils-foot': 'chap03',
  'adv-scandal-in-bohemia': 'chap01',
  'adv-red-headed-league': 'chap02',
  'adv-case-of-identity': 'chap03',
  'adv-boscombe-valley-mystery': 'chap04',
  'adv-five-orange-pips': 'chap05',
  'adv-man-with-twisted-lip': 'chap06',
  'adv-blue-carbuncle': 'chap07',
  'adv-engineers-thumb': 'chap09',
  'adv-noble-bachelor': 'chap10',
  'adv-beryl-coronet': 'chap11',
  'adv-copper-beeches': 'chap12',
  'memoirs-silver-blaze': 'chap01',
  'memoirs-yellow-face': 'chap03',
  'memoirs-stock-brokers-clerk': 'chap04',
  'memoirs-gloria-scott': 'chap05',
  'memoirs-reigate-squire': 'chap07',
  'memoirs-crooked-man': 'chap08',
  'memoirs-resident-patient': 'chap09',
  'memoirs-greek-interpreter': 'chap10',
  'memoirs-naval-treaty': 'chap11',
  'memoirs-final-problem': 'chap12',
  'return-empty-house': 'chap01',
  'return-norwood-builder': 'chap02',
  'return-dancing-men': 'chap03',
  'return-solitary-cyclist': 'chap04',
  'return-priory-school': 'chap05',
  'return-black-peter': 'chap06',
  'return-charles-augustus-milverton': 'chap07',
  'return-six-napoleons': 'chap08',
  'return-three-students': 'chap09',
  'return-golden-pince-nez': 'chap10',
  'return-missing-three-quarter': 'chap11',
  'return-abbey-grange': 'chap12',
  'return-second-stain': 'chap13',
  'lastbow-wisteria-lodge': 'chap01',
  'lastbow-bruce-partington-plans': 'chap02',
  'lastbow-red-circle': 'chap04',
  'lastbow-lady-frances-carfax': 'chap05',
  'lastbow-dying-detective': 'chap06',
  'lastbow-cardboard-box': 'chap02',
  'lastbow-his-last-bow': 'chap07',
  'casebook-illustrious-client': 'chap01',
  'casebook-blanched-soldier': 'chap02',
  'casebook-mazarin-stone': 'chap03',
  'casebook-three-gables': 'chap04',
  'casebook-sussex-vampire': 'chap05',
  'casebook-three-garridebs': 'chap06',
  'casebook-thor-bridge': 'chap07',
  'casebook-creeping-man': 'chap08',
  'casebook-lions-mane': 'chap09',
  'casebook-veiled-lodger': 'chap10',
  'casebook-shoscombe-old-place': 'chap11',
  'casebook-retired-colourman': 'chap12',
};

export function gutenbergLinkFor(storyId: string, collection: string): string {
  const sourceCollection = textOverrides[storyId] ?? collection;
  const text = textByCollection[sourceCollection];
  if (!text) throw new Error(`Missing Project Gutenberg text for "${sourceCollection}"`);
  const anchor = anchorsByStoryId[storyId];
  if (!anchor) throw new Error(`Missing Project Gutenberg chapter for story "${storyId}"`);
  return `${text}#${anchor}`;
}
