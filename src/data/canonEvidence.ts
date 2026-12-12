import type { EvidenceItem, Story } from '../types';

// The first of the month is a sorting convention, not a claimed publication day.
export const STORIES: Story[] = [
  {
    id: 'speckled-band',
    title: 'The Adventure of the Speckled Band',
    publicationDate: '1892-02-01',
    collection: 'The Adventures of Sherlock Holmes',
    summary: 'A locked bedroom, a frightened bride-to-be, and a death no inquest could explain.',
  },
  {
    id: 'musgrave',
    title: 'The Musgrave Ritual',
    publicationDate: '1893-05-01',
    collection: 'The Memoirs of Sherlock Holmes',
    summary: 'An old family ritual becomes a map to a vanished butler and a hidden royal treasure.',
  },
  {
    id: 'hound',
    title: 'The Hound of the Baskervilles',
    publicationDate: '1902-04-01',
    collection: 'The Hound of the Baskervilles',
    summary: 'A family legend shadows a death on Dartmoor and the arrival of a new heir.',
  },
  {
    id: 'devils-foot',
    title: "The Adventure of the Devil's Foot",
    publicationDate: '1910-12-01',
    collection: 'His Last Bow',
    summary: 'A terrifying poison leaves a Cornish household devastated and a second death to explain.',
  },
];

export const EVIDENCE: EvidenceItem[] = [
  {
    id: 'band-rope', storyId: 'speckled-band', category: 'negative', title: 'The dummy bell-rope',
    description: 'A bell-pull hangs beside the bed, but is fastened to a hook rather than connected to a bell.',
    holmesDeduction: 'Its purpose is not to summon a servant; it offers a route down from the ventilator.',
    isRedHerring: false,
    context: {
      before: 'My attention was speedily drawn, as I have already remarked to you, to this ventilator, and to the bell-rope which hung down to the bed.',
      sentence: 'The discovery that this was a dummy, and that the bed was clamped to the floor, instantly gave rise to the suspicion that the rope was there as a bridge for something passing through the hole and coming to the bed.',
      after: 'The idea of a snake instantly occurred to me, and when I coupled it with my knowledge that the doctor was furnished with a supply of creatures from India, I felt that I was probably on the right track.',
    },
  },
  {
    id: 'band-bed', storyId: 'speckled-band', category: 'physical', title: 'The bolted bedstead',
    description: 'The bed cannot be moved away from its position beneath the bell-rope.',
    holmesDeduction: 'The sleeper must remain directly beneath the point where danger enters.',
    isRedHerring: false,
    context: {
      before: 'My attention was speedily drawn, as I have already remarked to you, to this ventilator, and to the bell-rope which hung down to the bed.',
      sentence: 'The discovery that this was a dummy, and that the bed was clamped to the floor, instantly gave rise to the suspicion that the rope was there as a bridge for something passing through the hole and coming to the bed.',
      after: 'The idea of a snake instantly occurred to me, and when I coupled it with my knowledge that the doctor was furnished with a supply of creatures from India, I felt that I was probably on the right track.',
    },
  },
  {
    id: 'band-ventilator', storyId: 'speckled-band', category: 'physical', title: 'The ventilator',
    description: "A small opening connects Julia's room to Roylott's rather than to the outside air.",
    holmesDeduction: 'The opening lets something pass between the two rooms despite the locked door.',
    isRedHerring: false,
    context: {
      before: 'It could only be a small one, or it would have been remarked upon at the coroner’s inquiry.',
      sentence: 'I deduced a ventilator.”',
      after: '“But what harm can there be in that?”',
    },
  },
  {
    id: 'band-milk', storyId: 'speckled-band', category: 'physical', title: 'The saucer of milk',
    description: "A saucer of milk sits in Roylott's room, though the household keeps no cat.",
    holmesDeduction: 'It points towards an animal kept in the room; the story treats the milk as part of Roylott’s arrangement.',
    isRedHerring: false,
    context: {
      before: 'Of course he must recall the snake before the morning light revealed it to the victim.',
      sentence: 'He had trained it, probably by the use of the milk which we saw, to return to him when summoned.',
      after: 'He would put it through this ventilator at the hour that he thought best, with the certainty that it would crawl down the rope and land on the bed.',
    },
  },
  {
    id: 'band-lash', storyId: 'speckled-band', category: 'physical', title: 'The looped dog-lash',
    description: "A short lash with a loop lies near the safe in Roylott's room.",
    holmesDeduction: 'The loop suggests a means of handling the dangerous animal kept in the safe.',
    isRedHerring: false,
    context: {
      before: 'An inspection of his chair showed me that he had been in the habit of standing on it, which of course would be necessary in order that he should reach the ventilator.',
      sentence: 'The sight of the safe, the saucer of milk, and the loop of whipcord were enough to finally dispel any doubts which may have remained.',
      after: 'The metallic clang heard by Miss Stoner was obviously caused by her stepfather hastily closing the door of his safe upon its terrible occupant.',
    },
  },
  {
    id: 'band-whistle', storyId: 'speckled-band', category: 'circumstantial', title: 'The whistle in the night',
    description: 'Both sisters hear a low whistle at night; Julia also reported a metallic sound.',
    holmesDeduction: 'Holmes connects the whistle with recalling the animal and the metallic sound with the safe.',
    isRedHerring: false,
    context: {
      before: 'Then I thought of the whistle.',
      sentence: 'Of course he must recall the snake before the morning light revealed it to the victim.',
      after: 'He had trained it, probably by the use of the milk which we saw, to return to him when summoned.',
    },
  },
  {
    id: 'band-words', storyId: 'speckled-band', category: 'circumstantial', title: "Julia Stoner's dying words",
    description: 'Julia cries out about a speckled band before she dies.',
    holmesDeduction: 'The phrase describes the patterned snake, not necessarily a group of people.',
    isRedHerring: false,
    context: {
      before: 'She writhed as one who is in terrible pain, and her limbs were dreadfully convulsed.',
      sentence: 'At first I thought that she had not recognised me, but as I bent over her she suddenly shrieked out in a voice which I shall never forget, ‘Oh, my God! Helen! It was the band! The speckled band!’',
      after: 'There was something else which she would fain have said, and she stabbed with her finger into the air in the direction of the Doctor’s room, but a fresh convulsion seized her and choked her words.',
    },
  },
  {
    id: 'band-will', storyId: 'speckled-band', category: 'circumstantial', title: 'The marriage settlements',
    description: "The sisters' marriages would reduce the income available to their stepfather.",
    holmesDeduction: 'Roylott has a financial motive to prevent the marriages.',
    isRedHerring: false,
    context: {
      before: 'The total income, which at the time of the wife’s death was little short of £ 1,100, is now, through the fall in agricultural prices, not more than £ 750.',
      sentence: 'Each daughter can claim an income of £ 250, in case of marriage.',
      after: 'It is evident, therefore, that if both girls had married, this beauty would have had a mere pittance, while even one of them would cripple him to a very serious extent.',
    },
  },
  {
    id: 'band-lore', storyId: 'speckled-band', category: 'spiritual', title: 'The ominous band',
    description: "Julia's cryptic words and the nearby travelling people invite a sinister, folkloric reading. The story does not establish a curse.",
    holmesDeduction: 'The supernatural association and suspicion of the travellers distract from Roylott and the snake.',
    isRedHerring: true,
    context: {
      before: '“Ah, and what did you gather from this allusion to a band—a speckled band?”',
      sentence: '“Sometimes I have thought that it was merely the wild talk of delirium, sometimes that it may have referred to some band of people, perhaps to these very gipsies in the plantation.',
      after: 'I do not know whether the spotted handkerchiefs which so many of them wear over their heads might have suggested the strange adjective which she used.”',
    },
  },
  {
    id: 'musgrave-ritual', storyId: 'musgrave', category: 'spiritual', title: 'The ancestral ritual',
    description: 'Generations of Musgraves repeat an old question-and-answer ceremony whose meaning has been forgotten.',
    holmesDeduction: 'Its ceremonial form preserves practical directions to a hiding place, not a supernatural curse.',
    isRedHerring: false,
    context: {
      before: '“‘These are coins of Charles the First,’ said he, holding out the few which had been in the box; ‘you see we were right in fixing our date for the Ritual.’',
      sentence: '“‘We may find something else of Charles the First,’ I cried, as the probable meaning of the first two questions of the Ritual broke suddenly upon me.',
      after: '‘Let me see the contents of the bag which you fished from the mere.’',
    },

  },
  {
    id: 'musgrave-peg', storyId: 'musgrave', category: 'physical', title: 'The measuring peg',
    description: 'Holmes whittles a peg to mark his measurements; the text does not identify it as brass.',
    holmesDeduction: "A depression beside his marker indicates that Brunton had made the same calculation.",
    isRedHerring: false,
    context: {
      before: 'I measured out the distance, which brought me almost to the wall of the house, and I thrust a peg into the spot.',
      sentence: 'You can imagine my exultation, Watson, when within two inches of my peg I saw a conical depression in the ground.',
      after: 'I knew that it was the mark made by Brunton in his measurements, and that I was still upon his trail.',
    },

  },
  {
    id: 'musgrave-elm', storyId: 'musgrave', category: 'circumstantial', title: 'The sixty-four-foot elm',
    description: "Musgrave remembers the height of the vanished elm from a childhood calculation.",
    holmesDeduction: 'A six-foot rod and its nine-foot shadow let Holmes reconstruct the elm’s ninety-six-foot shadow.',
    isRedHerring: false,
    context: {
      before: '“Of course the calculation now was a simple one.',
      sentence: 'If a rod of six feet threw a shadow of nine, a tree of sixty-four feet would throw one of ninety-six, and the line of the one would of course be the line of the other.',
      after: 'I measured out the distance, which brought me almost to the wall of the house, and I thrust a peg into the spot.',
    },

  },
  {
    id: 'musgrave-cord', storyId: 'musgrave', category: 'physical', title: 'The cord and peg',
    description: 'Holmes ties a yard-knotted string to his whittled peg and uses it to measure the grounds.',
    holmesDeduction: 'The simple measuring tools turn the ritual’s directions into a location.',
    isRedHerring: false,
    context: {
      before: 'Besides, there was no real difficulty.',
      sentence: 'I went with Musgrave to his study and whittled myself this peg, to which I tied this long string with a knot at each yard.',
      after: 'Then I took two lengths of a fishing-rod, which came to just six feet, and I went back with my client to where the elm had been.',
    },

  },
  {
    id: 'musgrave-mere', storyId: 'musgrave', category: 'physical', title: 'The bag in the mere',
    description: 'A bag recovered from the water contains tarnished metal and discoloured stones.',
    holmesDeduction: 'Holmes identifies the bent metalwork and dull stones as the battered Crown of England; Rachel threw it into the mere after Brunton retrieved it from the hidden chamber.',
    isRedHerring: false,
    context: {
      before: '“‘We may find something else of Charles the First,’ I cried, as the probable meaning of the first two questions of the Ritual broke suddenly upon me.',
      sentence: '‘Let me see the contents of the bag which you fished from the mere.’',
      after: '“We ascended to his study, and he laid the débris before me.',
    },

  },
  {
    id: 'musgrave-library', storyId: 'musgrave', category: 'circumstantial', title: 'Brunton in the library',
    description: 'Musgrave catches his butler studying private papers and the ritual late at night.',
    holmesDeduction: 'Brunton recognised that the ritual had a value beyond family ceremony.',
    isRedHerring: false,
    context: {
      before: 'From one of these I picked a battle-axe, and then, leaving my candle behind me, I crept on tiptoe down the passage and peeped in at the open door.',
      sentence: '“‘Brunton, the butler, was in the library.',
      after: 'He was sitting, fully dressed, in an easy-chair, with a slip of paper which looked like a map upon his knee, and his forehead sunk forward upon his hand in deep thought.',
    },

  },
  {
    id: 'musgrave-rachel', storyId: 'musgrave', category: 'circumstantial', title: "Rachel Howells's distress",
    description: 'After Brunton disappears, the maid, whom he had rejected, becomes hysterical and later vanishes.',
    holmesDeduction: 'Holmes surmises that Rachel helped Brunton open the hiding place and left him trapped; her motives remain uncertain.',
    isRedHerring: false,
    context: {
      before: 'On the third morning, however he did not appear, as was his custom, after breakfast to receive my instructions for the day.',
      sentence: 'As I left the dining-room I happened to meet Rachel Howells, the maid.',
      after: 'I have told you that she had only recently recovered from an illness, and was looking so wretchedly pale and wan that I remonstrated with her for being at work.',
    },

  },
  {
    id: 'musgrave-stone', storyId: 'musgrave', category: 'physical', title: 'The flagstone and muffler',
    description: 'In the cellar a muffler is tied to the ring of a heavy stone, with wood moved aside nearby.',
    holmesDeduction: 'Someone recently lifted the stone to enter a concealed chamber.',
    isRedHerring: false,
    context: {
      before: '“It had been used for the storage of wood, but the billets, which had evidently been littered over the floor, were now piled at the sides, so as to leave a clear space in the middle.',
      sentence: 'In this space lay a large and heavy flagstone with a rusted iron ring in the centre to which a thick shepherd’s-check muffler was attached.',
      after: '“‘By Jove!’ cried my client.',
    },

  },
  {
    id: 'musgrave-trust', storyId: 'musgrave', category: 'spiritual', title: 'The forgotten family trust',
    description: 'The ritual speaks of an inherited trust in solemn, almost liturgical language.',
    holmesDeduction: 'Holmes interprets the trust historically: the family guarded a royal crown for a future claimant.',
    isRedHerring: false,
    context: {
      before: '“‘Why should we give it?’',
      sentence: '“‘For the sake of the trust.’',
      after: '“‘The original has no date, but is in the spelling of the middle of the seventeenth century,’ remarked Musgrave.',
    },

  },
  {
    id: 'hound-stick', storyId: 'hound', category: 'physical', title: "Dr. Mortimer's walking stick",
    description: 'A worn, inscribed walking stick is left behind at Baker Street.',
    holmesDeduction: 'Its inscription and wear allow Holmes to infer details about its owner, though some guesses are corrected.',
    isRedHerring: false,
    context: {
      before: '“Because this stick, though originally a very handsome one has been so knocked about that I can hardly imagine a town practitioner carrying it.',
      sentence: 'The thick-iron ferrule is worn down, so it is evident that he has done a great amount of walking with it.”',
      after: '“Perfectly sound!” said Holmes.',
    },

  },
  {
    id: 'hound-newsprint', storyId: 'hound', category: 'physical', title: 'The cut-newsprint warning',
    description: 'An anonymous warning to Sir Henry is assembled from words cut out of The Times.',
    holmesDeduction: 'The printed words conceal handwriting; the missing word had to be written by hand.',
    isRedHerring: false,
    context: {
      before: 'What interest could he have in persecuting the Baskerville family?',
      sentence: 'I thought of the strange warning clipped out of the leading article of the Times.',
      after: 'Was that his work or was it possibly the doing of someone who was bent upon counteracting his schemes?',
    },

  },
  {
    id: 'hound-boot', storyId: 'hound', category: 'physical', title: 'The stolen boot',
    description: "A worn boot disappears from Sir Henry's London hotel after a new boot is taken and returned.",
    holmesDeduction: 'The worn boot supplies the hound with Sir Henry’s scent.',
    isRedHerring: false,
    context: {
      before: '“It is worth a mud bath,” said he.',
      sentence: '“It is our friend Sir Henry’s missing boot.”',
      after: '“Thrown there by Stapleton in his flight.”',
    },

  },
  {
    id: 'hound-footprints', storyId: 'hound', category: 'physical', title: "Sir Charles's footprints",
    description: 'After Sir Charles pauses at the moor-gate, his footprints change to toe-first marks along the rest of the yew alley.',
    holmesDeduction: 'Holmes rejects the inquest’s tiptoe theory: Sir Charles ran in terror from the hound and collapsed at the end of the alley.',
    isRedHerring: false,
    context: {
      before: 'He then proceeded down the alley, and it was at the far end of it that his body was discovered.',
      sentence: 'One fact which has not been explained is the statement of Barrymore that his master’s footprints altered their character from the time that he passed the moor-gate, and that he appeared from thence onward to have been walking upon his toes.',
      after: 'One Murphy, a gipsy horse-dealer, was on the moor at no great distance at the time, but he appears by his own confession to have been the worse for drink.',
    },

  },
  {
    id: 'hound-pawprint', storyId: 'hound', category: 'physical', title: 'The hound’s fresh pawprint',
    description: 'Dr. Mortimer finds fresh footprints of a gigantic hound near Sir Charles’s body, which Barrymore had missed.',
    holmesDeduction: 'The print establishes that a real animal was at the scene; it is material evidence, not proof of a supernatural beast.',
    isRedHerring: false,
    context: {
      before: 'He did not observe any.',
      sentence: 'But I did—some little distance off, but fresh and clear.”',
      after: '“Footprints?”',
    },

  },
  {
    id: 'hound-phosphorus', storyId: 'hound', category: 'physical', title: 'The luminous hound',
    description: 'The attacking hound is a real animal with a luminous preparation around its jaws.',
    holmesDeduction: 'The glow makes a trained hound appear spectral; it is not evidence of a supernatural beast.',
    isRedHerring: false,
    context: {
      before: 'On an emergency he could keep the hound in the out-house at Merripit, but it was always a risk, and it was only on the supreme day, which he regarded as the end of all his efforts, that he dared do it.',
      sentence: 'This paste in the tin is no doubt the luminous mixture with which the creature was daubed.',
      after: 'It was suggested, of course, by the story of the family hell-hound, and by the desire to frighten old Sir Charles to death.',
    },

  },
  {
    id: 'hound-legend', storyId: 'hound', category: 'spiritual', title: 'The Baskerville curse',
    description: 'A family account tells of Hugo Baskerville and a monstrous hound on the seventeenth-century moor.',
    holmesDeduction: 'The legend gives the murderer a ready-made explanation with which to frighten his victims.',
    isRedHerring: true,
    context: {
      before: '“It appears to be a statement of some sort.”',
      sentence: '“Yes, it is a statement of a certain legend which runs in the Baskerville family.”',
      after: '“But I understand that it is something more modern and practical upon which you wish to consult me?”',
    },

  },
  {
    id: 'hound-lights', storyId: 'hound', category: 'circumstantial', title: 'Signals on the moor',
    description: 'Barrymore uses a candle to signal someone outside the hall.',
    holmesDeduction: 'The signals lead to the escaped convict Selden, whom the Barrymores are secretly helping.',
    isRedHerring: true,
    context: {
      before: 'A guttering candle was stuck in a crevice of the rocks which flanked it on each side so as to keep the wind from it and also to prevent it from being visible, save in the direction of Baskerville Hall.',
      sentence: 'A boulder of granite concealed our approach, and crouching behind it we gazed over it at the signal light.',
      after: 'It was strange to see this single candle burning there in the middle of the moor, with no sign of life near it—just the one straight yellow flame and the gleam of the rock on each side of it.',
    },

  },
  {
    id: 'hound-portrait', storyId: 'hound', category: 'physical', title: 'The family portrait',
    description: 'A portrait of Hugo Baskerville resembles the naturalist Stapleton.',
    holmesDeduction: 'The resemblance supports the discovery that Stapleton belongs to the Baskerville family.',
    isRedHerring: false,
    context: {
      before: 'So far as the case of the hound goes, however, I will give you the course of events as nearly as I can, and you will suggest anything which I may have forgotten.',
      sentence: '“My inquiries show beyond all question that the family portrait did not lie, and that this fellow was indeed a Baskerville.',
      after: 'He was a son of that Rodger Baskerville, the younger brother of Sir Charles, who fled with a sinister reputation to South America, where he was said to have died unmarried.',
    },

  },
  {
    id: 'hound-siblings', storyId: 'hound', category: 'circumstantial', title: 'The supposed siblings',
    description: 'Stapleton presents Beryl as his sister, though she is actually his wife.',
    holmesDeduction: 'The deception helps him manipulate Sir Henry while concealing his own interests.',
    isRedHerring: false,
    context: {
      before: 'He took particular care that Sir Henry did not make love to her, as you have yourself observed.',
      sentence: 'I repeat that the lady is his wife and not his sister.”',
      after: '“But why this elaborate deception?”',
    },

  },
  {
    id: 'hound-laura-appointment', storyId: 'hound', category: 'circumstantial', title: 'Laura Lyons’s appointment',
    description: 'Laura writes to meet Sir Charles at the moor-gate at ten on the night he dies; Stapleton persuades her not to attend.',
    holmesDeduction: 'Stapleton uses Laura’s letter to lure Sir Charles to the gate, then keeps her away so she cannot witness the attack.',
    isRedHerring: false,
    context: {
      before: 'The incidents of the next few days are indelibly graven upon my recollection, and I can tell them without reference to the notes made at the time.',
      sentence: 'I start them from the day which succeeded that upon which I had established two facts of great importance, the one that Mrs. Laura Lyons of Coombe Tracey had written to Sir Charles Baskerville and made an appointment with him at the very place and hour that he met his death, the other that the lurking man upon the moor was to be found among the stone huts upon the hillside.',
      after: 'With these two facts in my possession I felt that either my intelligence or my courage must be deficient if I could not throw some further light upon these dark places.',
    },

  },
  {
    id: 'hound-heart-condition', storyId: 'hound', category: 'circumstantial', title: 'Sir Charles’s diseased heart',
    description: 'Medical testimony records long-standing heart disease and no physical injury on Sir Charles’s body.',
    holmesDeduction: 'The hound’s terrifying attack caused a fatal heart collapse rather than a bite or other wound.',
    isRedHerring: false,
    context: {
      before: '“But how?”',
      sentence: '“His nerves were so worked up that the appearance of any dog might have had a fatal effect upon his diseased heart.',
      after: 'I fancy that he really did see something of the kind upon that last night in the yew alley.',
    },

  },
  {
    id: 'devil-residue', storyId: 'devils-foot', category: 'physical', title: 'Powder on the lamp shield',
    description: "A residue on Mortimer's lamp shield remains after his death; Sterndale identifies the poison as devil's-foot root.",
    holmesDeduction: 'The heated powder produced a toxic atmosphere, accounting for the terror and death.',
    isRedHerring: false,
    context: {
      before: 'Only when my attention had been drawn to Dr. Sterndale and his cottage did I find its counterpart.',
      sentence: 'The lamp shining in broad daylight and the remains of powder upon the shield were successive links in a fairly obvious chain.',
      after: 'And now, my dear Watson, I think we may dismiss the matter from our mind and go back with a clear conscience to the study of those Chaldean roots which are surely to be traced in the Cornish branch of the great Celtic speech.”',
    },

  },
  {
    id: 'devil-expression', storyId: 'devils-foot', category: 'circumstantial', title: "Mortimer Tregennis's expression",
    description: 'Mortimer is found dead with an expression of intense terror, like his sister Brenda.',
    holmesDeduction: 'The similar effects suggest a common cause in the two incidents.',
    isRedHerring: false,
    context: {
      before: 'The sister lay back stone-dead in her chair, while the two brothers sat on each side of her laughing, shouting, and singing, the senses stricken clean out of them.',
      sentence: 'All three of them, the dead woman and the two demented men, retained upon their faces an expression of the utmost horror—a convulsion of terror which was dreadful to look upon.',
      after: 'There was no sign of the presence of anyone in the house, except Mrs. Porter, the old cook and housekeeper, who declared that she had slept deeply and heard no sound during the night.',
    },

  },
  {
    id: 'devil-alibi', storyId: 'devils-foot', category: 'circumstantial', title: "Mortimer's apparent alibi",
    description: 'Mortimer says he left his siblings after their card game and was away when they were discovered.',
    holmesDeduction: 'He could have placed poison on the fire before leaving, so absence at discovery does not clear him.',
    isRedHerring: false,
    context: {
      before: 'I may explain, then, that our friend here spent last evening in the company of his two brothers, Owen and George, and of his sister Brenda, at their house of Tredannick Wartha, which is near the old stone cross upon the moor.',
      sentence: 'He left them shortly after ten o’clock, playing cards round the dining-room table, in excellent health and spirits.',
      after: 'This morning, being an early riser, he walked in that direction before breakfast and was overtaken by the carriage of Dr. Richards, who explained that he had just been sent for on a most urgent call to Tredannick Wartha.',
    },

  },
  {
    id: 'devil-fire', storyId: 'devils-foot', category: 'physical', title: 'The sitting-room fire',
    description: 'A fire burned in the room where Brenda died and her brothers were found mentally incapacitated.',
    holmesDeduction: 'The fire could release the poison after Mortimer had left the house.',
    isRedHerring: false,
    context: {
      before: '“Why a fire?” he asked once.',
      sentence: '“Had they always a fire in this small room on a spring evening?”',
      after: 'Mortimer Tregennis explained that the night was cold and damp.',
    },

  },
  {
    id: 'devil-cards', storyId: 'devils-foot', category: 'physical', title: 'The abandoned card table',
    description: 'The three siblings are found seated at the table where they had been playing cards.',
    holmesDeduction: 'The attack overtook them where they sat rather than in an ordinary struggle.',
    isRedHerring: false,
    context: {
      before: 'I may explain, then, that our friend here spent last evening in the company of his two brothers, Owen and George, and of his sister Brenda, at their house of Tredannick Wartha, which is near the old stone cross upon the moor.',
      sentence: 'He left them shortly after ten o’clock, playing cards round the dining-room table, in excellent health and spirits.',
      after: 'This morning, being an early riser, he walked in that direction before breakfast and was overtaken by the carriage of Dr. Richards, who explained that he had just been sent for on a most urgent call to Tredannick Wartha.',
    },

  },
  {
    id: 'devil-window', storyId: 'devils-foot', category: 'circumstantial', title: 'The figure at the window',
    description: 'Mortimer suggests a movement outside the window may explain the attack.',
    holmesDeduction: 'The suggestion directs suspicion outside while the poison was already in the room.',
    isRedHerring: true,
    context: {
      before: 'Anyone who had the design to alarm these people would be compelled to place his very face against the glass before he could be seen.',
      sentence: 'There is a three-foot flower-border outside this window, but no indication of a footmark.',
      after: 'It is difficult to imagine, then, how an outsider could have made so terrible an impression upon the company, nor have we found any possible motive for so strange and elaborate an attempt.',
    },

  },
  {
    id: 'devil-sterndale', storyId: 'devils-foot', category: 'circumstantial', title: "Sterndale's sudden return",
    description: 'The explorer turns back from his journey after receiving news of the tragedy.',
    holmesDeduction: 'His attachment to Brenda supplies a motive for seeking revenge on Mortimer.',
    isRedHerring: false,
    context: {
      before: 'I may have commented upon my friend’s power of mental detachment, but never have I wondered at it more than upon that spring morning in Cornwall when for two hours he discoursed upon celts, arrowheads, and shards, as lightly as if no sinister mystery were waiting for his solution.',
      sentence: 'It was not until we had returned in the afternoon to our cottage that we found a visitor awaiting us, who soon brought our minds back to the matter in hand.',
      after: 'Neither of us needed to be told who that visitor was.',
    },

  },
  {
    id: 'devil-root', storyId: 'devils-foot', category: 'physical', title: 'The stolen devil’s-foot powder',
    description: 'Sterndale identifies the lamp residue as Radix pedis diaboli, a poison from his African collection that Tregennis stole.',
    holmesDeduction: 'The powder is a material toxin; its name does not indicate supernatural agency.',
    isRedHerring: false,
    context: {
      before: 'Dr. Sterndale drew from his pocket a paper packet and laid it upon the table.',
      sentence: 'On the outside was written “Radix pedis diaboli” with a red poison label beneath it.',
      after: 'He pushed it towards me.',
    },

  },
  {
    id: 'devil-experiment', storyId: 'devils-foot', category: 'physical', title: 'Holmes tests the lamp residue',
    description: 'Holmes heats a trace of the powder and experiences the same terrifying effects before Watson rescues him.',
    holmesDeduction: 'The experiment reproduces the victims’ symptoms and establishes the poisonous fumes as their cause.',
    isRedHerring: false,
    context: {
      before: '“Upon my word, Watson!” said Holmes at last with an unsteady voice, “I owe you both my thanks and an apology.',
      sentence: 'It was an unjustifiable experiment even for one’s self, and doubly so for a friend.',
      after: 'I am really very sorry.”',
    },

  },
];
