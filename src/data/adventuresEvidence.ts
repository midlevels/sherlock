import type { EvidenceItem, Story } from '../types';

// Day 01 is a month-only publication-date sorting placeholder.
export const STORIES: Story[] = [
  {
    id: 'adv-scandal-in-bohemia',
    title: 'A Scandal in Bohemia',
    publicationDate: '1891-07-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'The King of Bohemia hires Holmes to recover a photograph held by Irene Adler, who outwits him and leaves London.',
  },
  {
    id: 'adv-red-headed-league',
    title: 'The Red-Headed League',
    publicationDate: '1891-08-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'A red-haired pawnbroker’s strange paid job masks a tunnel dug towards a nearby bank.',
  },
  {
    id: 'adv-case-of-identity',
    title: 'A Case of Identity',
    publicationDate: '1891-09-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'Holmes investigates the disappearance of Mary Sutherland’s supposed fiancé and uncovers her stepfather’s deception.',
  },
  {
    id: 'adv-boscombe-valley-mystery',
    title: 'The Boscombe Valley Mystery',
    publicationDate: '1891-10-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'Holmes follows tracks at a murder scene to clear James McCarthy and expose the victim’s blackmailer.',
  },
  {
    id: 'adv-five-orange-pips',
    title: 'The Five Orange Pips',
    publicationDate: '1891-11-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'A family receives death threats marked with orange pips, which Holmes connects to the Ku Klux Klan.',
  },
  {
    id: 'adv-man-with-twisted-lip',
    title: 'The Man with the Twisted Lip',
    publicationDate: '1891-12-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'A missing businessman is found hiding in plain sight as the beggar Hugh Boone.',
  },
  {
    id: 'adv-blue-carbuncle',
    title: 'The Blue Carbuncle',
    publicationDate: '1892-01-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'A lost hat and Christmas goose lead Holmes to a stolen gem and the man who framed a plumber for the theft.',
  },
  {
    id: 'adv-engineers-thumb',
    title: "The Adventure of the Engineer's Thumb",
    publicationDate: '1892-03-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'Hydraulic engineer Victor Hatherley escapes a counterfeiters’ press with his thumb severed.',
  },
  {
    id: 'adv-noble-bachelor',
    title: 'The Adventure of the Noble Bachelor',
    publicationDate: '1892-04-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'Lord St. Simon’s bride disappears after their wedding, but her first husband is alive and returns for her.',
  },
  {
    id: 'adv-beryl-coronet',
    title: 'The Adventure of the Beryl Coronet',
    publicationDate: '1892-05-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'Holmes traces missing gems from a damaged coronet and discovers why the banker’s son kept silent.',
  },
  {
    id: 'adv-copper-beeches',
    title: 'The Adventure of the Copper Beeches',
    publicationDate: '1892-06-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'A governess’s odd employment conditions conceal the confinement of her employer’s daughter.',
  },
];

export const EVIDENCE: EvidenceItem[] = [
  {
    id: 'adv-scandal-photograph',
    storyId: 'adv-scandal-in-bohemia',
    category: 'physical',
    title: 'Irene Adler’s photograph',
    description: 'The King says Irene possesses a photograph showing the two of them together.',
    holmesDeduction: 'The photograph gives Irene leverage, but its possession alone does not establish that she intends to use it.',
    isRedHerring: false,
    context: {
      before: 'Holmes rushed at the bell-pull, tore back a small sliding shutter, and, plunging in his hand, pulled out a photograph and a letter.',
      sentence: 'The photograph was of Irene Adler herself in evening dress, the letter was superscribed to “Sherlock Holmes, Esq. To be left till called for.”',
      after: 'My friend tore it open, and we all three read it together.',
    },

  },
  {
    id: 'adv-scandal-hidden-panel',
    storyId: 'adv-scandal-in-bohemia',
    category: 'physical',
    title: 'The sliding panel by the bell-pull',
    description: 'A concealed panel in Irene’s sitting room hides the photograph.',
    holmesDeduction: 'Holmes locates the hiding place after seeing where Irene looks during the staged alarm.',
    isRedHerring: false,
    context: {
      before: 'She responded beautifully.',
      sentence: 'The photograph is in a recess behind a sliding panel just above the right bell-pull.',
      after: 'She was there in an instant, and I caught a glimpse of it as she half drew it out.',
    },

  },
  {
    id: 'adv-scandal-smoke-alarm',
    storyId: 'adv-scandal-in-bohemia',
    category: 'circumstantial',
    title: 'Irene’s response to the smoke',
    description: 'When Holmes’s accomplice cries fire, Irene instinctively reaches toward the photograph’s hiding place.',
    holmesDeduction: 'Her reflex reveals what she most wants to protect.',
    isRedHerring: false,
    context: {
      before: 'The smoke and shouting were enough to shake nerves of steel.',
      sentence: 'She responded beautifully.',
      after: 'The photograph is in a recess behind a sliding panel just above the right bell-pull.',
    },

  },
  {
    id: 'adv-scandal-norton-marriage',
    storyId: 'adv-scandal-in-bohemia',
    category: 'circumstantial',
    title: 'The hurried marriage to Godfrey Norton',
    description: 'Irene and Norton find Holmes in the street and ask him to witness their immediate marriage.',
    holmesDeduction: 'The marriage gives context to Irene’s departure and her decision not to pursue the King.',
    isRedHerring: false,
    context: {
      before: 'I paid the man and hurried into the church.',
      sentence: 'There was not a soul there save the two whom I had followed and a surpliced clergyman, who seemed to be expostulating with them.',
      after: 'They were all three standing in a knot in front of the altar.',
    },

  },
  {
    id: 'adv-scandal-disguise',
    storyId: 'adv-scandal-in-bohemia',
    category: 'circumstantial',
    title: 'The young man who follows Holmes',
    description: 'A young man watches Holmes return from Irene’s house; Irene later identifies herself as that figure.',
    holmesDeduction: 'Irene’s disguise lets her recognize Holmes’s involvement without being recognized in turn.',
    isRedHerring: false,
    context: {
      before: 'I sent John, the coachman, to watch you, ran upstairs, got into my walking clothes, as I call them, and came down just as you departed.',
      sentence: '“Well, I followed you to your door, and so made sure that I was really an object of interest to the celebrated Mr. Sherlock Holmes.',
      after: 'Then I, rather imprudently, wished you good-night, and started for the Temple to see my husband.',
    },

  },
  {
    id: 'adv-scandal-kings-fear',
    storyId: 'adv-scandal-in-bohemia',
    category: 'circumstantial',
    title: 'The King’s fear of blackmail',
    description: 'The King assumes Irene will use the photograph to threaten his marriage plans.',
    holmesDeduction: 'Her letter says she has married Norton and will not use the photograph to harm him; the King’s fear overstates her intentions.',
    isRedHerring: true,
    context: {
      before: '“And why in hopes?”',
      sentence: '“Because it would spare your Majesty all fear of future annoyance.',
      after: 'If the lady loves her husband, she does not love your Majesty.',
    },

  },
  {
    id: 'adv-scandal-irene-letter',
    storyId: 'adv-scandal-in-bohemia',
    category: 'physical',
    title: 'Irene’s farewell letter',
    description: 'Holmes finds a letter in the photograph’s hiding place explaining Irene’s departure.',
    holmesDeduction: 'Her account confirms that she recognized Holmes and chose to leave before the King could recover the image.',
    isRedHerring: false,
    context: {
      before: 'Then I, rather imprudently, wished you good-night, and started for the Temple to see my husband.',
      sentence: '“We both thought the best resource was flight, when pursued by so formidable an antagonist; so you will find the nest empty when you call to-morrow.',
      after: 'As to the photograph, your client may rest in peace.',
    },

  },
  {
    id: 'adv-scandal-replacement-portrait',
    storyId: 'adv-scandal-in-bohemia',
    category: 'physical',
    title: 'The portrait left for Holmes',
    description: 'Irene leaves a portrait of herself in place of the photograph sought by the King.',
    holmesDeduction: 'The gift is a personal memento, not the compromising image the King wanted returned.',
    isRedHerring: false,
    context: {
      before: 'The King stared at him in amazement.',
      sentence: '“Irene’s photograph!” he cried.',
      after: '“Certainly, if you wish it.”',
    },

  },

  {
    id: 'adv-red-league-advertisement',
    storyId: 'adv-red-headed-league',
    category: 'physical',
    title: 'The newspaper advertisement',
    description: 'A newspaper offers a well-paid position to applicants with bright red hair.',
    holmesDeduction: 'The arbitrary qualification suggests the League job was designed to attract Wilson rather than fill a real vacancy.',
    isRedHerring: false,
    context: {
      before: 'This American had started from London when he was young, and he wanted to do the old town a good turn.',
      sentence: 'Then, again, I have heard it is no use your applying if your hair is light red, or dark red, or anything but real bright, blazing, fiery red.',
      after: 'Now, if you cared to apply, Mr. Wilson, you would just walk in; but perhaps it would hardly be worth your while to put yourself out of the way for the sake of a few hundred pounds.’',
    },

  },
  {
    id: 'adv-red-league-office-closure',
    storyId: 'adv-red-headed-league',
    category: 'circumstantial',
    title: 'The League office abruptly closes',
    description: 'Wilson arrives one morning to find the office shut and a notice saying the League has dissolved.',
    holmesDeduction: 'The job was temporary cover for activity at Wilson’s pawnshop.',
    isRedHerring: false,
    context: {
      before: 'It read in this fashion:',
      sentence: '“THE RED-HEADED LEAGUE IS DISSOLVED.',
      after: 'October 9, 1890.”',
    },

  },
  {
    id: 'adv-red-league-spaulding-knees',
    storyId: 'adv-red-headed-league',
    category: 'physical',
    title: 'Spaulding’s worn trouser knees',
    description: 'Holmes notices the knees of Wilson’s assistant’s trousers are worn and soiled.',
    holmesDeduction: 'The wear is consistent with someone repeatedly kneeling or crawling in the cellar.',
    isRedHerring: false,
    context: {
      before: '“What then?”',
      sentence: '“The knees of his trousers.”',
      after: '“And what did you see?”',
    },

  },
  {
    id: 'adv-red-league-cellar-work',
    storyId: 'adv-red-headed-league',
    category: 'physical',
    title: 'The cellar excavation',
    description: 'The floor beneath the pawnshop shows signs of recent digging.',
    holmesDeduction: 'The excavation is the start of a passage towards the bank next door.',
    isRedHerring: false,
    context: {
      before: 'Then I made inquiries as to this mysterious assistant and found that I had to deal with one of the coolest and most daring criminals in London.',
      sentence: 'He was doing something in the cellar—something which took many hours a day for months on end.',
      after: 'What could it be, once more?',
    },

  },
  {
    id: 'adv-red-league-bank-vault',
    storyId: 'adv-red-headed-league',
    category: 'physical',
    title: 'French gold in the bank vault',
    description: 'The nearby bank is storing a large shipment of French gold underground.',
    holmesDeduction: 'The shipment explains the tunnelers’ target and their timetable.',
    isRedHerring: false,
    context: {
      before: '“We have had several warnings that an attempt might be made upon it.”',
      sentence: '“Your French gold?”',
      after: '“Yes.',
    },

  },
  {
    id: 'adv-red-league-absence',
    storyId: 'adv-red-headed-league',
    category: 'circumstantial',
    title: 'Wilson kept away from his shop',
    description: 'The League required Wilson to attend its office for several hours each day.',
    holmesDeduction: 'Keeping him away gave the conspirators time to dig from his cellar.',
    isRedHerring: false,
    context: {
      before: '“Now, it is a fact, gentlemen, as you may see for yourselves, that my hair is of a very full and rich tint, so that it seemed to me that if there was to be any competition in the matter I stood as good a chance as any man that I had ever met.',
      sentence: 'Vincent Spaulding seemed to know so much about it that I thought he might prove useful, so I just ordered him to put up the shutters for the day and to come right away with me.',
      after: 'He was very willing to have a holiday, so we shut the business up and started off for the address that was given us in the advertisement.',
    },

  },
  {
    id: 'adv-red-league-identity',
    storyId: 'adv-red-headed-league',
    category: 'circumstantial',
    title: 'Vincent Spaulding is John Clay',
    description: 'The assistant’s real name is revealed to be the criminal John Clay.',
    holmesDeduction: 'Clay’s employment at the pawnshop provided access to the cellar and a cover for the tunnel.',
    isRedHerring: false,
    context: {
      before: 'For you, Mr. Merryweather, the stake will be some £ 30,000; and for you, Jones, it will be the man upon whom you wish to lay your hands.”',
      sentence: '“John Clay, the murderer, thief, smasher, and forger.',
      after: 'He’s a young man, Mr. Merryweather, but he is at the head of his profession, and I would rather have my bracelets on him than on any criminal in London.',
    },

  },
  {
    id: 'adv-red-league-tunnel',
    storyId: 'adv-red-headed-league',
    category: 'physical',
    title: 'The tunnel into the bank',
    description: 'Holmes and Watson wait in the bank cellar and see Clay emerge from the passage.',
    holmesDeduction: 'The route confirms that the League scheme was part of an attempted bank robbery.',
    isRedHerring: false,
    context: {
      before: 'What could it be, once more?',
      sentence: 'I could think of nothing save that he was running a tunnel to some other building.',
      after: '“So far I had got when we went to visit the scene of action.',
    },

  },

  {
    id: 'adv-identity-typed-letters',
    storyId: 'adv-case-of-identity',
    category: 'physical',
    title: 'Hosmer Angel’s typewritten letters',
    description: 'Mary’s letters from Hosmer are typed, with the same distinctive defects in the type.',
    holmesDeduction: 'The repeated defects point to one machine and make the supposed fiancé easier to connect to his disguise.',
    isRedHerring: false,
    context: {
      before: 'I had already noticed the peculiarities of the typewriter, and I wrote to the man himself at his business address asking him if he would come here.',
      sentence: 'As I expected, his reply was typewritten and revealed the same trivial but characteristic defects.',
      after: 'The same post brought me a letter from Westhouse & Marbank, of Fenchurch Street, to say that the description tallied in every respect with that of their employé, James Windibank.',
    },

  },
  {
    id: 'adv-identity-poste-restante',
    storyId: 'adv-case-of-identity',
    category: 'circumstantial',
    title: 'Letters addressed to poste restante',
    description: 'Hosmer asks Mary to send replies to the post office rather than to a home address.',
    holmesDeduction: 'The arrangement prevents her from learning where he lives.',
    isRedHerring: false,
    context: {
      before: '“No—except that it was Leadenhall Street.”',
      sentence: '“Where did you address your letters, then?”',
      after: '“To the Leadenhall Street Post Office, to be left till called for.',
    },

  },
  {
    id: 'adv-identity-whispered-voice',
    storyId: 'adv-case-of-identity',
    category: 'circumstantial',
    title: 'Hosmer speaks in a whisper',
    description: 'Mary says her fiancé spoke softly and seemed reluctant to be seen clearly.',
    holmesDeduction: 'The manner of speaking helps conceal the identity of the person impersonating him.',
    isRedHerring: false,
    context: {
      before: 'He conceives an idea more creditable to his head than to his heart.',
      sentence: 'With the connivance and assistance of his wife he disguised himself, covered those keen eyes with tinted glasses, masked the face with a moustache and a pair of bushy whiskers, sunk that clear voice into an insinuating whisper, and doubly secure on account of the girl’s short sight, he appears as Mr. Hosmer Angel, and keeps off other lovers by making love himself.”',
      after: '“It was only a joke at first,” groaned our visitor.',
    },

  },
  {
    id: 'adv-identity-stepfather-travel',
    storyId: 'adv-case-of-identity',
    category: 'circumstantial',
    title: 'Windibank’s business trips',
    description: 'Mary meets Hosmer while her stepfather James Windibank is away in France.',
    holmesDeduction: 'The absences give Windibank the opportunity to appear under another identity.',
    isRedHerring: false,
    context: {
      before: 'He was always well dressed, very neat and plain, but his eyes were weak, just as mine are, and he wore tinted glasses against the glare.”',
      sentence: '“Well, and what happened when Mr. Windibank, your stepfather, returned to France?”',
      after: '“Mr. Hosmer Angel came to the house again and proposed that we should marry before father came back.',
    },

  },
  {
    id: 'adv-identity-wedding-carriage',
    storyId: 'adv-case-of-identity',
    category: 'circumstantial',
    title: 'The empty carriage at the church',
    description: 'At the church, Hosmer enters a carriage but is gone when it reaches the destination.',
    holmesDeduction: 'The disappearance is staged; there was no independent fiancé to vanish.',
    isRedHerring: false,
    context: {
      before: 'James Windibank wished Miss Sutherland to be so bound to Hosmer Angel, and so uncertain as to his fate, that for ten years to come, at any rate, she would not listen to another man.',
      sentence: 'As far as the church door he brought her, and then, as he could go no farther, he conveniently vanished away by the old trick of stepping in at one door of a four-wheeler and out at the other.',
      after: 'I think that was the chain of events, Mr. Windibank!”',
    },

  },
  {
    id: 'adv-identity-household-income',
    storyId: 'adv-case-of-identity',
    category: 'circumstantial',
    title: 'Mary’s income stays in the household',
    description: 'Mary gives her yearly income to her mother and stepfather, and Windibank opposes her marriage.',
    holmesDeduction: 'A marriage would take her income away from Windibank’s control.',
    isRedHerring: false,
    context: {
      before: 'I had expected to see Sherlock Holmes impatient under this rambling and inconsequential narrative, but, on the contrary, he had listened with the greatest concentration of attention.',
      sentence: '“Your own little income,” he asked, “does it come out of the business?”',
      after: '“Oh, no, sir.',
    },

  },
  {
    id: 'adv-identity-typewriter-comparison',
    storyId: 'adv-case-of-identity',
    category: 'physical',
    title: 'The typewriter at Windibank’s office',
    description: 'Holmes compares the letters with a typewriter sample bearing Windibank’s business details.',
    holmesDeduction: 'The same machine connects the messages to Windibank’s side of the deception.',
    isRedHerring: false,
    context: {
      before: '“I am delighted to hear it,” he said.',
      sentence: '“It is a curious thing,” remarked Holmes, “that a typewriter has really quite as much individuality as a man’s handwriting.',
      after: 'Unless they are quite new, no two of them write exactly alike.',
    },

  },
  {
    id: 'adv-identity-windibank-confession',
    storyId: 'adv-case-of-identity',
    category: 'circumstantial',
    title: 'Windibank’s reaction to Holmes',
    description: 'After Holmes summons him, Windibank laughs at the accusation and leaves.',
    holmesDeduction: 'Holmes recognizes the man’s evasive response as confirmation, though Windibank is not prosecuted.',
    isRedHerring: false,
    context: {
      before: 'If the young lady has a brother or a friend, he ought to lay a whip across your shoulders.',
      sentence: 'By Jove!” he continued, flushing up at the sight of the bitter sneer upon the man’s face, “it is not part of my duties to my client, but here’s a hunting crop handy, and I think I shall just treat myself to—” He took two swift steps to the whip, but before he could grasp it there was a wild clatter of steps upon the stairs, the heavy hall door banged, and from the window we could see Mr. James Windibank running at the top of his speed down the road.',
      after: '“There’s a cold-blooded scoundrel!” said Holmes, laughing, as he threw himself down into his chair once more.',
    },

  },

  {
    id: 'adv-boscombe-body',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'physical',
    title: 'The blunt-force head wound',
    description: 'Charles McCarthy is found with fatal blows to the head; his son’s gun lies nearby.',
    holmesDeduction: 'The gun’s proximity helps explain the initial suspicion of James but does not establish that he used it.',
    isRedHerring: false,
    context: {
      before: 'On following him they found the dead body stretched out upon the grass beside the pool.',
      sentence: 'The head had been beaten in by repeated blows of some heavy and blunt weapon.',
      after: 'The injuries were such as might very well have been inflicted by the butt-end of his son’s gun, which was found lying on the grass within a few paces of the body.',
    },

  },
  {
    id: 'adv-boscombe-cue',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'circumstantial',
    title: 'The “Cooee” signal',
    description: 'James says he heard his father call “Cooee,” their usual signal, before finding him at the pool.',
    holmesDeduction: 'The call indicates that McCarthy expected to meet someone there.',
    isRedHerring: false,
    context: {
      before: 'I had no idea that he was in front of me.',
      sentence: 'When about a hundred yards from the pool I heard a cry of “Cooee!” which was a usual signal between my father and myself.',
      after: 'I then hurried forward, and found him standing by the pool.',
    },

  },
  {
    id: 'adv-boscombe-james-silence',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'circumstantial',
    title: 'James refuses to explain the meeting',
    description: 'James withholds details of his encounter with his father, although he denies killing him.',
    holmesDeduction: 'His silence protects his private relationship with Alice Turner rather than proving guilt.',
    isRedHerring: true,
    context: {
      before: '“I see,” said I as I glanced down the column, “that the coroner in his concluding remarks was rather severe upon young McCarthy.',
      sentence: 'He calls attention, and with reason, to the discrepancy about his father having signalled to him before seeing him, also to his refusal to give details of his conversation with his father, and his singular account of his father’s dying words.',
      after: 'They are all, as he remarks, very much against the son.”',
    },

  },
  {
    id: 'adv-boscombe-alice-account',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'circumstantial',
    title: 'Alice Turner’s account of the engagement',
    description: 'Alice confirms that she and James wished to marry, while her father opposed the match.',
    holmesDeduction: 'The dispute supplies an apparent motive for James but does not explain the tracks Holmes finds.',
    isRedHerring: false,
    context: {
      before: 'Whatever he wanted he must have, and whatever it was I gave him without question, land, money, houses, until at last he asked a thing which I could not give.',
      sentence: 'He asked for Alice.',
      after: '“His son, you see, had grown up, and so had my girl, and as I was known to be in weak health, it seemed a fine stroke to him that his lad should step into the whole property.',
    },

  },
  {
    id: 'adv-boscombe-left-footprint',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'physical',
    title: 'The inward-twisting left-foot track',
    description: 'Holmes finds a distinct left-foot track with an inward twist leading through the reeds.',
    holmesDeduction: 'The print belongs to another person at the pool and guides Holmes to John Turner.',
    isRedHerring: false,
    context: {
      before: 'I have no time!',
      sentence: 'That left foot of yours with its inward twist is all over the place.',
      after: 'A mole could trace it, and there it vanishes among the reeds.',
    },

  },
  {
    id: 'adv-boscombe-trampled-ground',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'physical',
    title: 'The disturbed ground by the pool',
    description: 'Several people have crossed and trampled the ground around the body before Holmes examines it.',
    holmesDeduction: 'The crowd has obscured much of the trail, making the surviving distinctive track especially valuable.',
    isRedHerring: false,
    context: {
      before: 'From that appointment he never came back alive.',
      sentence: '“From Hatherley Farmhouse to the Boscombe Pool is a quarter of a mile, and two people saw him as he passed over this ground.',
      after: 'One was an old woman, whose name is not mentioned, and the other was William Crowder, a game-keeper in the employ of Mr. Turner.',
    },

  },
  {
    id: 'adv-boscombe-turner-confession',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'circumstantial',
    title: 'John Turner admits killing McCarthy',
    description: 'Turner privately tells Holmes that he struck McCarthy during their confrontation.',
    holmesDeduction: 'His confession clears James and identifies the actual killer.',
    isRedHerring: false,
    context: {
      before: 'But that my girl should be entangled in the same meshes which held me was more than I could suffer.',
      sentence: 'I struck him down with no more compunction than if he had been some foul and venomous beast.',
      after: 'His cry brought back his son; but I had gained the cover of the wood, though I was forced to go back to fetch the cloak which I had dropped in my flight.',
    },

  },
  {
    id: 'adv-boscombe-blackmail',
    storyId: 'adv-boscombe-valley-mystery',
    category: 'circumstantial',
    title: 'McCarthy’s knowledge of Turner’s past',
    description: 'Turner explains that McCarthy knew his Australian criminal past and had been exploiting that knowledge.',
    holmesDeduction: 'The blackmail supplies Turner’s motive for the killing.',
    isRedHerring: false,
    context: {
      before: 'God keep you out of the clutches of such a man as he.',
      sentence: 'His grip has been upon me these twenty years, and he has blasted my life.',
      after: 'I’ll tell you first how I came to be in his power.',
    },

  },

  {
    id: 'adv-pips-orange-seeds',
    storyId: 'adv-five-orange-pips',
    category: 'physical',
    title: 'Five orange pips in the envelope',
    description: 'Each Openshaw recipient receives an envelope containing five orange pips.',
    holmesDeduction: 'The repeated token links the threats to the same persecutors.',
    isRedHerring: false,
    context: {
      before: 'I had begun to take comfort too soon, however; yesterday morning the blow fell in the very shape in which it had come upon my father.”',
      sentence: 'The young man took from his waistcoat a crumpled envelope, and turning to the table he shook out upon it five little dried orange pips.',
      after: '“This is the envelope,” he continued.',
    },

  },
  {
    id: 'adv-pips-kkk-mark',
    storyId: 'adv-five-orange-pips',
    category: 'physical',
    title: 'The initials K.K.K.',
    description: 'The letters “K.K.K.” appear with the pips on the threatening messages.',
    holmesDeduction: 'Holmes identifies the initials with the Ku Klux Klan and its campaign of intimidation.',
    isRedHerring: false,
    context: {
      before: 'Their papers they mean to have, be the holder of them who it may.',
      sentence: 'In this way you see K. K. K. ceases to be the initials of an individual and becomes the badge of a society.”',
      after: '“But of what society?”',
    },

  },
  {
    id: 'adv-pips-burned-papers',
    storyId: 'adv-five-orange-pips',
    category: 'physical',
    title: 'The burned papers',
    description: 'John finds that his uncle destroyed papers shortly before the uncle’s death.',
    holmesDeduction: 'The destruction points to records connected with the Klan and the Openshaws’ American past.',
    isRedHerring: false,
    context: {
      before: 'He rummaged in his coat pocket, and, drawing out a piece of discoloured, blue-tinted paper, he laid it out upon the table.',
      sentence: '“I have some remembrance,” said he, “that on the day when my uncle burned the papers I observed that the small, unburned margins which lay amid the ashes were of this particular colour.',
      after: 'I found this single sheet upon the floor of his room, and I am inclined to think that it may be one of the papers which has, perhaps, fluttered out from among the others, and in that way has escaped destruction.',
    },

  },
  {
    id: 'adv-pips-repeated-deaths',
    storyId: 'adv-five-orange-pips',
    category: 'circumstantial',
    title: 'Threats followed by deaths',
    description: 'Colonel Openshaw and his brother Joseph both die after receiving the pips.',
    holmesDeduction: 'The sequence shows that the messages are warnings from real attackers, not empty superstition.',
    isRedHerring: false,
    context: {
      before: '“But they listened to my story with a smile.',
      sentence: 'I am convinced that the inspector has formed the opinion that the letters are all practical jokes, and that the deaths of my relations were really accidents, as the jury stated, and were not to be connected with the warnings.”',
      after: 'Holmes shook his clenched hands in the air.',
    },

  },
  {
    id: 'adv-pips-uncle-sins',
    storyId: 'adv-five-orange-pips',
    category: 'spiritual',
    title: 'Joseph’s fear that his sins caught up with him',
    description: 'On receiving the K.K.K. message, Joseph cries, “My God, my God, my sins have overtaken me!”',
    holmesDeduction: 'Joseph interprets the threat through guilt and religious language; the danger comes from human pursuers, not supernatural judgment.',
    isRedHerring: false,
    context: {
      before: 'I began to laugh at this, but the laugh was struck from my lips at the sight of his face.',
      sentence: 'His lip had fallen, his eyes were protruding, his skin the colour of putty, and he glared at the envelope which he still held in his trembling hand, ‘K. K. K.!’ he shrieked, and then, ‘My God, my God, my sins have overtaken me!’',
      after: '“‘What is it, uncle?’',
    },

  },
  {
    id: 'adv-pips-emigrant-records',
    storyId: 'adv-five-orange-pips',
    category: 'circumstantial',
    title: 'The family’s American history',
    description: 'The Colonel had lived in the southern United States and kept papers relating to that period.',
    holmesDeduction: 'The family history gives the Klan a reason to target the Openshaws after the Colonel returns to England.',
    isRedHerring: false,
    context: {
      before: 'Some of them were of the war time and showed that he had done his duty well and had borne the repute of a brave soldier.',
      sentence: 'Others were of a date during the reconstruction of the Southern states, and were mostly concerned with politics, for he had evidently taken a strong part in opposing the carpet-bag politicians who had been sent down from the North.',
      after: '“Well, it was the beginning of ’84 when my father came to live at Horsham, and all went as well as possible with us until the January of ’85.',
    },

  },
  {
    id: 'adv-pips-holmes-warning',
    storyId: 'adv-five-orange-pips',
    category: 'circumstantial',
    title: 'Pips addressed to the Lone Star’s captain',
    description: 'Holmes seals five pips in an envelope addressed to Captain James Calhoun of the Lone Star.',
    holmesDeduction: 'Holmes sends the pips as a warning, but the Lone Star is lost before they reach the captain; the story does not establish Calhoun as the gang’s leader.',
    isRedHerring: false,
    context: {
      before: 'On the inside of the flap he wrote “S. H. for J. O.”',
      sentence: 'Then he sealed it and addressed it to “Captain James Calhoun, Barque Lone Star, Savannah, Georgia.”',
      after: '“That will await him when he enters port,” said he, chuckling.',
    },

  },
  {
    id: 'adv-pips-lone-star',
    storyId: 'adv-five-orange-pips',
    category: 'circumstantial',
    title: 'The Lone Star’s uncertain fate',
    description: 'Holmes hears that a shattered stern-post marked “L.S.” was seen in the Atlantic, but no direct news of the ship arrives.',
    holmesDeduction: 'The fragment suggests the vessel was wrecked and leaves the fate of Calhoun and his crew unresolved.',
    isRedHerring: false,
    context: {
      before: 'Very long and very severe were the equinoctial gales that year.',
      sentence: 'We waited long for news of the Lone Star of Savannah, but none ever reached us.',
      after: 'We did at last hear that somewhere far out in the Atlantic a shattered stern-post of a boat was seen swinging in the trough of a wave, with the letters “L. S.” carved upon it, and that is all which we shall ever know of the fate of the Lone Star.',
    },

  },

  {
    id: 'adv-twisted-lip-wife-window',
    storyId: 'adv-man-with-twisted-lip',
    category: 'circumstantial',
    title: 'Mrs. St. Clair sees a face at the window',
    description: 'Mrs. St. Clair recognizes her husband at an upstairs window of the opium den, then sees Hugh Boone there.',
    holmesDeduction: 'The conflicting appearances suggest that Boone and Neville St. Clair are the same person.',
    isRedHerring: false,
    context: {
      before: 'While she was walking in this way down Swandam Lane, she suddenly heard an ejaculation or cry, and was struck cold to see her husband looking down at her and, as it seemed to her, beckoning to her from a second-floor window.',
      sentence: 'The window was open, and she distinctly saw his face, which she describes as being terribly agitated.',
      after: 'He waved his hands frantically to her, and then vanished from the window so suddenly that it seemed to her that he had been plucked back by some irresistible force from behind.',
    },

  },
  {
    id: 'adv-twisted-lip-blood',
    storyId: 'adv-man-with-twisted-lip',
    category: 'physical',
    title: 'Blood on the window ledge',
    description: 'Blood is found at the window from which Mrs. St. Clair thought her husband had disappeared.',
    holmesDeduction: 'The blood makes a violent crime seem likely, but it does not prove that St. Clair was killed.',
    isRedHerring: true,
    context: {
      before: '“Pray continue your narrative.”',
      sentence: '“Mrs. St. Clair had fainted at the sight of the blood upon the window, and she was escorted home in a cab by the police, as her presence could be of no help to them in their investigations.',
      after: 'Inspector Barton, who had charge of the case, made a very careful examination of the premises, but without finding anything which threw any light upon the matter.',
    },

  },
  {
    id: 'adv-twisted-lip-boone-clothes',
    storyId: 'adv-man-with-twisted-lip',
    category: 'physical',
    title: 'Boone’s beggar’s clothing',
    description: 'The arrested Hugh Boone is dressed as the familiar street beggar with the twisted lip.',
    holmesDeduction: 'The conspicuous costume is a disguise that conceals St. Clair’s ordinary appearance.',
    isRedHerring: false,
    context: {
      before: 'His name is Hugh Boone, and his hideous face is one which is familiar to every man who goes much to the City.',
      sentence: 'He is a professional beggar, though in order to avoid the police regulations he pretends to a small trade in wax vestas.',
      after: 'Some little distance down Threadneedle Street, upon the left-hand side, there is, as you may have remarked, a small angle in the wall.',
    },

  },
  {
    id: 'adv-twisted-lip-river-coat',
    storyId: 'adv-man-with-twisted-lip',
    category: 'physical',
    title: 'St. Clair’s coat in the river',
    description: 'A coat belonging to St. Clair is recovered from the river with its pockets stuffed with pennies.',
    holmesDeduction: 'The weight explains how the coat could sink and supports a staged disappearance rather than a body in the water.',
    isRedHerring: false,
    context: {
      before: '“And it did, though they hardly found upon the mud-bank what they had feared to find.',
      sentence: 'It was Neville St. Clair’s coat, and not Neville St. Clair, which lay uncovered as the tide receded.',
      after: 'And what do you think they found in the pockets?”',
    },

  },
  {
    id: 'adv-twisted-lip-makeup',
    storyId: 'adv-man-with-twisted-lip',
    category: 'physical',
    title: 'The basin used to remove Boone’s disguise',
    description: 'Holmes washes the dirt and coloring from Boone’s face in the police cell.',
    holmesDeduction: 'The clean face reveals the missing Neville St. Clair.',
    isRedHerring: false,
    context: {
      before: '“I do not know that there is anything else for me to explain.',
      sentence: 'I was determined to preserve my disguise as long as possible, and hence my preference for a dirty face.',
      after: 'Knowing that my wife would be terribly anxious, I slipped off my ring and confided it to the Lascar at a moment when no constable was watching me, together with a hurried scrawl, telling her that she had no cause to fear.”',
    },

  },
  {
    id: 'adv-twisted-lip-begging-income',
    storyId: 'adv-man-with-twisted-lip',
    category: 'circumstantial',
    title: 'Boone’s profitable begging',
    description: 'Boone’s regular begging earns him substantial money, despite his respectable home life.',
    holmesDeduction: 'The income gives St. Clair a reason to maintain a secret identity as a beggar.',
    isRedHerring: false,
    context: {
      before: 'I begged a fortnight’s grace from the creditor, asked for a holiday from my employers, and spent the time in begging in the City under my disguise.',
      sentence: 'In ten days I had the money and had paid the debt.',
      after: '“Well, you can imagine how hard it was to settle down to arduous work at £ 2 a week when I knew that I could earn as much in a day by smearing my face with a little paint, laying my cap on the ground, and sitting still.',
    },

  },
  {
    id: 'adv-twisted-lip-isa-opium',
    storyId: 'adv-man-with-twisted-lip',
    category: 'circumstantial',
    title: 'Isa Whitney in the opium den',
    description: 'Watson finds his friend Isa Whitney incapacitated in the den and helps him leave.',
    holmesDeduction: 'Whitney’s condition brings Watson into the same building where St. Clair disappears.',
    isRedHerring: false,
    context: {
      before: 'I have not come to stay,” said I.',
      sentence: '“There is a friend of mine here, Mr. Isa Whitney, and I wish to speak with him.”',
      after: 'There was a movement and an exclamation from my right, and peering through the gloom, I saw Whitney, pale, haggard, and unkempt, staring out at me.',
    },

  },
  {
    id: 'adv-twisted-lip-child-recognition',
    storyId: 'adv-man-with-twisted-lip',
    category: 'circumstantial',
    title: 'St. Clair’s fear for his children',
    description: 'St. Clair says he feared his children would be ashamed of their father.',
    holmesDeduction: 'His concern for his children helps explain why he kept his second identity secret.',
    isRedHerring: false,
    context: {
      before: '“You would have done better to have trusted your wife.”',
      sentence: '“It was not the wife; it was the children,” groaned the prisoner.',
      after: '“God help me, I would not have them ashamed of their father.',
    },

  },

  {
    id: 'adv-carbuncle-hat-initials',
    storyId: 'adv-blue-carbuncle',
    category: 'physical',
    title: 'The hat marked H.B.',
    description: 'Peterson brings Holmes a battered hat bearing the initials H.B.',
    holmesDeduction: 'The initials help Holmes trace the hat to Henry Baker, who lost it during the street incident.',
    isRedHerring: false,
    context: {
      before: '“My dear fellow, there lies the problem.',
      sentence: 'It is true that ‘For Mrs. Henry Baker’ was printed upon a small card which was tied to the bird’s left leg, and it is also true that the initials ‘H. B.’ are legible upon the lining of this hat, but as there are some thousands of Bakers, and some hundreds of Henry Bakers in this city of ours, it is not easy to restore lost property to any one of them.”',
      after: '“What, then, did Peterson do?”',
    },

  },
  {
    id: 'adv-carbuncle-horner-no-stone',
    storyId: 'adv-blue-carbuncle',
    category: 'negative',
    title: 'The carbuncle is not on Horner',
    description: 'After Horner is arrested, the missing stone is found neither on him nor in his rooms.',
    holmesDeduction: 'The absence of the carbuncle leaves the accusation unproved; Holmes follows the goose’s trail and identifies Ryder as the thief.',
    isRedHerring: false,
    context: {
      before: 'On returning, he found that Horner had disappeared, that the bureau had been forced open, and that the small morocco casket in which, as it afterwards transpired, the Countess was accustomed to keep her jewel, was lying empty upon the dressing-table.',
      sentence: 'Ryder instantly gave the alarm, and Horner was arrested the same evening; but the stone could not be found either upon his person or in his rooms.',
      after: 'Catherine Cusack, maid to the Countess, deposed to having heard Ryder’s cry of dismay on discovering the robbery, and to having rushed into the room, where she found matters as described by the last witness.',
    },

  },
  {
    id: 'adv-carbuncle-goose',
    storyId: 'adv-blue-carbuncle',
    category: 'physical',
    title: 'The Christmas goose',
    description: 'A goose is recovered with the hat and later eaten before its crop is examined.',
    holmesDeduction: 'The bird’s crop contains the missing blue carbuncle.',
    isRedHerring: false,
    context: {
      before: '“What, then, did Peterson do?”',
      sentence: '“He brought round both hat and goose to me on Christmas morning, knowing that even the smallest problems are of interest to me.',
      after: 'The goose we retained until this morning, when there were signs that, in spite of the slight frost, it would be well that it should be eaten without unnecessary delay.',
    },

  },
  {
    id: 'adv-carbuncle-alpha-inn',
    storyId: 'adv-blue-carbuncle',
    category: 'circumstantial',
    title: 'The Alpha Inn goose club',
    description: 'Henry Baker says the goose came from the Christmas goose club at the Alpha Inn.',
    holmesDeduction: 'The club provides a traceable route from the lost bird back to its supplier.',
    isRedHerring: false,
    context: {
      before: '“There are a few of us who frequent the Alpha Inn, near the Museum—we are to be found in the Museum itself during the day, you understand.',
      sentence: 'This year our good host, Windigate by name, instituted a goose club, by which, on consideration of some few pence every week, we were each to receive a bird at Christmas.',
      after: 'My pence were duly paid, and the rest is familiar to you.',
    },

  },
  {
    id: 'adv-carbuncle-ryder-accusation',
    storyId: 'adv-blue-carbuncle',
    category: 'circumstantial',
    title: 'Horner accused of the hotel theft',
    description: 'Plumber John Horner is arrested after the carbuncle vanishes from the Countess of Morcar’s room.',
    holmesDeduction: 'The accusation is false; Ryder and Cusack used Horner as a convenient suspect.',
    isRedHerring: true,
    context: {
      before: '“Precisely so, on December 22nd, just five days ago.',
      sentence: 'John Horner, a plumber, was accused of having abstracted it from the lady’s jewel-case.',
      after: 'The evidence against him was so strong that the case has been referred to the Assizes.',
    },

  },
  {
    id: 'adv-carbuncle-breckinridge',
    storyId: 'adv-blue-carbuncle',
    category: 'circumstantial',
    title: 'Breckinridge’s supplier',
    description: 'The Alpha Inn keeper traces his geese to Mrs. Oakshott, who supplied Ryder with one.',
    holmesDeduction: 'The chain of suppliers leads Holmes from Baker’s bird to the person who hid the gem.',
    isRedHerring: false,
    context: {
      before: 'Holmes turned to the page indicated.',
      sentence: '“Here you are, ‘Mrs. Oakshott, 117, Brixton Road, egg and poultry supplier.’”',
      after: '“Now, then, what’s the last entry?”',
    },

  },
  {
    id: 'adv-carbuncle-ryder-confession',
    storyId: 'adv-blue-carbuncle',
    category: 'circumstantial',
    title: 'Ryder admits stealing the gem',
    description: 'Ryder tells Holmes that he took the carbuncle and tried to conceal it in a goose.',
    holmesDeduction: 'Ryder hid the stone in one goose; after it escaped into the flock, it entered the market supply chain and ultimately reached Baker.',
    isRedHerring: false,
    context: {
      before: 'There was a little shed in the yard, and behind this I drove one of the birds—a fine big one, white, with a barred tail.',
      sentence: 'I caught it, and prying its bill open, I thrust the stone down its throat as far as my finger could reach.',
      after: 'The bird gave a gulp, and I felt the stone pass along its gullet and down into its crop.',
    },

  },
  {
    id: 'adv-carbuncle-stone-identity',
    storyId: 'adv-blue-carbuncle',
    category: 'physical',
    title: 'The blue carbuncle recovered from the crop',
    description: 'Holmes finds the Countess’s blue carbuncle in the goose’s crop.',
    holmesDeduction: 'The stone confirms that the goose was part of the theft’s chain of concealment.',
    isRedHerring: false,
    context: {
      before: 'It is the precious stone.”',
      sentence: '“Not the Countess of Morcar’s blue carbuncle!”',
      after: 'I ejaculated.',
    },

  },
  {
    id: 'adv-carbuncle-ryder-release',
    storyId: 'adv-blue-carbuncle',
    category: 'circumstantial',
    title: 'Holmes lets Ryder go',
    description: 'After hearing Ryder’s account, Holmes allows him to leave rather than taking him to the police.',
    holmesDeduction: 'Holmes judges that the shock may keep Ryder from returning to crime.',
    isRedHerring: false,
    context: {
      before: 'Then my friend rose and threw open the door.',
      sentence: '“Get out!” said he.',
      after: '“What, sir!',
    },

  },

  {
    id: 'adv-engineers-thumb-injury',
    storyId: 'adv-engineers-thumb',
    category: 'physical',
    title: 'Hatherley’s severed thumb',
    description: 'Victor Hatherley arrives at Baker Street with his thumb cut off and his hand bandaged.',
    holmesDeduction: 'The injury is consistent with the violent escape he describes from Eyford.',
    isRedHerring: false,
    context: {
      before: 'Suddenly, however, as I ran, a deadly dizziness and sickness came over me.',
      sentence: 'I glanced down at my hand, which was throbbing painfully, and then, for the first time, saw that my thumb had been cut off and that the blood was pouring from my wound.',
      after: 'I endeavoured to tie my handkerchief round it, but there came a sudden buzzing in my ears, and next moment I fell in a dead faint among the rose-bushes.',
    },

  },
  {
    id: 'adv-engineers-fee',
    storyId: 'adv-engineers-thumb',
    category: 'circumstantial',
    title: 'The fifty-guinea repair offer',
    description: 'Colonel Lysander Stark offers Hatherley an unusually large fee for confidential work at night.',
    holmesDeduction: 'The secrecy and fee suggest the machine has an illicit purpose.',
    isRedHerring: false,
    context: {
      before: '“But I am somewhat headstrong by nature, and the more ready to engage in an affair when there is some obstacle in the way.',
      sentence: 'I thought of my fifty-guinea fee, of my wearisome journey, and of the unpleasant night which seemed to be before me.',
      after: 'Was it all to go for nothing?',
    },

  },
  {
    id: 'adv-engineers-fullers-earth',
    storyId: 'adv-engineers-thumb',
    category: 'circumstantial',
    title: 'Stark’s fullers-earth explanation',
    description: 'Stark tells Hatherley that the machine is intended to press fullers-earth.',
    holmesDeduction: 'The explanation is a cover for the coiners’ use of the press.',
    isRedHerring: true,
    context: {
      before: 'On the one hand, of course, I was glad, for the fee was at least tenfold what I should have asked had I set a price upon my own services, and it was possible that this order might lead to other ones.',
      sentence: 'On the other hand, the face and manner of my patron had made an unpleasant impression upon me, and I could not think that his explanation of the fuller’s-earth was sufficient to explain the necessity for my coming at midnight, and his extreme anxiety lest I should tell anyone of my errand.',
      after: 'However, I threw all fears to the winds, ate a hearty supper, drove to Paddington, and started off, having obeyed to the letter the injunction as to holding my tongue.',
    },

  },
  {
    id: 'adv-engineers-hydraulic-press',
    storyId: 'adv-engineers-thumb',
    category: 'physical',
    title: 'The hydraulic press',
    description: 'Hatherley sees a powerful press operating in the hidden works at Eyford.',
    holmesDeduction: 'The equipment is used by the gang to produce counterfeit coinage.',
    isRedHerring: false,
    context: {
      before: 'I took a few of my friends into the secret, however, and they suggested that we should quietly and secretly work our own little deposit and that in this way we should earn the money which would enable us to buy the neighbouring fields.',
      sentence: 'This we have now been doing for some time, and in order to help us in our operations we erected a hydraulic press.',
      after: 'This press, as I have already explained, has got out of order, and we wish your advice upon the subject.',
    },

  },
  {
    id: 'adv-engineers-woman-warning',
    storyId: 'adv-engineers-thumb',
    category: 'circumstantial',
    title: 'The woman’s warning',
    description: 'A woman in the house urges Hatherley to escape before Stark returns.',
    holmesDeduction: 'She knows the work is dangerous and provides his chance to flee.',
    isRedHerring: false,
    context: {
      before: '“I was recalled to myself by a frantic plucking at my wrist, and I found myself lying upon the stone floor of a narrow corridor, while a woman bent over me and tugged at me with her left hand, while she held a candle in her right.',
      sentence: 'It was the same good friend whose warning I had so foolishly rejected.',
      after: '“‘Come! come!’ she cried breathlessly.',
    },

  },
  {
    id: 'adv-engineers-locked-room',
    storyId: 'adv-engineers-thumb',
    category: 'physical',
    title: 'The room that becomes a press chamber',
    description: 'Hatherley is trapped in a room where the walls close in under the hydraulic mechanism.',
    holmesDeduction: 'The room is part of the press installation and is used to silence an unwanted witness.',
    isRedHerring: false,
    context: {
      before: 'Ferguson remained outside, and the colonel ushered me in.',
      sentence: '“‘We are now,’ said he, ‘actually within the hydraulic press, and it would be a particularly unpleasant thing for us if anyone were to turn it on.',
      after: 'The ceiling of this small chamber is really the end of the descending piston, and it comes down with the force of many tons upon this metal floor.',
    },

  },
  {
    id: 'adv-engineers-escape-window',
    storyId: 'adv-engineers-thumb',
    category: 'physical',
    title: 'Hatherley’s escape through the window',
    description: 'Hatherley climbs out through a window and is struck as he makes his escape.',
    holmesDeduction: 'His injuries and the missing thumb corroborate the account of the attack.',
    isRedHerring: false,
    context: {
      before: 'My guide stopped and looked about her like one who is at her wit’s end.',
      sentence: 'Then she threw open a door which led into a bedroom, through the window of which the moon was shining brightly.',
      after: '“‘It is your only chance,’ said she.',
    },

  },
  {
    id: 'adv-engineers-coiner-operation',
    storyId: 'adv-engineers-thumb',
    category: 'circumstantial',
    title: 'The counterfeit half-crowns',
    description: 'The police report that a gang has been making counterfeit half-crowns using a press.',
    holmesDeduction: 'The report confirms that Hatherley’s secret employers were coiners.',
    isRedHerring: false,
    context: {
      before: '“We have known for some time that a clever gang was at work,” said the inspector.',
      sentence: '“They have been turning out half-crowns by the thousand.',
      after: 'We even traced them as far as Reading, but could get no farther, for they had covered their traces in a way that showed that they were very old hands.',
    },

  },

  {
    id: 'adv-bachelor-bride-vanishes',
    storyId: 'adv-noble-bachelor',
    category: 'circumstantial',
    title: 'Hatty Doran disappears after the wedding',
    description: 'Lord St. Simon reports that his bride is gone by the time the wedding breakfast ends.',
    holmesDeduction: 'Her disappearance requires an explanation beyond the groom’s assumption that she has been abducted or offended.',
    isRedHerring: false,
    context: {
      before: 'One of the footmen declared that he had seen a lady leave the house thus apparelled, but had refused to credit that it was his mistress, believing her to be with the company.',
      sentence: 'On ascertaining that his daughter had disappeared, Mr. Aloysius Doran, in conjunction with the bridegroom, instantly put themselves in communication with the police, and very energetic inquiries are being made, which will probably result in a speedy clearing up of this very singular business.',
      after: 'Up to a late hour last night, however, nothing had transpired as to the whereabouts of the missing lady.',
    },

  },
  {
    id: 'adv-bachelor-flora-disturbance',
    storyId: 'adv-noble-bachelor',
    category: 'circumstantial',
    title: 'Flora Miller turns up at the Doran home',
    description: 'After the wedding, Flora tries to push her way into the Doran home and is later arrested.',
    holmesDeduction: 'Her past association with Lord St. Simon makes her a conspicuous but misleading suspect in the bride’s disappearance.',
    isRedHerring: true,
    context: {
      before: 'The whole party proceeded afterwards to the house of Mr. Aloysius Doran, at Lancaster Gate, where breakfast had been prepared.',
      sentence: 'It appears that some little trouble was caused by a woman, whose name has not been ascertained, who endeavoured to force her way into the house after the bridal party, alleging that she had some claim upon Lord St. Simon.',
      after: 'It was only after a painful and prolonged scene that she was ejected by the butler and the footman.',
    },

  },
  {
    id: 'adv-bachelor-newspaper-notices',
    storyId: 'adv-noble-bachelor',
    category: 'physical',
    title: 'The wedding notices',
    description: 'Newspaper reports identify Hatty Doran as a recent arrival from San Francisco.',
    holmesDeduction: 'The notice points Holmes toward the bride’s life in America.',
    isRedHerring: false,
    context: {
      before: 'Two days later—that is, on Wednesday last—there is a curt announcement that the wedding had taken place, and that the honeymoon would be passed at Lord Backwater’s place, near Petersfield.',
      sentence: 'Those are all the notices which appeared before the disappearance of the bride.”',
      after: '“Before the what?” asked Holmes with a start.',
    },

  },
  {
    id: 'adv-bachelor-american-marriage',
    storyId: 'adv-noble-bachelor',
    category: 'circumstantial',
    title: 'Hatty’s earlier marriage in America',
    description: 'Hatty explains that she had married Francis Hay Moulton in California and believed he had died.',
    holmesDeduction: 'Her prior marriage explains why she left St. Simon as soon as Moulton returned.',
    isRedHerring: false,
    context: {
      before: 'He opened the door and ushered in a lady and gentleman.',
      sentence: '“Lord St. Simon,” said he “allow me to introduce you to Mr. and Mrs. Francis Hay Moulton.',
      after: 'The lady, I think, you have already met.”',
    },

  },
  {
    id: 'adv-bachelor-moulton-return',
    storyId: 'adv-noble-bachelor',
    category: 'circumstantial',
    title: 'Francis Hay Moulton appears alive',
    description: 'Moulton arrives at Baker Street with Hatty after the wedding.',
    holmesDeduction: 'His return resolves the disappearance: Hatty went with her first husband.',
    isRedHerring: false,
    context: {
      before: 'He opened the door and ushered in a lady and gentleman.',
      sentence: '“Lord St. Simon,” said he “allow me to introduce you to Mr. and Mrs. Francis Hay Moulton.',
      after: 'The lady, I think, you have already met.”',
    },

  },
  {
    id: 'adv-bachelor-bridegroom-account',
    storyId: 'adv-noble-bachelor',
    category: 'circumstantial',
    title: 'St. Simon’s account of the ceremony',
    description: 'St. Simon recalls that an unfamiliar man was present at the church among the onlookers.',
    holmesDeduction: 'The stranger was Moulton, who had found Hatty and arranged to meet her after the ceremony.',
    isRedHerring: false,
    context: {
      before: 'In spite of the attempts of the friends to hush the matter up, so much public attention has now been drawn to it that no good purpose can be served by affecting to disregard what is a common subject for conversation.',
      sentence: '“‘The ceremony, which was performed at St. George’s, Hanover Square, was a very quiet one, no one being present save the father of the bride, Mr. Aloysius Doran, the Duchess of Balmoral, Lord Backwater, Lord Eustace and Lady Clara St. Simon (the younger brother and sister of the bridegroom), and Lady Alicia Whittington.',
      after: 'The whole party proceeded afterwards to the house of Mr. Aloysius Doran, at Lancaster Gate, where breakfast had been prepared.',
    },

  },
  {
    id: 'adv-bachelor-hatty-choice',
    storyId: 'adv-noble-bachelor',
    category: 'circumstantial',
    title: 'Hatty’s decision to leave',
    description: 'Hatty says she recognized Moulton and chose to go with him rather than remain with St. Simon.',
    holmesDeduction: 'Her departure was voluntary, not evidence that Flora or another person carried her off.',
    isRedHerring: false,
    context: {
      before: '“Pray make no apology to me,” said Lord St. Simon bitterly.',
      sentence: '“Oh, yes, I know that I have treated you real bad and that I should have spoken to you before I went; but I was kind of rattled, and from the time when I saw Frank here again I just didn’t know what I was doing or saying.',
      after: 'I only wonder I didn’t fall down and do a faint right there before the altar.”',
    },

  },
  {
    id: 'adv-bachelor-wedding-ring',
    storyId: 'adv-noble-bachelor',
    category: 'physical',
    title: 'The ring with the discarded wedding clothes',
    description: 'A new wedding ring is found on top of Hatty’s wedding dress and veil recovered from the Serpentine.',
    holmesDeduction: 'The bundle shows that her first husband disposed of the wedding clothes after taking her away.',
    isRedHerring: false,
    context: {
      before: 'He opened his bag as he spoke, and tumbled onto the floor a wedding-dress of watered silk, a pair of white satin shoes and a bride’s wreath and veil, all discoloured and soaked in water.',
      sentence: '“There,” said he, putting a new wedding-ring upon the top of the pile.',
      after: '“There is a little nut for you to crack, Master Holmes.”',
    },

  },

  {
    id: 'adv-beryl-loan',
    storyId: 'adv-beryl-coronet',
    category: 'circumstantial',
    title: 'The coronet held as loan security',
    description: 'Banker Alexander Holder takes the Beryl Coronet home after lending fifty thousand pounds against it.',
    holmesDeduction: 'The valuable pledge gives the household both access to the jewels and a powerful motive to protect them.',
    isRedHerring: false,
    context: {
      before: 'The lowest estimate would put the worth of the coronet at double the sum which I have asked.',
      sentence: 'I am prepared to leave it with you as my security.’',
      after: '“I took the precious case into my hands and looked in some perplexity from it to my illustrious client.',
    },

  },
  {
    id: 'adv-beryl-damaged-branch',
    storyId: 'adv-beryl-coronet',
    category: 'physical',
    title: 'The bent branch of the coronet',
    description: 'Holder finds one branch bent and several beryls missing from the coronet.',
    holmesDeduction: 'The damage indicates that the jewels were pulled away in a struggle rather than removed carefully.',
    isRedHerring: false,
    context: {
      before: '“The gas was half up, as I had left it, and my unhappy boy, dressed only in his shirt and trousers, was standing beside the light, holding the coronet in his hands.',
      sentence: 'He appeared to be wrenching at it, or bending it with all his strength.',
      after: 'At my cry he dropped it from his grasp and turned as pale as death.',
    },

  },
  {
    id: 'adv-beryl-arthur-holding',
    storyId: 'adv-beryl-coronet',
    category: 'circumstantial',
    title: 'Arthur found holding the coronet',
    description: 'Holder sees his son Arthur with the damaged coronet in his hands.',
    holmesDeduction: 'The scene makes Arthur look guilty, but his silence is intended to shield Mary and expose the real thief.',
    isRedHerring: true,
    context: {
      before: 'How dare you touch that coronet?’',
      sentence: '“The gas was half up, as I had left it, and my unhappy boy, dressed only in his shirt and trousers, was standing beside the light, holding the coronet in his hands.',
      after: 'He appeared to be wrenching at it, or bending it with all his strength.',
    },

  },
  {
    id: 'adv-beryl-snow-tracks',
    storyId: 'adv-beryl-coronet',
    category: 'physical',
    title: 'Footprints in the snow',
    description: 'Holmes examines tracks around the house and near the window where the theft took place.',
    holmesDeduction: 'The paths distinguish the movements of people outside from Arthur’s attempt to retrieve the coronet.',
    isRedHerring: false,
    context: {
      before: 'I thought at the time that this might be the maid and her sweetheart, of whom you had already spoken to me, and inquiry showed it was so.',
      sentence: 'I passed round the garden without seeing anything more than random tracks, which I took to be the police; but when I got into the stable lane a very long and complex story was written in the snow in front of me.',
      after: '“There was a double line of tracks of a booted man, and a second double line which I saw with delight belonged to a man with naked feet.',
    },

  },
  {
    id: 'adv-beryl-mary-withholds',
    storyId: 'adv-beryl-coronet',
    category: 'circumstantial',
    title: 'Mary’s secret meeting with Burnwell',
    description: 'Mary does not tell Holder that she met Burnwell at the window before the coronet was taken.',
    holmesDeduction: 'Holmes reconstructs that Mary handed the coronet to Burnwell at the window; Arthur followed, fought him in the snow, and recovered the damaged coronet.',
    isRedHerring: false,
    context: {
      before: '“I will do so, and I will show you the steps by which I reached it.',
      sentence: 'And let me say to you, first, that which it is hardest for me to say and for you to hear: there has been an understanding between Sir George Burnwell and your niece Mary.',
      after: 'They have now fled together.”',
    },

  },
  {
    id: 'adv-beryl-burnwell-access',
    storyId: 'adv-beryl-coronet',
    category: 'circumstantial',
    title: 'Sir George Burnwell’s influence',
    description: 'Holder describes Burnwell as a disreputable friend who has gained influence over Arthur.',
    holmesDeduction: 'Burnwell has the opportunity and character to be the thief, despite Arthur’s apparent involvement.',
    isRedHerring: false,
    context: {
      before: 'He learned to play heavily at cards and to squander money on the turf, until he had again and again to come to me and implore me to give him an advance upon his allowance, that he might settle his debts of honour.',
      sentence: 'He tried more than once to break away from the dangerous company which he was keeping, but each time the influence of his friend, Sir George Burnwell, was enough to draw him back again.',
      after: '“And, indeed, I could not wonder that such a man as Sir George Burnwell should gain an influence over him, for he has frequently brought him to my house, and I have found myself that I could hardly resist the fascination of his manner.',
    },

  },
  {
    id: 'adv-beryl-recovered-gems',
    storyId: 'adv-beryl-coronet',
    category: 'physical',
    title: 'The missing beryls recovered',
    description: 'Holmes retrieves the missing stones after confronting Burnwell.',
    holmesDeduction: 'The recovered gems confirm that Burnwell took them and that Arthur had tried to restore the damaged coronet.',
    isRedHerring: false,
    context: {
      before: 'I snatched it up and examined it.',
      sentence: 'One of the gold corners, with three of the beryls in it, was missing.',
      after: '“‘You blackguard!’',
    },

  },
  {
    id: 'adv-beryl-arthurs-silence',
    storyId: 'adv-beryl-coronet',
    category: 'circumstantial',
    title: 'Arthur refuses to explain himself',
    description: 'Arthur does not reveal what he saw when Holder found him with the coronet.',
    holmesDeduction: 'His silence is an act of loyalty to Mary, not an admission that he stole the beryls.',
    isRedHerring: false,
    context: {
      before: 'It must have been he who wore those boots and retained the missing gems.',
      sentence: 'Even though he knew that Arthur had discovered him, he might still flatter himself that he was safe, for the lad could not say a word without compromising his own family.',
      after: '“Well, your own good sense will suggest what measures I took next.',
    },

  },

  {
    id: 'adv-beeches-salary',
    storyId: 'adv-copper-beeches',
    category: 'circumstantial',
    title: 'The unusually high governess salary',
    description: 'Violet Hunter is offered one hundred and twenty pounds a year for work at the Copper Beeches.',
    holmesDeduction: 'The exceptional pay is part of an arrangement requiring her to follow unusually specific conditions.',
    isRedHerring: false,
    context: {
      before: 'But if you have, why, then, how could any gentleman ask you to condescend to accept anything under the three figures?',
      sentence: 'Your salary with me, madam, would commence at £ 100 a year.’',
      after: '“You may imagine, Mr. Holmes, that to me, destitute as I was, such an offer seemed almost too good to be true.',
    },

  },
  {
    id: 'adv-beeches-haircut',
    storyId: 'adv-copper-beeches',
    category: 'physical',
    title: 'Violet’s cropped hair',
    description: 'Rucastle requires Violet to cut her long hair short before taking the position.',
    holmesDeduction: 'Her new appearance helps her resemble the absent Alice Rucastle.',
    isRedHerring: false,
    context: {
      before: '“‘Oh, no.’',
      sentence: '“‘Or to cut your hair quite short before you come to us?’',
      after: '“I could hardly believe my ears.',
    },

  },
  {
    id: 'adv-beeches-blue-dress',
    storyId: 'adv-copper-beeches',
    category: 'physical',
    title: 'The blue dress and seat by the window',
    description: 'Violet is instructed to wear a particular blue dress and sit with her back to a window.',
    holmesDeduction: 'The staged view makes her appear to an observer outside as someone else.',
    isRedHerring: false,
    context: {
      before: '“I did as I was told, and at the same instant Mrs. Rucastle drew down the blind.',
      sentence: 'That was a week ago, and from that time I have not sat again in the window, nor have I worn the blue dress, nor seen the man in the road.”',
      after: '“Pray continue,” said Holmes.',
    },

  },
  {
    id: 'adv-beeches-laughing-book',
    storyId: 'adv-copper-beeches',
    category: 'circumstantial',
    title: 'Rucastle asks Violet to laugh at a book',
    description: 'Rucastle asks Violet to read a passage and laugh while she sits at the window.',
    holmesDeduction: 'The performance is meant to reassure or mislead the person watching from the road.',
    isRedHerring: false,
    context: {
      before: '“Two days later this same performance was gone through under exactly similar circumstances.',
      sentence: 'Again I changed my dress, again I sat in the window, and again I laughed very heartily at the funny stories of which my employer had an immense répertoire, and which he told inimitably.',
      after: 'Then he handed me a yellow-backed novel, and moving my chair a little sideways, that my own shadow might not fall upon the page, he begged me to read aloud to him.',
    },

  },
  {
    id: 'adv-beeches-man-on-road',
    storyId: 'adv-copper-beeches',
    category: 'circumstantial',
    title: 'A man watches the house from the road',
    description: 'Violet notices a man outside who appears to be watching the Copper Beeches.',
    holmesDeduction: 'He is Fowler, Alice’s fiancé, watching for a chance to help her escape.',
    isRedHerring: false,
    context: {
      before: 'At least that was my first impression.',
      sentence: 'At the second glance, however, I perceived that there was a man standing in the Southampton Road, a small bearded man in a grey suit, who seemed to be looking in my direction.',
      after: 'The road is an important highway, and there are usually people there.',
    },

  },
  {
    id: 'adv-beeches-locked-room',
    storyId: 'adv-copper-beeches',
    category: 'physical',
    title: 'The locked upper room',
    description: 'Violet discovers a locked room that Rucastle forbids her to enter.',
    holmesDeduction: 'The restricted room is part of the effort to conceal what has happened to Alice.',
    isRedHerring: false,
    context: {
      before: 'The centre door was closed, and across the outside of it had been fastened one of the broad bars of an iron bed, padlocked at one end to a ring in the wall, and fastened at the other with stout cord.',
      sentence: 'The door itself was locked as well, and the key was not there.',
      after: 'This barricaded door corresponded clearly with the shuttered window outside, and yet I could see by the glimmer from beneath it that the room was not in darkness.',
    },

  },
  {
    id: 'adv-beeches-alice-confinement',
    storyId: 'adv-copper-beeches',
    category: 'circumstantial',
    title: 'Alice Rucastle is being kept from her fiancé',
    description: 'The household’s restrictions and the watcher outside point to Alice being held apart from the man she loves.',
    holmesDeduction: 'Rucastle is trying to prevent Alice from marrying and gaining control of her money.',
    isRedHerring: false,
    context: {
      before: 'That is obvious.',
      sentence: 'As to who this prisoner is, I have no doubt that it is the daughter, Miss Alice Rucastle, if I remember right, who was said to have gone to America.',
      after: 'You were chosen, doubtless, as resembling her in height, figure, and the colour of your hair.',
    },

  },
  {
    id: 'adv-beeches-guard-dog',
    storyId: 'adv-copper-beeches',
    category: 'physical',
    title: 'The unleashed mastiff',
    description: 'After someone looses the underfed mastiff, Holmes and Watson find it attacking Rucastle.',
    holmesDeduction: 'The dangerous dog is part of the household’s security, but in the confusion it attacks its owner.',
    isRedHerring: false,
    context: {
      before: '“‘Don’t be frightened,’ said my employer, laughing at the start which I had given.',
      sentence: '‘It’s only Carlo, my mastiff.',
      after: 'I call him mine, but really old Toller, my groom, is the only man who can do anything with him.',
    },

  },
];
