(() => {
  'use strict';

  /* =========================================================================
     DATA: BONUS TAB — D & G MINIMAL PAIRS (21 PAIRS / 42 WORDS)
     ========================================================================= */
  const DG_PAIRS = [
    { id: 'date-gate', position: 'beginning', core: true,  dWord: 'date', gWord: 'gate' },
    { id: 'down-gown', position: 'beginning', core: true,  dWord: 'down', gWord: 'gown' },
    { id: 'doe-go',    position: 'beginning', core: true,  dWord: 'doe',  gWord: 'go'   },
    { id: 'dig-gig',   position: 'beginning', core: true,  dWord: 'dig',  gWord: 'gig'  },
    { id: 'dot-got',   position: 'beginning', core: true,  dWord: 'dot',  gWord: 'got'  },
    { id: 'dust-gust', position: 'beginning', core: true,  dWord: 'dust', gWord: 'gust' },
    { id: 'deer-gear', position: 'beginning', core: false, dWord: 'deer', gWord: 'gear' },
    { id: 'dill-gill', position: 'beginning', core: false, dWord: 'dill', gWord: 'gill' },
    { id: 'dull-gull', position: 'beginning', core: false, dWord: 'dull', gWord: 'gull' },
    { id: 'dame-game', position: 'beginning', core: false, dWord: 'dame', gWord: 'game' },
    { id: 'daze-gaze', position: 'beginning', core: false, dWord: 'daze', gWord: 'gaze' },
    { id: 'bud-bug',   position: 'ending',    core: true,  dWord: 'bud',  gWord: 'bug'  },
    { id: 'mud-mug',   position: 'ending',    core: true,  dWord: 'mud',  gWord: 'mug'  },
    { id: 'bed-beg',   position: 'ending',    core: true,  dWord: 'bed',  gWord: 'beg'  },
    { id: 'lead-leg',  position: 'ending',    core: true,  dWord: 'lead', dSpoken: 'led', gWord: 'leg' },
    { id: 'rid-rig',   position: 'ending',    core: true,  dWord: 'rid',  gWord: 'rig'  },
    { id: 'bad-bag',   position: 'ending',    core: false, dWord: 'bad',  gWord: 'bag'  },
    { id: 'bid-big',   position: 'ending',    core: false, dWord: 'bid',  gWord: 'big'  },
    { id: 'did-dig',   position: 'ending',    core: false, dWord: 'did',  gWord: 'dig'  },
    { id: 'sad-sag',   position: 'ending',    core: false, dWord: 'sad',  gWord: 'sag'  },
    { id: 'dud-dug',   position: 'ending',    core: false, dWord: 'dud',  gWord: 'dug'  },
  ];

  const DG_ITEMS = DG_PAIRS.flatMap((pair) => [
    { word: pair.dWord, spokenText: pair.dSpoken || pair.dWord, sound: 'd', position: pair.position, core: pair.core, pairId: pair.id, pairLabel: `${pair.dWord} / ${pair.gWord}` },
    { word: pair.gWord, spokenText: pair.gSpoken || pair.gWord, sound: 'g', position: pair.position, core: pair.core, pairId: pair.id, pairLabel: `${pair.dWord} / ${pair.gWord}` },
  ]);

  /* =========================================================================
     DATA: TAB 1 — PHONICS, BLENDING & LETTER CONTRAST
     ========================================================================= */
  const LTF_ITEMS = [
    { key: 'l', display: 'l', word: 'leaf',    spoken: 'leaf'    },
    { key: 'l', display: 'l', word: 'lamp',    spoken: 'lamp'    },
    { key: 'l', display: 'l', word: 'lion',    spoken: 'lion'    },
    { key: 'l', display: 'l', word: 'lake',    spoken: 'lake'    },
    { key: 'l', display: 'l', word: 'lemon',   spoken: 'lemon'   },
    { key: 'l', display: 'l', word: 'ladder',  spoken: 'ladder'  },
    { key: 't', display: 't', word: 'top',     spoken: 'top'     },
    { key: 't', display: 't', word: 'tent',    spoken: 'tent'    },
    { key: 't', display: 't', word: 'turtle',  spoken: 'turtle'  },
    { key: 't', display: 't', word: 'tiger',   spoken: 'tiger'   },
    { key: 't', display: 't', word: 'train',   spoken: 'train'   },
    { key: 't', display: 't', word: 'table',   spoken: 'table'   },
    { key: 'f', display: 'f', word: 'fish',    spoken: 'fish'    },
    { key: 'f', display: 'f', word: 'fan',     spoken: 'fan'     },
    { key: 'f', display: 'f', word: 'frog',    spoken: 'frog'    },
    { key: 'f', display: 'f', word: 'feather', spoken: 'feather', anchor: { known: 'weather', html: '<span class="anchor-part">f</span> + <span class="anchor-known">eather</span> (like weather) = <strong>feather</strong>' } },
    { key: 'f', display: 'f', word: 'fox',     spoken: 'fox'     },
    { key: 'f', display: 'f', word: 'flower',  spoken: 'flower'  },
  ];

  // th vs. f Minimal Pairs
  const THF_ITEMS = [
    { key: 'th', display: 'three',   word: 'three',   spoken: 'three',   anchor: { html: '<span class="anchor-part">th</span> + <span class="anchor-known">ree</span> (like tree) = <strong>three</strong>' } },
    { key: 'f',  display: 'free',    word: 'free',    spoken: 'free' },
    { key: 'th', display: 'thin',    word: 'thin',    spoken: 'thin' },
    { key: 'f',  display: 'fin',     word: 'fin',     spoken: 'fin' },
    { key: 'th', display: 'thought', word: 'thought', spoken: 'thought', anchor: { html: '<span class="anchor-part">th</span> + <span class="anchor-known">ought</span> (like bought) = <strong>thought</strong>' } },
    { key: 'f',  display: 'fought',  word: 'fought',  spoken: 'fought' },
    { key: 'th', display: 'bath',    word: 'bath',    spoken: 'bath' },
    { key: 'f',  display: 'laugh',   word: 'laugh',   spoken: 'laugh',   anchor: { html: '<span class="anchor-part">l</span> + <span class="anchor-known">augh (/f/)</span> = <strong>laugh</strong>' } },
    { key: 'th', display: 'mouth',   word: 'mouth',   spoken: 'mouth',   anchor: { html: '<span class="anchor-part">m</span> + <span class="anchor-known">out</span> + <span class="anchor-part">h</span> = <strong>mouth</strong>' } },
    { key: 's',  display: 'mouse',   word: 'mouse',   spoken: 'mouse' },
  ];

  // L-sound Isolation
  const LISO_ITEMS = [
    { key: 'l', display: 'l',    word: 'l',    spoken: 'lll' },
    { key: 'l', display: 'la',   word: 'la',   spoken: 'la' },
    { key: 'l', display: 'lee',  word: 'lee',  spoken: 'lee' },
    { key: 'l', display: 'leaf', word: 'leaf', spoken: 'leaf' },
    { key: 'l', display: 'lion', word: 'lion', spoken: 'lion' },
    { key: 'l', display: 'lamp', word: 'lamp', spoken: 'lamp' },
    { key: 'l', display: 'ball', word: 'ball', spoken: 'ball' },
    { key: 'l', display: 'bell', word: 'bell', spoken: 'bell' },
  ];

  // r vs. l Minimal Pairs (Korean ㄹ transfer)
  const RL_ITEMS = [
    { key: 'r', display: 'right', word: 'right', spoken: 'right' },
    { key: 'l', display: 'light', word: 'light', spoken: 'light' },
    { key: 'r', display: 'rock',  word: 'rock',  spoken: 'rock'  },
    { key: 'l', display: 'lock',  word: 'lock',  spoken: 'lock'  },
    { key: 'r', display: 'pray',  word: 'pray',  spoken: 'pray'  },
    { key: 'l', display: 'play',  word: 'play',  spoken: 'play'  },
    { key: 'r', display: 'grass', word: 'grass', spoken: 'grass' },
    { key: 'l', display: 'glass', word: 'glass', spoken: 'glass' },
    { key: 'r', display: 'road',  word: 'road',  spoken: 'road'  },
    { key: 'l', display: 'load',  word: 'load',  spoken: 'load'  },
  ];

  // p/f & b/v Contrasts
  const PFBV_ITEMS = [
    { key: 'p', display: 'pan',   word: 'pan',   spoken: 'pan',   group: 'pf' },
    { key: 'f', display: 'fan',   word: 'fan',   spoken: 'fan',   group: 'pf' },
    { key: 'p', display: 'pine',  word: 'pine',  spoken: 'pine',  group: 'pf' },
    { key: 'f', display: 'fine',  word: 'fine',  spoken: 'fine',  group: 'pf' },
    { key: 'b', display: 'berry', word: 'berry', spoken: 'berry', group: 'bv' },
    { key: 'v', display: 'very',  word: 'very',  spoken: 'very',  group: 'bv' },
    { key: 'b', display: 'boat',  word: 'boat',  spoken: 'boat',  group: 'bv' },
    { key: 'v', display: 'vote',  word: 'vote',  spoken: 'vote',  group: 'bv' },
    { key: 'b', display: 'best',  word: 'best',  spoken: 'best',  group: 'bv' },
    { key: 'v', display: 'vest',  word: 'vest',  spoken: 'vest',  group: 'bv' },
  ];

  // Short vs. Long Vowels
  const VOWEL_ITEMS = [
    { key: 'long',  display: 'sheep', word: 'sheep', spoken: 'sheep' },
    { key: 'short', display: 'ship',  word: 'ship',  spoken: 'ship'  },
    { key: 'long',  display: 'seat',  word: 'seat',  spoken: 'seat'  },
    { key: 'short', display: 'sit',   word: 'sit',   spoken: 'sit'   },
    { key: 'long',  display: 'beat',  word: 'beat',  spoken: 'beat'  },
    { key: 'short', display: 'bit',   word: 'bit',   spoken: 'bit'   },
    { key: 'long',  display: 'bad',   word: 'bad',   spoken: 'bad'   },
    { key: 'short', display: 'bed',   word: 'bed',   spoken: 'bed'   },
    { key: 'long',  display: 'pan',   word: 'pan',   spoken: 'pan'   },
    { key: 'short', display: 'pen',   word: 'pen',   spoken: 'pen'   },
  ];

  // Crisp Ending Consonants ("No Extra -eu Vowel")
  const ENDING_ITEMS = [
    { key: 'clean', display: 'fast', word: 'fast', spoken: 'fast', endPart: 'st' },
    { key: 'clean', display: 'desk', word: 'desk', spoken: 'desk', endPart: 'sk' },
    { key: 'clean', display: 'milk', word: 'milk', spoken: 'milk', endPart: 'lk' },
    { key: 'clean', display: 'cold', word: 'cold', spoken: 'cold', endPart: 'ld' },
    { key: 'clean', display: 'jump', word: 'jump', spoken: 'jump', endPart: 'mp' },
    { key: 'clean', display: 'lamp', word: 'lamp', spoken: 'lamp', endPart: 'mp' },
    { key: 'clean', display: 'hand', word: 'hand', spoken: 'hand', endPart: 'nd' },
    { key: 'clean', display: 'belt', word: 'belt', spoken: 'belt', endPart: 'lt' },
  ];

  // Silent Letters (Grade 1 high-frequency words)
  const SILENT_ITEMS = [
    { key: 'k',  word: 'know',  spoken: 'know',  html: '<span class="silent-letter">k</span>now',  silentName: 'silent k' },
    { key: 'k',  word: 'knee',  spoken: 'knee',  html: '<span class="silent-letter">k</span>nee',  silentName: 'silent k' },
    { key: 'w',  word: 'write', spoken: 'write', html: '<span class="silent-letter">w</span>rite', silentName: 'silent w' },
    { key: 'w',  word: 'wrap',  spoken: 'wrap',  html: '<span class="silent-letter">w</span>rap',  silentName: 'silent w' },
    { key: 'gh', word: 'light', spoken: 'light', html: 'li<span class="silent-letter">gh</span>t', silentName: 'silent gh' },
    { key: 'gh', word: 'night', spoken: 'night', html: 'ni<span class="silent-letter">gh</span>t', silentName: 'silent gh' },
    { key: 'b',  word: 'climb', spoken: 'climb', html: 'clim<span class="silent-letter">b</span>', silentName: 'silent b' },
    { key: 'b',  word: 'thumb', spoken: 'thumb', html: 'thum<span class="silent-letter">b</span>', silentName: 'silent b' },
  ];

  // Elkonin Sound Boxes (Orthographic Mapping: 1 box = 1 phoneme)
  const ELKONIN_WORDS = [
    { word: 'fish',  boxes: ['f', 'i', 'sh'] },
    { word: 'sheep', boxes: ['sh', 'ee', 'p'] },
    { word: 'boat',  boxes: ['b', 'oa', 't'] },
    { word: 'rain',  boxes: ['r', 'ai', 'n'] },
    { word: 'duck',  boxes: ['d', 'u', 'ck'] },
    { word: 'ship',  boxes: ['sh', 'i', 'p'] },
    { word: 'frog',  boxes: ['f', 'r', 'o', 'g'] },
    { word: 'stop',  boxes: ['s', 't', 'o', 'p'] },
  ];

  // Heart Words (Opaque English Tricky Parts)
  const HEART_WORDS = [
    { word: 'said',   parts: [{ t: 's' }, { t: 'ai', heart: true }, { t: 'd' }], tip: 'Remember "ai" by heart—here it says /e/ like bed!' },
    { word: 'was',    parts: [{ t: 'w' }, { t: 'a', heart: true }, { t: 's' }],  tip: 'Remember "a" by heart—here it says /uh/!' },
    { word: 'they',   parts: [{ t: 'th' }, { t: 'ey', heart: true }],            tip: 'Remember "ey" by heart—here it says long A!' },
    { word: 'what',   parts: [{ t: 'wh' }, { t: 'a', heart: true }, { t: 't' }], tip: 'Remember "a" by heart—here it says /uh/!' },
    { word: 'could',  parts: [{ t: 'c' }, { t: 'oul', heart: true }, { t: 'd' }], tip: 'Remember "oul" by heart—the "l" is silent!' },
    { word: 'friend', parts: [{ t: 'fr' }, { t: 'ie', heart: true }, { t: 'nd' }], tip: 'Remember "ie" by heart—it says short /e/!' },
    { word: 'come',   parts: [{ t: 'c' }, { t: 'o', heart: true }, { t: 'me' }], tip: 'Remember "o" by heart—it says /uh/!' },
    { word: 'have',   parts: [{ t: 'h' }, { t: 'a' }, { t: 'v' }, { t: 'e', heart: true }], tip: 'Silent "e" stays quiet—the "a" stays short!' },
  ];

  // No-Pause Beginning Consonant Glue Blends
  const GLUE_BLENDS = [
    { word: 'play',  onset: 'pl', rime: 'ay',  tip: 'Glue "p" and "l" tightly—say "play", NOT "peu-lay"!' },
    { word: 'frog',  onset: 'fr', rime: 'og',  tip: 'Glue "f" and "r" smoothly—say "frog", NOT "feu-rog"!' },
    { word: 'stop',  onset: 'st', rime: 'op',  tip: 'Slide straight from "s" into "t"—say "stop"!' },
    { word: 'train', onset: 'tr', rime: 'ain', tip: 'Glue "t" and "r" tightly—say "train"!' },
    { word: 'blue',  onset: 'bl', rime: 'ue',  tip: 'Glue "b" and "l" together—say "blue"!' },
    { word: 'green', onset: 'gr', rime: 'een', tip: 'Glue "g" and "r" smoothly—say "green"!' },
    { word: 'smile', onset: 'sm', rime: 'ile', tip: 'Slide "s" straight into "m"—say "smile"!' },
    { word: 'clap',  onset: 'cl', rime: 'ap',  tip: 'Glue "c" and "l" tightly—say "clap"!' },
  ];

  // Magic-E Transformer Pairs
  const MAGICE_PAIRS = [
    { base: 'cap',  magic: 'cape', pre: 'c', v: 'a', post: 'p' },
    { base: 'kit',  magic: 'kite', pre: 'k', v: 'i', post: 't' },
    { base: 'hop',  magic: 'hope', pre: 'h', v: 'o', post: 'p' },
    { base: 'cub',  magic: 'cube', pre: 'c', v: 'u', post: 'b' },
    { base: 'tap',  magic: 'tape', pre: 't', v: 'a', post: 'p' },
    { base: 'pin',  magic: 'pine', pre: 'p', v: 'i', post: 'n' },
  ];

  // Kilpatrick Phoneme Switcher / Word Ladders
  const WORD_LADDERS = [
    {
      steps: [
        { word: 'cat',  clue: 'Start word: "cat"' },
        { word: 'hat',  clue: 'Switch /c/ to /h/ → "hat"' },
        { word: 'hot',  clue: 'Switch /a/ to /o/ → "hot"' },
        { word: 'hop',  clue: 'Switch /t/ to /p/ → "hop"' },
        { word: 'shop', clue: 'Switch /h/ to /sh/ → "shop"' },
      ],
    },
    {
      steps: [
        { word: 'big', clue: 'Start word: "big"' },
        { word: 'bug', clue: 'Switch /i/ to /u/ → "bug"' },
        { word: 'rug', clue: 'Switch /b/ to /r/ → "rug"' },
        { word: 'run', clue: 'Switch /g/ to /n/ → "run"' },
        { word: 'sun', clue: 'Switch /r/ to /s/ → "sun"' },
      ],
    },
    {
      steps: [
        { word: 'pan', clue: 'Start word: "pan"' },
        { word: 'pin', clue: 'Switch /a/ to /i/ → "pin"' },
        { word: 'fin', clue: 'Switch /p/ to /f/ → "fin"' },
        { word: 'fit', clue: 'Switch /n/ to /t/ → "fit"' },
        { word: 'sit', clue: 'Switch /f/ to /s/ → "sit"' },
      ],
    },
  ];

  // Bossy-R Vowels (ar, or, er/ir/ur)
  const BOSSYR_ITEMS = [
    { key: 'ar', display: 'car',  word: 'car',  spoken: 'car'  },
    { key: 'ar', display: 'star', word: 'star', spoken: 'star' },
    { key: 'or', display: 'fork', word: 'fork', spoken: 'fork' },
    { key: 'or', display: 'corn', word: 'corn', spoken: 'corn' },
    { key: 'er', display: 'bird', word: 'bird', spoken: 'bird' },
    { key: 'er', display: 'her',  word: 'her',  spoken: 'her'  },
    { key: 'er', display: 'surf', word: 'surf', spoken: 'surf' },
    { key: 'er', display: 'turn', word: 'turn', spoken: 'turn' },
  ];

  // Rhyme & Word Families (Grade 1)
  const RHYME_ITEMS = [
    { key: 'lake', word: 'cake', spoken: 'cake', options: [{ key: 'lake', letter: 'lake', cue: '-ake family', example: '🌊' }, { key: 'lock', letter: 'lock', cue: '-ock family', example: '🔒' }, { key: 'cat', letter: 'cat', cue: '-at family', example: '🐱' }] },
    { key: 'hat',  word: 'cat',  spoken: 'cat',  options: [{ key: 'hat',  letter: 'hat',  cue: '-at family',  example: '🧢' }, { key: 'hot',  letter: 'hot',  cue: '-ot family',  example: '🔥' }, { key: 'cup', letter: 'cup', cue: '-up family', example: '☕' }] },
    { key: 'dog',  word: 'frog', spoken: 'frog', options: [{ key: 'dog',  letter: 'dog',  cue: '-og family',  example: '🐶' }, { key: 'fish', letter: 'fish', cue: '-ish family', example: '🐟' }, { key: 'dig', letter: 'dig', cue: '-ig family', example: '⛏️' }] },
    { key: 'run',  word: 'sun',  spoken: 'sun',  options: [{ key: 'run',  letter: 'run',  cue: '-un family',  example: '🏃' }, { key: 'sit',  letter: 'sit',  cue: '-it family',  example: '🪑' }, { key: 'sad', letter: 'sad', cue: '-ad family', example: '😢' }] },
    { key: 'mop',  word: 'hop',  spoken: 'hop',  options: [{ key: 'mop',  letter: 'mop',  cue: '-op family',  example: '🧹' }, { key: 'map',  letter: 'map',  cue: '-ap family',  example: '🗺️' }, { key: 'mud', letter: 'mud', cue: '-ud family', example: '🟤' }] },
    { key: 'ring', word: 'king', spoken: 'king', options: [{ key: 'ring', letter: 'ring', cue: '-ing family', example: '💍' }, { key: 'rug',  letter: 'rug',  cue: '-ug family',  example: '🧶' }, { key: 'red', letter: 'red', cue: '-ed family', example: '🔴' }] },
  ];

  // Sentence Builder (English SVO Word Order)
  const BUILDER_SENTENCES = [
    { emoji: '🐸', sentence: 'The small frog jumped.',   words: ['The', 'small', 'frog', 'jumped.'] },
    { emoji: '🐶', sentence: 'My dog likes red balls.',  words: ['My', 'dog', 'likes', 'red', 'balls.'] },
    { emoji: '👧', sentence: 'Mina ate a sweet apple.',  words: ['Mina', 'ate', 'a', 'sweet', 'apple.'] },
    { emoji: '🚆', sentence: 'The fast train went home.', words: ['The', 'fast', 'train', 'went', 'home.'] },
    { emoji: '☀️', sentence: 'We play at the park.',     words: ['We', 'play', 'at', 'the', 'park.'] },
  ];

  // Forward Chaining Blender (Continuous Sound)
  const BLEND_WORDS = [
    {
      word: 'shield',
      steps: [
        { tiles: ['sh'],           spoken: 'shhh',   caption: 'Start with a smooth, stretched "shhh".' },
        { tiles: ['sh', 'ie'],     spoken: 'she',    caption: 'Slide right into "she" without stopping!' },
        { tiles: ['sh', 'ie', 'ld'], spoken: 'shield', caption: 'Connect the ending smoothly: "shield"!' },
      ],
      anchorHtml: '<span class="anchor-known">she</span> + <span class="anchor-part">ld</span> = <strong>shield</strong>',
    },
    {
      word: 'sat',
      steps: [
        { tiles: ['s'],           spoken: 'ssss',  caption: 'Stretch the smooth "ssss" sound.' },
        { tiles: ['s', 'a'],      spoken: 'saaa',  caption: 'Slide straight into "saaa" with no pause.' },
        { tiles: ['s', 'a', 't'], spoken: 'sat',   caption: 'Connect the tap at the end: "sat"!' },
      ],
      anchorHtml: '<span class="anchor-part">s</span> + <span class="anchor-known">at</span> = <strong>sat</strong>',
    },
    {
      word: 'fin',
      steps: [
        { tiles: ['f'],           spoken: 'ffff',  caption: 'Start with gentle air: "ffff".' },
        { tiles: ['f', 'i'],      spoken: 'fiii',  caption: 'Keep the wave going into "fiii".' },
        { tiles: ['f', 'i', 'n'], spoken: 'fin',   caption: 'Slide smoothly into "fin"!' },
      ],
      anchorHtml: '<span class="anchor-part">f</span> + <span class="anchor-known">in</span> = <strong>fin</strong>',
    },
    {
      word: 'sun',
      steps: [
        { tiles: ['s'],           spoken: 'ssss',  caption: 'Start with a calm "ssss".' },
        { tiles: ['s', 'u'],      spoken: 'suuu',  caption: 'Keep connecting smoothly: "suuu".' },
        { tiles: ['s', 'u', 'n'], spoken: 'sun',   caption: 'Land smoothly on "sun"!' },
      ],
    },
    {
      word: 'lamp',
      steps: [
        { tiles: ['l'],            spoken: 'llll',  caption: 'Tongue tip up for a smooth "llll".' },
        { tiles: ['l', 'a'],       spoken: 'laaa',  caption: 'Connect right into "laaa".' },
        { tiles: ['l', 'a', 'mp'], spoken: 'lamp',  caption: 'Blend all the way through: "lamp"!' },
      ],
      anchorHtml: '<span class="anchor-part">l</span> + <span class="anchor-known">amp</span> (like camp) = <strong>lamp</strong>',
    },
    {
      word: 'mat',
      steps: [
        { tiles: ['m'],           spoken: 'mmmm',  caption: 'Hum a steady "mmmm".' },
        { tiles: ['m', 'a'],      spoken: 'maaa',  caption: 'Slide smoothly into "maaa".' },
        { tiles: ['m', 'a', 't'], spoken: 'mat',   caption: 'Finish smoothly: "mat"!' },
      ],
      anchorHtml: '<span class="anchor-part">m</span> + <span class="anchor-known">at</span> = <strong>mat</strong>',
    },
  ];

  const PHONICS_TIPS = {
    ltf:     ['Look closely at the tall letter shape first.', 'Listen to the sound before tapping a bin.', 'Take your time—calm eyes catch every detail.'],
    thf:     ['For "th", peek your tongue tip gently between your teeth.', 'For "f", rest your top teeth gently on your bottom lip.'],
    rl:      ['For /r/, curl your tongue back—do NOT touch the roof.', 'For /l/, touch your tongue tip up to the bump behind your top teeth.'],
    pfbv:    ['For /p/ and /b/, pop both lips together.', 'For /f/ and /v/, touch your top teeth gently on your bottom lip.'],
    vowels:  ['Listen for a stretched, smooth vowel vs. a quick, short vowel.', 'Notice how "sheep" stretches longer than "ship".'],
    endings: ['End crisply on the final consonant—no extra "-eu" sound at the end!', 'Tap the Clean Stop button when you say it with a crisp ending.'],
    silent:  ['Some English letters stay quiet (🤫) when we read the word aloud!', 'Tap which quiet letter is hiding in the word.'],
    boxes:   ['Tap each box as you hear each sound, then map the letters inside!', 'Remember: two letters that make ONE sound (like sh or ee) share one box.'],
    heart:   ['Sound out the regular letters, and remember the ❤️ part by heart!'],
    glue:    ['Glue the first two consonants tightly together—no extra "-eu" vowel!'],
    magice:  ['Silent "e" at the end jumps over and makes the vowel say its long name!'],
    ladder:  ['Listen closely—only ONE sound changes on each step up the ladder!'],
    bossyr:  ['Bossy "r" changes the vowel sound: ar (car), or (fork), and er/ir/ur (bird)!'],
    rhyme:   ['Listen to the ending sound—which word rhymes with the word you hear?'],
    liso:    ['Lift your tongue tip up to the bump behind your top teeth.', 'Keep your voice smooth and steady: "llll".'],
    blend:   ['Add one sound at a time from left to right.', 'Follow the wave line—do not stop between sounds!'],
  };

  /* =========================================================================
     DATA: TAB 2 — WORD FIXER, GRAMMAR & CAREFUL LISTENING
     ========================================================================= */
  const FIXER_SCENARIOS = [
    // Grammar Repair Cards (Double Comparatives & Double Past Tense)
    {
      id: 'grammar-stronger',
      category: 'grammar',
      tag: 'Grammar Repair',
      prompt: '"That hero is more stronger!"',
      spokenPrompt: 'That hero is more stronger!',
      target: 'stronger',
      artKey: 'star',
      choices: [
        { text: 'stronger', icon: '💪', correct: true },
        { text: 'most stronger', icon: '⬆️', correct: false },
        { text: 'more strong', icon: '🧱', correct: false },
      ],
    },
    {
      id: 'grammar-say',
      category: 'grammar',
      tag: 'Grammar Repair',
      prompt: '"What did it said?"',
      spokenPrompt: 'What did it said?',
      target: 'What did it say?',
      artKey: 'book',
      choices: [
        { text: 'What did it say?', icon: '💬', correct: true },
        { text: 'What did it saided?', icon: '❓', correct: false },
        { text: 'What do it said?', icon: '📖', correct: false },
      ],
    },
    {
      id: 'grammar-went',
      category: 'grammar',
      tag: 'Grammar Repair',
      prompt: '"He goed to the cave"',
      spokenPrompt: 'He goed to the cave',
      target: 'He went to the cave',
      artKey: 'cave',
      choices: [
        { text: 'He went to the cave', icon: '⛰️', correct: true },
        { text: 'He goed into cave', icon: '🚶', correct: false },
        { text: 'He going to the cave', icon: '🔦', correct: false },
      ],
    },

    // Auditory Highlighting & "Looked vs. Is" Detail Checks
    {
      id: 'detail-shrimp',
      category: 'detail',
      tag: 'Careful Listening (LOOK vs. IS)',
      prompt: 'Does the shrimp keychain LOOK real, or IS it real?',
      promptHtml: 'Does the shrimp keychain <span class="contrast-hi">LOOK</span> real, or <span class="contrast-hi">IS</span> it real?',
      spokenPrompt: 'Does the shrimp keychain LOOK real, or IS it real?',
      target: 'It only LOOKS real',
      artKey: 'shrimp',
      choices: [
        { text: 'It only LOOKS real (it is a toy keychain)', icon: '🍤', correct: true },
        { text: 'It IS a real live shrimp', icon: '🌊', correct: false },
      ],
    },
    {
      id: 'detail-shark',
      category: 'detail',
      tag: 'Careful Listening (LOOK vs. IS)',
      prompt: 'Does the toy shark LOOK scary, or IS it dangerous?',
      promptHtml: 'Does the toy shark <span class="contrast-hi">LOOK</span> scary, or <span class="contrast-hi">IS</span> it dangerous?',
      spokenPrompt: 'Does the toy shark LOOK scary, or IS it dangerous?',
      target: 'It only LOOKS scary',
      artKey: 'toy',
      choices: [
        { text: 'It only LOOKS scary', icon: '🦈', correct: true },
        { text: 'It IS dangerous in the room', icon: '⚠️', correct: false },
      ],
    },
    {
      id: 'detail-dragon',
      category: 'detail',
      tag: 'Careful Listening (LOOK vs. IS)',
      prompt: 'Does the cloud LOOK like a dragon, or IS it a real dragon?',
      promptHtml: 'Does the cloud <span class="contrast-hi">LOOK</span> like a dragon, or <span class="contrast-hi">IS</span> it a real dragon?',
      spokenPrompt: 'Does the cloud LOOK like a dragon, or IS it a real dragon?',
      target: 'It only LOOKS like a dragon',
      artKey: 'cloud',
      choices: [
        { text: 'It only LOOKS like a dragon', icon: '☁️', correct: true },
        { text: 'It IS a real fire dragon', icon: '🐉', correct: false },
      ],
    },
    {
      id: 'detail-done',
      category: 'detail',
      tag: 'Careful Listening (SAY vs. IS)',
      prompt: 'Did he SAY he was done, or IS he actually finished?',
      promptHtml: 'Did he <span class="contrast-hi">SAY</span> he was done, or <span class="contrast-hi">IS</span> he actually finished?',
      spokenPrompt: 'Did he SAY he was done, or IS he actually finished?',
      target: 'Check if he IS finished',
      artKey: 'puzzle',
      choices: [
        { text: 'Check if he IS finished', icon: '✅', correct: true },
        { text: 'He never said a word', icon: '🤐', correct: false },
      ],
    },

    // Existing Circumlocution & Feeling Matcher Cards (Preserved)
    {
      id: 'ads',
      category: 'grammar',
      tag: 'Exact Word',
      prompt: '"Get out the ads!"',
      spokenPrompt: 'Get out the ads!',
      target: 'Remove',
      artKey: 'ads',
      choices: [
        { text: 'Remove', icon: '🧹', correct: true },
        { text: 'Repeat', icon: '🔁', correct: false },
        { text: 'Remember', icon: '💭', correct: false },
      ],
    },
    {
      id: 'zombies',
      category: 'grammar',
      tag: 'Clearer Phrase',
      prompt: '"Zombies should end up at night"',
      spokenPrompt: 'Zombies should end up at night',
      target: 'Zombies come out at night',
      artKey: 'moon',
      choices: [
        { text: 'Zombies come out at night', icon: '🌙', correct: true },
        { text: 'Zombies take a nap at night', icon: '🛏️', correct: false },
        { text: 'Zombies eat lunch at noon', icon: '☀️', correct: false },
      ],
    },
    {
      id: 'breakable',
      category: 'grammar',
      tag: 'Exact Word',
      prompt: '"Can be brokable"',
      spokenPrompt: 'Can be brokable',
      target: 'Breakable',
      artKey: 'cup',
      choices: [
        { text: 'Breakable', icon: '🫖', correct: true },
        { text: 'Bendable', icon: '〰️', correct: false },
        { text: 'Buildable', icon: '🧱', correct: false },
      ],
    },
    {
      id: 'tricky-story',
      category: 'grammar',
      tag: 'Feeling Matcher',
      prompt: 'Saying "I hate it!" while smiling at a tricky story',
      spokenPrompt: 'Saying I hate it while smiling at a tricky story',
      target: 'It feels tricky right now',
      artKey: 'book',
      choices: [
        { text: 'It feels tricky right now', icon: '📖', correct: true },
        { text: 'This story is way too easy', icon: '✨', correct: false },
        { text: 'I am ready for bed', icon: '😴', correct: false },
      ],
    },
    {
      id: 'broken-toy',
      category: 'grammar',
      tag: 'Feeling Matcher',
      prompt: 'Saying "I don\'t get angry, I get sad" after breaking a toy',
      spokenPrompt: "Saying I don't get angry, I get sad after breaking a toy",
      target: 'Frustrated or mad about the broken toy',
      artKey: 'toy',
      choices: [
        { text: 'Frustrated or mad about the broken toy', icon: '🧩', correct: true },
        { text: 'Proud of cleaning up', icon: '🌟', correct: false },
        { text: 'Hungry for a snack', icon: '🍎', correct: false },
      ],
    },
    {
      id: 'toaster',
      category: 'grammar',
      tag: 'Exact Word',
      prompt: '"The thing that makes bread hot and crunchy"',
      spokenPrompt: 'The thing that makes bread hot and crunchy',
      target: 'Toaster',
      artKey: 'toaster',
      choices: [
        { text: 'Toaster', icon: '🍞', correct: true },
        { text: 'Freezer', icon: '❄️', correct: false },
        { text: 'Blanket', icon: '🛋️', correct: false },
      ],
    },
    {
      id: 'forgot',
      category: 'grammar',
      tag: 'Exact Word',
      prompt: '"I un-remembered where my backpack is"',
      spokenPrompt: 'I un-remembered where my backpack is',
      target: 'Forgot',
      artKey: 'backpack',
      choices: [
        { text: 'Forgot', icon: '🎒', correct: true },
        { text: 'Painted', icon: '🎨', correct: false },
        { text: 'Borrowed', icon: '🤝', correct: false },
      ],
    },

    // Suggestion 2: Natural English Swaps (Konglish -> Natural English), Articles, Plurals, Irregular Past & Prepositions
    {
      id: 'nat-light',
      category: 'natural',
      tag: 'Natural English Swap',
      prompt: '"Open the light, please!"',
      spokenPrompt: 'Open the light, please!',
      target: 'Turn on the light',
      artKey: 'star',
      choices: [
        { text: 'Turn on the light', icon: '💡', correct: true },
        { text: 'Open the lamp door', icon: '🚪', correct: false },
        { text: 'Push the light up', icon: '⬆️', correct: false },
      ],
    },
    {
      id: 'nat-tv',
      category: 'natural',
      tag: 'Natural English Swap',
      prompt: '"Close the TV now"',
      spokenPrompt: 'Close the TV now',
      target: 'Turn off the TV',
      artKey: 'ads',
      choices: [
        { text: 'Turn off the TV', icon: '📺', correct: true },
        { text: 'Shut the TV lid', icon: '📦', correct: false },
        { text: 'Hide the TV', icon: '🙈', correct: false },
      ],
    },
    {
      id: 'nat-medicine',
      category: 'natural',
      tag: 'Natural English Swap',
      prompt: '"I need to eat my medicine"',
      spokenPrompt: 'I need to eat my medicine',
      target: 'Take my medicine',
      artKey: 'cup',
      choices: [
        { text: 'Take my medicine', icon: '💊', correct: true },
        { text: 'Chew my medicine', icon: '🍽️', correct: false },
        { text: 'Cook my medicine', icon: '🍳', correct: false },
      ],
    },
    {
      id: 'nat-goodat',
      category: 'natural',
      tag: 'Natural English Swap',
      prompt: '"He plays the game very well!"',
      spokenPrompt: 'He plays the game very well!',
      target: 'He is good at the game',
      artKey: 'star',
      choices: [
        { text: 'He is good at the game', icon: '🎮', correct: true },
        { text: 'He is tall at the game', icon: '📏', correct: false },
        { text: 'He is fast of game', icon: '🏃', correct: false },
      ],
    },
    {
      id: 'gram-article-dog',
      category: 'grammar',
      tag: 'Articles (a / an / the)',
      prompt: '"I saw big dog at the park"',
      spokenPrompt: 'I saw big dog at the park',
      target: 'I saw a big dog',
      artKey: 'toy',
      choices: [
        { text: 'I saw a big dog', icon: '🐶', correct: true },
        { text: 'I saw big dog', icon: '❓', correct: false },
        { text: 'I saw an big dog', icon: '✏️', correct: false },
      ],
    },
    {
      id: 'gram-plural-cookies',
      category: 'grammar',
      tag: 'Plurals (-s)',
      prompt: '"I ate three cookie"',
      spokenPrompt: 'I ate three cookie',
      target: 'I ate three cookies',
      artKey: 'toaster',
      choices: [
        { text: 'I ate three cookies', icon: '🍪', correct: true },
        { text: 'I ate three cookie', icon: '1️⃣', correct: false },
        { text: 'I ate a cookies', icon: '❓', correct: false },
      ],
    },
    {
      id: 'gram-an-apple',
      category: 'grammar',
      tag: 'Articles (a vs. an)',
      prompt: '"I want a apple"',
      spokenPrompt: 'I want a apple',
      target: 'I want an apple',
      artKey: 'cup',
      choices: [
        { text: 'I want an apple', icon: '🍎', correct: true },
        { text: 'I want a apple', icon: '❓', correct: false },
        { text: 'I want apples one', icon: '1️⃣', correct: false },
      ],
    },
    {
      id: 'gram-bought',
      category: 'grammar',
      tag: 'Irregular Past Tense',
      prompt: '"He buyed a new game"',
      spokenPrompt: 'He buyed a new game',
      target: 'He bought a new game',
      artKey: 'toy',
      choices: [
        { text: 'He bought a new game', icon: '🛍️', correct: true },
        { text: 'He buyed a new game', icon: '❓', correct: false },
        { text: 'He buying a new game', icon: '⏳', correct: false },
      ],
    },
    {
      id: 'gram-did-go',
      category: 'grammar',
      tag: 'Did + Base Verb',
      prompt: '"Did you went to school?"',
      spokenPrompt: 'Did you went to school?',
      target: 'Did you go to school?',
      artKey: 'backpack',
      choices: [
        { text: 'Did you go to school?', icon: '🏫', correct: true },
        { text: 'Did you went to school?', icon: '❓', correct: false },
        { text: 'Did you going to school?', icon: '🚌', correct: false },
      ],
    },
    {
      id: 'gram-fell',
      category: 'grammar',
      tag: 'Irregular Past Tense',
      prompt: '"She falled down on the grass"',
      spokenPrompt: 'She falled down on the grass',
      target: 'She fell down',
      artKey: 'cloud',
      choices: [
        { text: 'She fell down', icon: '🌿', correct: true },
        { text: 'She falled down', icon: '❓', correct: false },
        { text: 'She falling down', icon: '⬇️', correct: false },
      ],
    },
    {
      id: 'prep-in-box',
      category: 'natural',
      tag: 'Prepositions (in / on / at)',
      prompt: 'The cat is inside the box: "The cat is on the box"',
      spokenPrompt: 'The cat is inside the box. Which sentence is right?',
      target: 'The cat is in the box',
      artKey: 'toy',
      choices: [
        { text: 'The cat is in the box', icon: '📦', correct: true },
        { text: 'The cat is on the box', icon: '⬆️', correct: false },
        { text: 'The cat is at the box', icon: '📍', correct: false },
      ],
    },
    {
      id: 'prep-on-desk',
      category: 'natural',
      tag: 'Prepositions (in / on / at)',
      prompt: 'The book is sitting on top of the desk: "The book is in the desk"',
      spokenPrompt: 'The book is sitting on top of the desk. Which sentence is right?',
      target: 'The book is on the desk',
      artKey: 'book',
      choices: [
        { text: 'The book is on the desk', icon: '📖', correct: true },
        { text: 'The book is in the desk', icon: '📦', correct: false },
        { text: 'The book is at the desk', icon: '📍', correct: false },
      ],
    },

    // Grade 1 Connectors (because / but / so / and)
    {
      id: 'conn-so',
      category: 'connect',
      tag: 'Idea Connector',
      prompt: '"It rained, ___ we stayed inside."',
      spokenPrompt: 'It rained, blank, we stayed inside.',
      target: 'It rained, so we stayed inside.',
      artKey: 'cloud',
      choices: [
        { text: 'so', icon: '➡️', correct: true },
        { text: 'because', icon: '❓', correct: false },
        { text: 'but', icon: '↔️', correct: false },
      ],
    },
    {
      id: 'conn-because',
      category: 'connect',
      tag: 'Idea Connector',
      prompt: '"We stayed inside ___ it rained."',
      spokenPrompt: 'We stayed inside, blank, it rained.',
      target: 'We stayed inside because it rained.',
      artKey: 'cloud',
      choices: [
        { text: 'because', icon: '💡', correct: true },
        { text: 'so', icon: '➡️', correct: false },
        { text: 'but', icon: '↔️', correct: false },
      ],
    },
    {
      id: 'conn-but',
      category: 'connect',
      tag: 'Idea Connector',
      prompt: '"I like dogs, ___ my sister likes cats."',
      spokenPrompt: 'I like dogs, blank, my sister likes cats.',
      target: 'I like dogs, but my sister likes cats.',
      artKey: 'toy',
      choices: [
        { text: 'but', icon: '↔️', correct: true },
        { text: 'because', icon: '💡', correct: false },
        { text: 'so', icon: '➡️', correct: false },
      ],
    },
    {
      id: 'conn-and',
      category: 'connect',
      tag: 'Idea Connector',
      prompt: '"I put on my shoes ___ walked outside."',
      spokenPrompt: 'I put on my shoes, blank, walked outside.',
      target: 'I put on my shoes and walked outside.',
      artKey: 'backpack',
      choices: [
        { text: 'and', icon: '➕', correct: true },
        { text: 'but', icon: '↔️', correct: false },
        { text: 'because', icon: '💡', correct: false },
      ],
    },

    // Grade 1 Ask for Help (Conversation Repair & Self-Advocacy)
    {
      id: 'help-slower',
      category: 'help',
      tag: 'Ask for Help',
      prompt: 'The teacher talked a little too fast. What can you say?',
      spokenPrompt: 'The teacher talked a little too fast. What can you say?',
      target: 'Can you say that slower, please?',
      artKey: 'star',
      choices: [
        { text: 'Can you say that slower, please?', icon: '🐢', correct: true },
        { text: 'I hate this!', icon: '😣', correct: false },
        { text: 'Run away!', icon: '🏃', correct: false },
      ],
    },
    {
      id: 'help-meaning',
      category: 'help',
      tag: 'Ask for Help',
      prompt: 'You see a brand-new word in your book. What can you ask?',
      spokenPrompt: 'You see a brand-new word in your book. What can you ask?',
      target: 'What does this word mean?',
      artKey: 'book',
      choices: [
        { text: 'What does this word mean?', icon: '💬', correct: true },
        { text: 'Close the whole book!', icon: '📕', correct: false },
        { text: 'I can never read!', icon: '🙅', correct: false },
      ],
    },
    {
      id: 'help-retry',
      category: 'help',
      tag: 'Ask for Help',
      prompt: 'You mixed up a word and want another turn. What can you say?',
      spokenPrompt: 'You mixed up a word and want another turn. What can you say?',
      target: 'Wait—let me try again!',
      artKey: 'star',
      choices: [
        { text: 'Wait—let me try again!', icon: '🔄', correct: true },
        { text: 'I give up forever!', icon: '😞', correct: false },
        { text: 'Never mind!', icon: '🙈', correct: false },
      ],
    },
    {
      id: 'help-hint',
      category: 'help',
      tag: 'Ask for Help',
      prompt: 'A question feels tricky right now. What can you ask Teacher Ezra?',
      spokenPrompt: 'A question feels tricky right now. What can you ask Teacher Ezra?',
      target: 'Can I have a little hint?',
      artKey: 'puzzle',
      choices: [
        { text: 'Can I have a little hint?', icon: '💡', correct: true },
        { text: 'This is so boring!', icon: '🥱', correct: false },
        { text: 'Don\'t help me!', icon: '🚫', correct: false },
      ],
    },

    // Grade 1 Look-Alike Homophones (see/sea, two/too, hear/here)
    {
      id: 'homo-see',
      category: 'homophone',
      tag: 'Look-Alike Words',
      prompt: '"I can ___ a big blue whale!"',
      spokenPrompt: 'I can see a big blue whale! Which word means using your eyes?',
      target: 'see',
      artKey: 'cloud',
      choices: [
        { text: 'see (use your eyes)', icon: '👀', correct: true },
        { text: 'sea (ocean water)', icon: '🌊', correct: false },
      ],
    },
    {
      id: 'homo-sea',
      category: 'homophone',
      tag: 'Look-Alike Words',
      prompt: '"The fish swims in the ___."',
      spokenPrompt: 'The fish swims in the sea. Which word means the ocean?',
      target: 'sea',
      artKey: 'shrimp',
      choices: [
        { text: 'sea (ocean water)', icon: '🌊', correct: true },
        { text: 'see (use your eyes)', icon: '👀', correct: false },
      ],
    },
    {
      id: 'homo-two',
      category: 'homophone',
      tag: 'Look-Alike Words',
      prompt: '"I have ___ red apples."',
      spokenPrompt: 'I have two red apples. Which word is the number 2?',
      target: 'two',
      artKey: 'cup',
      choices: [
        { text: 'two (number 2)', icon: '2️⃣', correct: true },
        { text: 'too (also)', icon: '🙋', correct: false },
      ],
    },
    {
      id: 'homo-too',
      category: 'homophone',
      tag: 'Look-Alike Words',
      prompt: '"Can I come ___?"',
      spokenPrompt: 'Can I come too? Which word means also?',
      target: 'too',
      artKey: 'star',
      choices: [
        { text: 'too (also / me too!)', icon: '🙋', correct: true },
        { text: 'two (number 2)', icon: '2️⃣', correct: false },
      ],
    },
    {
      id: 'homo-hear',
      category: 'homophone',
      tag: 'Look-Alike Words',
      prompt: '"Listen! Can you ___ the bird?"',
      spokenPrompt: 'Listen! Can you hear the bird? Which word has ear inside it?',
      target: 'hear',
      artKey: 'cloud',
      choices: [
        { text: 'hear (with your ear)', icon: '👂', correct: true },
        { text: 'here (in this spot)', icon: '📍', correct: false },
      ],
    },
    {
      id: 'homo-here',
      category: 'homophone',
      tag: 'Look-Alike Words',
      prompt: '"Come sit right ___!"',
      spokenPrompt: 'Come sit right here! Which word means in this place?',
      target: 'here',
      artKey: 'toy',
      choices: [
        { text: 'here (in this spot)', icon: '📍', correct: true },
        { text: 'hear (with your ear)', icon: '👂', correct: false },
      ],
    },

    // Grade 1 Morphological Word Parts (-ed, -s, un-, -er, -ing, -ful)
    {
      id: 'morph-jumped',
      category: 'morph',
      tag: 'Word Parts (-ed = Yesterday)',
      prompt: 'Yesterday, the frog did a jump. Add an ending: jump + ___',
      spokenPrompt: 'Yesterday, the frog did a jump. Which word means it happened yesterday?',
      target: 'jumped',
      artKey: 'star',
      choices: [
        { text: 'jumped (happened yesterday ⬅️)', icon: '🐸', correct: true },
        { text: 'jumping (happening now)', icon: '⏳', correct: false },
        { text: 'jumps (every day)', icon: '🔁', correct: false },
      ],
    },
    {
      id: 'morph-cats',
      category: 'morph',
      tag: 'Word Parts (-s = More Than One)',
      prompt: 'You see TWO cats, not just one! cat + ___',
      spokenPrompt: 'You see two cats, not just one. Which word means more than one?',
      target: 'cats',
      artKey: 'toy',
      choices: [
        { text: 'cats (more than one ✌️)', icon: '🐱', correct: true },
        { text: 'cat (only one)', icon: '1️⃣', correct: false },
        { text: 'catted', icon: '❓', correct: false },
      ],
    },
    {
      id: 'morph-unhappy',
      category: 'morph',
      tag: 'Word Parts (un- = Not)',
      prompt: 'Flip "happy" to mean NOT happy: ___ + happy',
      spokenPrompt: 'Flip happy to mean not happy. Which word means not happy?',
      target: 'unhappy',
      artKey: 'cloud',
      choices: [
        { text: 'unhappy (not happy)', icon: '🙁', correct: true },
        { text: 'rehappy', icon: '❓', correct: false },
        { text: 'happyful', icon: '❓', correct: false },
      ],
    },
    {
      id: 'morph-faster',
      category: 'morph',
      tag: 'Word Parts (-er = Compare Two)',
      prompt: 'The train is more fast than the bus. Fix it: fast + ___',
      spokenPrompt: 'The train is more fast than the bus. Which word is right?',
      target: 'faster',
      artKey: 'star',
      choices: [
        { text: 'faster (compare two)', icon: '🚆', correct: true },
        { text: 'more faster', icon: '❌', correct: false },
        { text: 'fasted', icon: '❓', correct: false },
      ],
    },
    {
      id: 'morph-playing',
      category: 'morph',
      tag: 'Word Parts (-ing = Right Now)',
      prompt: 'Right now, she is in the middle of a game: play + ___',
      spokenPrompt: 'Right now, she is in the middle of a game. Which word means right now?',
      target: 'playing',
      artKey: 'toy',
      choices: [
        { text: 'playing (right now)', icon: '🎮', correct: true },
        { text: 'played (yesterday)', icon: '⬅️', correct: false },
        { text: 'unplay', icon: '❓', correct: false },
      ],
    },
    {
      id: 'morph-helpful',
      category: 'morph',
      tag: 'Word Parts (-ful = Full Of)',
      prompt: 'A friend who is full of help is: help + ___',
      spokenPrompt: 'A friend who is full of help is what?',
      target: 'helpful',
      artKey: 'star',
      choices: [
        { text: 'helpful (full of help)', icon: '🤝', correct: true },
        { text: 'unhelp', icon: '❓', correct: false },
        { text: 'helped', icon: '⬅️', correct: false },
      ],
    },

    // Grade 1 Pronoun Tracker (he / she / they / it)
    {
      id: 'pro-she',
      category: 'pronoun',
      tag: 'Pronoun Tracker',
      prompt: 'Mina dropped her pencil. ___ picked it up.',
      spokenPrompt: 'Mina dropped her pencil. Blank picked it up.',
      target: 'She picked it up.',
      artKey: 'book',
      choices: [
        { text: 'She', icon: '👧', correct: true },
        { text: 'He', icon: '👦', correct: false },
        { text: 'They', icon: '👫', correct: false },
      ],
    },
    {
      id: 'pro-he',
      category: 'pronoun',
      tag: 'Pronoun Tracker',
      prompt: 'Leo kicked the soccer ball. ___ scored a goal!',
      spokenPrompt: 'Leo kicked the soccer ball. Blank scored a goal!',
      target: 'He scored a goal!',
      artKey: 'star',
      choices: [
        { text: 'He', icon: '👦', correct: true },
        { text: 'She', icon: '👧', correct: false },
        { text: 'It', icon: '⚽', correct: false },
      ],
    },
    {
      id: 'pro-they',
      category: 'pronoun',
      tag: 'Pronoun Tracker',
      prompt: 'Sam and Mina ran fast. ___ won the race!',
      spokenPrompt: 'Sam and Mina ran fast. Blank won the race!',
      target: 'They won the race!',
      artKey: 'star',
      choices: [
        { text: 'They (more than one person)', icon: '👫', correct: true },
        { text: 'He (one boy)', icon: '👦', correct: false },
        { text: 'It (one thing)', icon: '📦', correct: false },
      ],
    },
    {
      id: 'pro-it',
      category: 'pronoun',
      tag: 'Pronoun Tracker',
      prompt: 'The puppy wagged its tail. ___ was very happy!',
      spokenPrompt: 'The puppy wagged its tail. Blank was very happy!',
      target: 'It was very happy!',
      artKey: 'toy',
      choices: [
        { text: 'It', icon: '🐶', correct: true },
        { text: 'They', icon: '👫', correct: false },
        { text: 'We', icon: '🙋', correct: false },
      ],
    },

    // Clue Detective (Grade 1 Reading Between the Lines / Inferencing)
    {
      id: 'inf-rain',
      category: 'infer',
      tag: 'Clue Detective',
      prompt: 'Sam put on his raincoat and grabbed an umbrella. What is the weather like?',
      spokenPrompt: 'Sam put on his raincoat and grabbed an umbrella. What is the weather like?',
      target: 'It is raining outside',
      artKey: 'cloud',
      choices: [
        { text: 'It is raining outside', icon: '🌧️', correct: true },
        { text: 'It is hot at the beach', icon: '🏖️', correct: false },
        { text: 'It is bedtime', icon: '🌙', correct: false },
      ],
    },
    {
      id: 'inf-birthday',
      category: 'infer',
      tag: 'Clue Detective',
      prompt: 'Mina blew out seven candles on a cake while everyone clapped. What day is it?',
      spokenPrompt: 'Mina blew out seven candles on a cake while everyone clapped. What day is it?',
      target: 'It is her birthday',
      artKey: 'star',
      choices: [
        { text: 'It is her birthday', icon: '🎂', correct: true },
        { text: 'She is at the dentist', icon: '🦷', correct: false },
        { text: 'She is taking a nap', icon: '😴', correct: false },
      ],
    },
    {
      id: 'inf-snow',
      category: 'infer',
      tag: 'Clue Detective',
      prompt: 'Leo shivered, put on mittens, and saw white flakes falling. What is the weather?',
      spokenPrompt: 'Leo shivered, put on mittens, and saw white flakes falling. What is the weather?',
      target: 'It is cold and snowy',
      artKey: 'cloud',
      choices: [
        { text: 'It is cold and snowy', icon: '❄️', correct: true },
        { text: 'It is a sunny summer day', icon: '☀️', correct: false },
        { text: 'He is swimming', icon: '🏊', correct: false },
      ],
    },
    {
      id: 'inf-puppy',
      category: 'infer',
      tag: 'Clue Detective',
      prompt: 'The puppy ran to its empty bowl and barked softly. What does it want?',
      spokenPrompt: 'The puppy ran to its empty bowl and barked softly. What does it want?',
      target: 'The puppy is hungry',
      artKey: 'toy',
      choices: [
        { text: 'The puppy is hungry', icon: '🦴', correct: true },
        { text: 'The puppy wants to read', icon: '📖', correct: false },
        { text: 'The puppy wants a hat', icon: '🧢', correct: false },
      ],
    },

    // What Would You Say? (Grade 1 Social Perspective-Taking)
    {
      id: 'soc-puzzle',
      category: 'social',
      tag: 'What Would You Say?',
      prompt: 'Your friend dropped their puzzle and looks upset. What could you say?',
      spokenPrompt: 'Your friend dropped their puzzle and looks upset. What could you say?',
      target: 'I can help you pick it up!',
      artKey: 'puzzle',
      choices: [
        { text: 'I can help you pick it up!', icon: '🤝', correct: true },
        { text: 'Ha ha, you dropped it!', icon: '🙅', correct: false },
        { text: 'Walk away quietly', icon: '🚶', correct: false },
      ],
    },
    {
      id: 'soc-lunch',
      category: 'social',
      tag: 'What Would You Say?',
      prompt: 'A new classmate is sitting alone at lunch. What could you say?',
      spokenPrompt: 'A new classmate is sitting alone at lunch. What could you say?',
      target: 'Do you want to sit with me?',
      artKey: 'star',
      choices: [
        { text: 'Do you want to sit with me?', icon: '😊', correct: true },
        { text: 'You cannot sit here!', icon: '🚫', correct: false },
        { text: 'Hide your lunchbox', icon: '📦', correct: false },
      ],
    },
    {
      id: 'soc-tower',
      category: 'social',
      tag: 'What Would You Say?',
      prompt: 'You accidentally bumped your friend\'s block tower. What could you say?',
      spokenPrompt: "You accidentally bumped your friend's block tower. What could you say?",
      target: "I'm sorry! Let's rebuild it together.",
      artKey: 'toy',
      choices: [
        { text: "I'm sorry! Let's rebuild it together.", icon: '🧱', correct: true },
        { text: 'It was not my fault!', icon: '🙅', correct: false },
        { text: 'Kick the other blocks', icon: '🚫', correct: false },
      ],
    },
    {
      id: 'soc-drawing',
      category: 'social',
      tag: 'What Would You Say?',
      prompt: 'Your friend drew a cool dragon picture and shows you. What could you say?',
      spokenPrompt: 'Your friend drew a cool dragon picture and shows you. What could you say?',
      target: 'I really like your dragon!',
      artKey: 'book',
      choices: [
        { text: 'I really like your dragon!', icon: '🎨', correct: true },
        { text: 'Mine is way better!', icon: '🙅', correct: false },
        { text: 'I do not care.', icon: '🚫', correct: false },
      ],
    },

    // WH-Questions Precision (Who / What / Where / When / Why)
    {
      id: 'wh-who',
      category: 'wh',
      tag: 'WH-Question: WHO',
      prompt: 'At noon, Mina ate pizza at the park. WHO ate the pizza?',
      promptHtml: 'At noon, Mina ate pizza at the park. <span class="contrast-hi">WHO</span> ate the pizza?',
      spokenPrompt: 'At noon, Mina ate pizza at the park. Who ate the pizza?',
      target: 'Mina',
      artKey: 'star',
      choices: [
        { text: 'Mina (a person)', icon: '👧', correct: true },
        { text: 'At the park (a place)', icon: '🌳', correct: false },
        { text: 'At noon (a time)', icon: '🕛', correct: false },
      ],
    },
    {
      id: 'wh-where',
      category: 'wh',
      tag: 'WH-Question: WHERE',
      prompt: 'At noon, Mina ate pizza at the park. WHERE did she eat?',
      promptHtml: 'At noon, Mina ate pizza at the park. <span class="contrast-hi">WHERE</span> did she eat?',
      spokenPrompt: 'At noon, Mina ate pizza at the park. Where did she eat?',
      target: 'At the park',
      artKey: 'cloud',
      choices: [
        { text: 'At the park (a place)', icon: '🌳', correct: true },
        { text: 'Pizza (a thing)', icon: '🍕', correct: false },
        { text: 'At noon (a time)', icon: '🕛', correct: false },
      ],
    },
    {
      id: 'wh-when',
      category: 'wh',
      tag: 'WH-Question: WHEN',
      prompt: 'After school, Leo rode his bike home. WHEN did he ride?',
      promptHtml: 'After school, Leo rode his bike home. <span class="contrast-hi">WHEN</span> did he ride?',
      spokenPrompt: 'After school, Leo rode his bike home. When did he ride?',
      target: 'After school',
      artKey: 'backpack',
      choices: [
        { text: 'After school (a time)', icon: '🕒', correct: true },
        { text: 'His bike (a thing)', icon: '🚲', correct: false },
        { text: 'Leo (a person)', icon: '👦', correct: false },
      ],
    },
    {
      id: 'wh-why',
      category: 'wh',
      tag: 'WH-Question: WHY',
      prompt: 'Sam wore boots because it was muddy. WHY did he wear boots?',
      promptHtml: 'Sam wore boots because it was muddy. <span class="contrast-hi">WHY</span> did he wear boots?',
      spokenPrompt: 'Sam wore boots because it was muddy. Why did he wear boots?',
      target: 'Because it was muddy',
      artKey: 'cloud',
      choices: [
        { text: 'Because it was muddy (a reason)', icon: '🥾', correct: true },
        { text: 'Sam (a person)', icon: '👦', correct: false },
        { text: 'Boots (a thing)', icon: '👞', correct: false },
      ],
    },

    // Word Shades & Opposites (Replacing "very, very..." with exact Grade 1 words)
    {
      id: 'shade-huge',
      category: 'shades',
      tag: 'Vivid Word Upgrade',
      prompt: '"That whale is very, very big!" — Pick one strong word:',
      spokenPrompt: 'That whale is very, very big! Pick one strong word.',
      target: 'huge',
      artKey: 'cloud',
      choices: [
        { text: 'huge', icon: '🐋', correct: true },
        { text: 'tiny', icon: '🐜', correct: false },
        { text: 'quiet', icon: '🤫', correct: false },
      ],
    },
    {
      id: 'shade-tiny',
      category: 'shades',
      tag: 'Vivid Word Upgrade',
      prompt: '"The little ant is very, very small!" — Pick one strong word:',
      spokenPrompt: 'The little ant is very, very small! Pick one strong word.',
      target: 'tiny',
      artKey: 'toy',
      choices: [
        { text: 'tiny', icon: '🐜', correct: true },
        { text: 'huge', icon: '🐘', correct: false },
        { text: 'loud', icon: '📢', correct: false },
      ],
    },
    {
      id: 'shade-whisper',
      category: 'shades',
      tag: 'Vivid Word Upgrade',
      prompt: '"Talk super quietly in the library!" — Pick one exact word:',
      spokenPrompt: 'Talk super quietly in the library! Pick one exact word.',
      target: 'whisper',
      artKey: 'book',
      choices: [
        { text: 'whisper', icon: '🤫', correct: true },
        { text: 'shout', icon: '📢', correct: false },
        { text: 'jump', icon: '🐸', correct: false },
      ],
    },
    {
      id: 'shade-freezing',
      category: 'shades',
      tag: 'Vivid Word Upgrade',
      prompt: '"The snow is very, very cold!" — Pick one strong word:',
      spokenPrompt: 'The snow is very, very cold! Pick one strong word.',
      target: 'freezing',
      artKey: 'cloud',
      choices: [
        { text: 'freezing', icon: '🥶', correct: true },
        { text: 'warm', icon: '☀️', correct: false },
        { text: 'fast', icon: '🚆', correct: false },
      ],
    },
  ];

  // 2-Person Mini-Dialogues (Reader's Theater: Teacher Ezra & Student)
  const MINI_DIALOGUES = [
    {
      title: 'At the Pet Shop',
      lines: [
        { role: 'Teacher Ezra', kind: 'teacher', text: 'Look over there! What animal do you see?' },
        { role: 'Student',      kind: 'student', text: 'I see a tiny green frog in the glass tank!' },
        { role: 'Teacher Ezra', kind: 'teacher', text: 'Is it jumping right now?' },
        { role: 'Student',      kind: 'student', text: 'Yes! It just hopped onto the big rock!' },
      ],
    },
    {
      title: 'The Missing Pencil',
      lines: [
        { role: 'Teacher Ezra', kind: 'teacher', text: 'Are you ready to write your story?' },
        { role: 'Student',      kind: 'student', text: 'Wait—I cannot find my yellow pencil.' },
        { role: 'Teacher Ezra', kind: 'teacher', text: 'Did you look inside your backpack?' },
        { role: 'Student',      kind: 'student', text: 'Oh! Here it is, right under my book!' },
      ],
    },
    {
      title: 'Rainy Day Plan',
      lines: [
        { role: 'Teacher Ezra', kind: 'teacher', text: 'Oh no, it started raining outside.' },
        { role: 'Student',      kind: 'student', text: 'That is okay! We can play inside instead.' },
        { role: 'Teacher Ezra', kind: 'teacher', text: 'What game do you want to play first?' },
        { role: 'Student',      kind: 'student', text: 'Let us build a huge castle with blocks!' },
      ],
    },
    {
      title: 'Asking for a Hint',
      lines: [
        { role: 'Teacher Ezra', kind: 'teacher', text: 'How does this puzzle feel right now?' },
        { role: 'Student',      kind: 'student', text: 'It feels a little tricky. Can I have a hint?' },
        { role: 'Teacher Ezra', kind: 'teacher', text: 'Of course! Try matching the blue corner piece.' },
        { role: 'Student',      kind: 'student', text: 'Aha! That fits! Thank you, Teacher Ezra!' },
      ],
    },
  ];

  // Semantic Word Maps (Grade 1 Vocabulary Depth)
  const WORD_MAPS = [
    {
      center: '🐸 Frog',
      word: 'frog',
      bubbles: [
        { q: 'What group?', a: 'An animal (amphibian)' },
        { q: 'Looks like?', a: 'Green, smooth skin, long back legs' },
        { q: 'Does what?', a: 'Hops, swims, and catches bugs' },
        { q: 'Where?', a: 'Near a pond or lily pad' },
      ],
    },
    {
      center: '🚆 Train',
      word: 'train',
      bubbles: [
        { q: 'What group?', a: 'A vehicle (transportation)' },
        { q: 'Looks like?', a: 'Long linked cars on metal tracks' },
        { q: 'Does what?', a: 'Carries people and zooms fast' },
        { q: 'Where?', a: 'At a train station or tunnel' },
      ],
    },
    {
      center: '🌧️ Rain',
      word: 'rain',
      bubbles: [
        { q: 'What group?', a: 'Weather' },
        { q: 'Looks like?', a: 'Wet drops falling from gray clouds' },
        { q: 'Does what?', a: 'Waters plants and makes puddles' },
        { q: 'Where?', a: 'Outside in the sky' },
      ],
    },
    {
      center: '🎒 Backpack',
      word: 'backpack',
      bubbles: [
        { q: 'What group?', a: 'A school bag' },
        { q: 'Looks like?', a: 'Two straps, pockets, and a zipper' },
        { q: 'Does what?', a: 'Holds books, pencils, and lunch' },
        { q: 'Where?', a: 'On your back at school' },
      ],
    },
  ];

  // 2-Step Listening & Following Directions
  const DIRECTION_CARDS = [
    {
      prompt: 'First tap the fish, then tap the star.',
      order: ['fish', 'star'],
      tiles: [
        { id: 'fish', emoji: '🐟', label: 'Fish' },
        { id: 'star', emoji: '⭐', label: 'Star' },
        { id: 'dog',  emoji: '🐶', label: 'Dog'  },
        { id: 'sun',  emoji: '☀️', label: 'Sun'  },
      ],
    },
    {
      prompt: 'First tap the sun, then tap the dog.',
      order: ['sun', 'dog'],
      tiles: [
        { id: 'fish', emoji: '🐟', label: 'Fish' },
        { id: 'star', emoji: '⭐', label: 'Star' },
        { id: 'dog',  emoji: '🐶', label: 'Dog'  },
        { id: 'sun',  emoji: '☀️', label: 'Sun'  },
      ],
    },
    {
      prompt: 'Before you tap the star, tap the dog.',
      order: ['dog', 'star'],
      tiles: [
        { id: 'fish', emoji: '🐟', label: 'Fish' },
        { id: 'star', emoji: '⭐', label: 'Star' },
        { id: 'dog',  emoji: '🐶', label: 'Dog'  },
        { id: 'sun',  emoji: '☀️', label: 'Sun'  },
      ],
    },
    {
      prompt: 'Tap the fish, and after that tap the sun.',
      order: ['fish', 'sun'],
      tiles: [
        { id: 'fish', emoji: '🐟', label: 'Fish' },
        { id: 'star', emoji: '⭐', label: 'Star' },
        { id: 'dog',  emoji: '🐶', label: 'Dog'  },
        { id: 'sun',  emoji: '☀️', label: 'Sun'  },
      ],
    },
    {
      prompt: 'Before you tap the fish, tap the star.',
      order: ['star', 'fish'],
      tiles: [
        { id: 'fish', emoji: '🐟', label: 'Fish' },
        { id: 'star', emoji: '⭐', label: 'Star' },
        { id: 'dog',  emoji: '🐶', label: 'Dog'  },
        { id: 'sun',  emoji: '☀️', label: 'Sun'  },
      ],
    },
  ];

  // Grade 1 Punctuation Voices (. ? !)
  const PUNCT_SENTENCES = [
    { stem: 'The dog ran' },
    { stem: 'We got a puppy' },
    { stem: 'It is snowing' },
    { stem: 'You found the key' },
  ];

  // Grade 1 Word Linking (Connected Speech)
  const LINKING_PHRASES = [
    { words: ['an', 'apple'],        spoken: 'an apple',     hint: 'Links smoothly like: "a-napple"' },
    { words: ['pick', 'it', 'up'],   spoken: 'pick it up',   hint: 'Links smoothly like: "pi-ki-tup"' },
    { words: ['turn', 'it', 'off'],  spoken: 'turn it off',  hint: 'Links smoothly like: "tur-ni-toff"' },
    { words: ['put', 'it', 'on'],    spoken: 'put it on',    hint: 'Links smoothly like: "pu-ti-ton"' },
    { words: ['look', 'at', 'it'],   spoken: 'look at it',   hint: 'Links smoothly like: "loo-ka-tit"' },
    { words: ['come', 'in'],         spoken: 'come in',      hint: 'Links smoothly like: "cu-min"' },
  ];

  // Grade 1 Voice Melody (Rising/Falling Pitch & Focus Stress)
  const MELODY_ITEMS = [
    {
      type: 'Rising Pitch ↗',
      curve: 'up',
      html: 'Are you ready? ↗',
      spoken: 'Are you ready?',
      hint: 'Yes/No question: let your voice go UP at the end!',
    },
    {
      type: 'Rising Pitch ↗',
      curve: 'up',
      html: 'Do you like dogs? ↗',
      spoken: 'Do you like dogs?',
      hint: 'Yes/No question: lift your voice UP on "dogs?"',
    },
    {
      type: 'Falling Pitch ↘',
      curve: 'down',
      html: 'Where is my dog? ↘',
      spoken: 'Where is my dog?',
      hint: 'WH-question: let your voice go smoothly DOWN at the end.',
    },
    {
      type: 'Falling Pitch ↘',
      curve: 'down',
      html: 'What is that? ↘',
      spoken: 'What is that?',
      hint: 'WH-question: drop your voice calmly DOWN on "that."',
    },
    {
      type: 'Focus Stress ⭐',
      curve: 'peak',
      html: 'I want the <span class="melody-focus">RED</span> ball.',
      spoken: 'I want the RED ball.',
      hint: 'Make the bright word RED louder and clearer!',
    },
    {
      type: 'Focus Stress ⭐',
      curve: 'peak',
      html: '<span class="melody-focus">HE</span> has my hat!',
      spoken: 'HE has my hat!',
      hint: 'Make the bright word HE stand out!',
    },
  ];

  /* =========================================================================
     DATA: TAB 4 — FLUENCY (PHRASE SCOOPING, SYLLABLES & MICRO-STORIES)
     ========================================================================= */
  const SCOOP_SENTENCES = [
    { phrases: ['The little fox', 'jumped over', 'the big log.'], spoken: 'The little fox jumped over the big log.' },
    { phrases: ['A calm bee', 'flew past', 'the bright flower.'], spoken: 'A calm bee flew past the bright flower.' },
    { phrases: ['My friend and I', 'walked home', 'after school.'], spoken: 'My friend and I walked home after school.' },
    { phrases: ['The fast train', 'zoomed through', 'the dark tunnel.'], spoken: 'The fast train zoomed through the dark tunnel.' },
    { phrases: ['She put on', 'her warm coat', 'in the rain.'], spoken: 'She put on her warm coat in the rain.' },
  ];

  const SYLLABLE_WORDS = [
    { word: 'dinosaur',    parts: ['di', 'no', 'saur'],        stress: 0 },
    { word: 'understand',  parts: ['un', 'der', 'stand'],      stress: 2 },
    { word: 'adventure',   parts: ['ad', 'ven', 'ture'],       stress: 1 },
    { word: 'important',   parts: ['im', 'por', 'tant'],       stress: 1 },
    { word: 'together',    parts: ['to', 'ge', 'ther'],        stress: 1 },
    { word: 'wonderful',   parts: ['won', 'der', 'ful'],       stress: 0 },
    { word: 'caterpillar', parts: ['ca', 'ter', 'pil', 'lar'], stress: 0 },
    { word: 'exciting',    parts: ['ex', 'ci', 'ting'],        stress: 1 },
  ];

  const MICRO_STORIES = [
    {
      title: 'The Plastic Spider',
      body: 'Leo found a fuzzy spider on his desk. It looked very real and had eight long legs. When he tapped it, he laughed because it was a plastic toy.',
      question: 'Was the spider a REAL bug, or did it only LOOK real?',
      choices: [
        { text: 'It only LOOKED real (it was plastic)', icon: '🕷️', correct: true },
        { text: 'It WAS a real bug that ran away', icon: '🏃', correct: false },
      ],
      feedback: 'Sharp reading! The last sentence explains it was a plastic toy.',
      retell: ['First, Leo found...', 'Next, it looked...', 'Finally, he tapped it and...'],
    },
    {
      title: 'The Lost Key',
      body: 'Mina checked her backpack for her house key, but it was not there. Next, she looked inside her coat pocket and found only a coin. Finally, she lifted the blue mat and spotted the shiny key.',
      question: 'WHERE did Mina actually find her key?',
      choices: [
        { text: 'Under the blue mat', icon: '🔑', correct: true },
        { text: 'Inside her backpack', icon: '🎒', correct: false },
      ],
      feedback: 'Great detail check! She checked the backpack first, and found it under the mat.',
      retell: ['First, Mina checked...', 'Next, she looked...', 'Finally, she lifted...'],
    },
    {
      title: 'The Rainy Recess',
      body: 'The class planned to play soccer on the field after lunch. Right before the bell rang, heavy rain started tapping on the windows. Everyone stayed inside and built a giant block castle instead.',
      question: 'What did the class ACTUALLY do at recess?',
      choices: [
        { text: 'Built a giant block castle inside', icon: '🏰', correct: true },
        { text: 'Played soccer in the rain', icon: '⚽', correct: false },
      ],
      feedback: 'Nice catch! They planned soccer, but they actually built a castle inside.',
      retell: ['First, the class planned...', 'Next, heavy rain started...', 'Finally, everyone stayed inside and...'],
    },
    {
      title: 'The Tallest Tower',
      body: 'Sam stacked twenty wooden blocks into a tall tower. He was very careful and did not rush. Then his puppy wagged its tail, bumped the table, and the whole tower tumbled down.',
      question: 'WHY did the tower fall down?',
      choices: [
        { text: 'The puppy bumped the table', icon: '🐶', correct: true },
        { text: 'Sam knocked it over on purpose', icon: '✋', correct: false },
      ],
      feedback: 'Awesome listening and reading! The puppy bumped the table.',
      retell: ['First, Sam stacked...', 'Next, his puppy wagged...', 'Finally, the tower...'],
    },
  ];

  const FIXER_TIPS = [
    'Read the speech bubble slowly before clicking.',
    'Watch for bold words like LOOK vs. IS.',
    'After matching, tell Teacher Ezra WHY you picked it!',
  ];

  /* =========================================================================
     DATA: TAB 3 — /z/ vs. /j/ MOUTH-PART TRANSFER & ARTICULATION
     ========================================================================= */
  const Z_ITEMS = {
    z:      { label: '/z/',    spoken: 'zzzz',   hint: 'Floating tongue behind teeth — continuous buzz', isIsolatedZ: true },
    zip:    { label: 'zip',    spoken: 'zip',    hint: '/z/ — smooth forward buzz into "zip"' },
    jump:   { label: 'jump',   spoken: 'jump',   hint: '/j/ — tongue taps roof first, then releases "jump"' },
    zoo:    { label: 'zoo',    spoken: 'zoo',    hint: '/z/ — smooth forward buzz into "zoo"' },
    June:   { label: 'June',   spoken: 'June',   hint: '/j/ — tongue taps roof first, then releases "June"' },
    buzz:   { label: 'buzz',   spoken: 'buzz',   hint: '/z/ — calm forward buzz at the end' },
    budge:  { label: 'budge',  spoken: 'budge',  hint: '/j/ — tongue touches roof at the end of "budge"' },
    zoom:   { label: 'zoom',   spoken: 'zoom',   hint: '/z/ — smooth forward buzz into "zoom"' },
    fizz:   { label: 'fizz',   spoken: 'fizz',   hint: '/z/ — calm forward buzz at the end' },
    zebra:  { label: 'zebra',  spoken: 'zebra',  hint: '/z/ — beginning buzz in "zebra"' },
    puzzle: { label: 'puzzle', spoken: 'puzzle', hint: '/z/ — middle buzz in "puzzle"' },
    cozy:   { label: 'cozy',   spoken: 'cozy',   hint: '/z/ — middle buzz in "cozy"' },
    cheese: { label: 'cheese', spoken: 'cheese', hint: '/z/ — ending buzz sound in "cheese"' },
  };

  const Z_TIPS = [
    'Keep a small space between your upper and lower jaw.',
    'For /z/, float your tongue tip forward behind your front teeth—do NOT touch them.',
    'For /j/, tap the roof of your mouth first, then pop the air out.',
    'Feel the difference: /z/ flows smoothly; /j/ taps and releases!',
  ];

  /* =========================================================================
     INLINE SVG ILLUSTRATIONS & SIDE-PROFILE MOUTH TRANSFER DIAGRAMS
     ========================================================================= */
  const SVGS = {
    duck: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="44" fill="#DBEAFE"/><ellipse cx="52" cy="64" rx="24" ry="16" fill="#FACC15"/><circle cx="44" cy="40" r="15" fill="#FDE047"/><path d="M24 41c-5 0-8 2-8 5s4 5 11 5h6v-10h-9z" fill="#F97316"/><circle cx="40" cy="36" r="3" fill="#1E293B"/></svg>`,
    goat: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="44" fill="#D1FAE5"/><path d="M36 28c-3-9 2-14 7-12-1 5 0 9 3 12M64 28c3-9-2-14-7-12 1 5 0 9-3 12" stroke="#B45309" stroke-width="5" stroke-linecap="round"/><rect x="31" y="28" width="38" height="42" rx="19" fill="#FFFBEB" stroke="#E2E8F0" stroke-width="2"/><circle cx="41" cy="45" r="3.2" fill="#1E293B"/><circle cx="59" cy="45" r="3.2" fill="#1E293B"/></svg>`,

    // Scenario Art
    ads: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><rect x="14" y="20" width="72" height="58" rx="10" fill="#FFF" stroke="#CBD5E1" stroke-width="3.5"/><rect x="24" y="34" width="52" height="32" rx="6" fill="#EEF2FF" stroke="#818CF8" stroke-width="3"/><text x="50" y="55" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="16" font-weight="700" fill="#4338CA">AD</text><circle cx="76" cy="34" r="10" fill="#0F766E"/><path d="M72 30l8 8M80 30l-8 8" stroke="#FFF" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    moon: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="40" fill="#EEF2FF"/><path d="M58 24a24 24 0 1 0 18 39 20 20 0 1 1-18-39z" fill="#F59E0B"/></svg>`,
    cup: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><path d="M68 42h8a9 9 0 0 1 0 18h-8" stroke="#0F766E" stroke-width="6" stroke-linecap="round"/><rect x="24" y="32" width="44" height="44" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="3.5"/><path d="M46 34l-5 14 7 6-4 14" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/></svg>`,
    book: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><path d="M18 30c12-4 24-2 32 5 8-7 20-9 32-5v44c-12-4-24-2-32 5-8-7-20-9-32-5V30z" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5"/><path d="M50 35v44" stroke="#D97706" stroke-width="3"/></svg>`,
    toy: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><rect x="18" y="36" width="28" height="36" rx="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="3.5"/><rect x="54" y="42" width="28" height="30" rx="8" fill="#E0E7FF" stroke="#4338CA" stroke-width="3.5" transform="rotate(10 68 57)"/></svg>`,
    toaster: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><rect x="28" y="20" width="44" height="24" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="3"/><rect x="16" y="38" width="68" height="42" rx="12" fill="#E2E8F0" stroke="#475569" stroke-width="3.5"/></svg>`,
    backpack: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><rect x="24" y="28" width="52" height="54" rx="14" fill="#99F6E4" stroke="#0F766E" stroke-width="3.5"/><rect x="34" y="54" width="32" height="20" rx="6" fill="#F0FDFA" stroke="#0F766E" stroke-width="3"/></svg>`,
    puzzle: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><rect x="22" y="22" width="56" height="56" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5"/><circle cx="50" cy="22" r="9" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5"/></svg>`,
    star: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="42" fill="#FEF3C7"/><text x="50" y="64" text-anchor="middle" font-size="44">💪</text></svg>`,
    cave: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="42" fill="#E2E8F0"/><text x="50" y="64" text-anchor="middle" font-size="44">⛰️</text></svg>`,
    shrimp: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="42" fill="#FFEDD5"/><text x="50" y="64" text-anchor="middle" font-size="44">🍤</text></svg>`,
    cloud: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="42" fill="#E0F2FE"/><text x="50" y="64" text-anchor="middle" font-size="44">☁️</text></svg>`,

    // Finger Cue
    fingerCue: `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="44" fill="#F0FDFA" stroke="#99F6E4" stroke-width="3"/><path d="M36 66V44a6 6 0 0 1 12 0v12" stroke="#0F766E" stroke-width="4" stroke-linecap="round" fill="#CCFBF1"/><path d="M48 54a5 5 0 0 1 10 0v6a5 5 0 0 1 10 0v8c0 10-7 16-16 16h-4c-9 0-14-6-14-14v-6" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round" fill="#CCFBF1"/><circle cx="42" cy="30" r="6" fill="#5EEAD4"/></svg>`,

    // Side-Profile Mouth Diagrams (/z/ Floating Tongue vs /j/ Roof Tap)
    mouthZ: (showStick) => `
      <svg class="mouth-svg" viewBox="0 0 200 140" fill="none">
        <!-- Upper palate / roof -->
        <path d="M25 46 Q95 16 150 42" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
        <!-- Upper front tooth -->
        <rect x="148" y="40" width="12" height="22" rx="4" fill="#FFF" stroke="#334155" stroke-width="3"/>
        <!-- Small jaw space indicator -->
        <line x1="168" y1="62" x2="168" y2="78" stroke="#0F766E" stroke-width="3" stroke-dasharray="3 2"/>
        <!-- Lower front tooth -->
        <rect x="148" y="78" width="12" height="22" rx="4" fill="#FFF" stroke="#334155" stroke-width="3"/>
        <!-- Lower jaw -->
        <path d="M25 108 Q95 118 150 100" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
        <!-- Floating Tongue Tip behind teeth (NOT touching) -->
        <path d="M30 92 Q90 66 135 64 Q142 64 139 74 Q100 94 30 98 Z" fill="#FDA4AF" stroke="#E11D48" stroke-width="3"/>
        <!-- Continuous forward airflow wave -->
        <path d="M138 56 Q154 50 168 56 T194 56" stroke="#0F766E" stroke-width="4" stroke-linecap="round"/>
        <path d="M142 69 Q158 63 172 69 T196 69" stroke="#14B8A6" stroke-width="3.5" stroke-linecap="round"/>
        ${showStick ? '<rect x="112" y="66" width="52" height="8" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="2"/>' : ''}
      </svg>`,

    mouthJ: `
      <svg class="mouth-svg" viewBox="0 0 200 140" fill="none">
        <!-- Upper palate / roof -->
        <path d="M25 46 Q95 16 150 42" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
        <!-- Upper front tooth -->
        <rect x="148" y="40" width="12" height="22" rx="4" fill="#FFF" stroke="#334155" stroke-width="3"/>
        <!-- Lower front tooth -->
        <rect x="148" y="82" width="12" height="22" rx="4" fill="#FFF" stroke="#334155" stroke-width="3"/>
        <!-- Lower jaw -->
        <path d="M25 110 Q95 120 150 104" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
        <!-- Tongue TOUCHING roof of mouth first -->
        <path d="M30 94 Q88 32 132 34 Q142 36 134 56 Q96 86 30 98 Z" fill="#FDA4AF" stroke="#E11D48" stroke-width="3"/>
        <!-- Contact dot on roof -->
        <circle cx="118" cy="31" r="6" fill="#4338CA"/>
        <!-- Release burst arrow -->
        <path d="M156 66 L186 66 M178 58 L188 66 L178 74" stroke="#4338CA" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
  };

  function getWordSvg(word) {
    if (SVGS[word]) return SVGS[word];
    const map = {
      date: '📅', gate: '🚪', down: '⬇️', gown: '👗', doe: '🦌', go: '🟢', dig: '⛏️', gig: '🎵',
      dot: '🔵', got: '🎁', dust: '☁️', gust: '💨', bud: '🌷', bug: '🐞', mud: '🟤', mug: '☕',
      bed: '🛏️', beg: '🐶', lead: '✏️', leg: '🦵', rid: '🗑️', rig: '🚛', deer: '🦌', gear: '⚙️',
      dill: '🌿', gill: '🐟', dull: '☁️', gull: '🕊️', dame: '👑', game: '🎲', daze: '💫', gaze: '👀',
      bad: '👎', bag: '🛍️', bid: '✋', big: '🐘', did: '✅', sad: '😢', sag: '〰️', dud: '🫧', dug: '🕳️',
    };
    const emoji = map[word] || '⭐';
    return `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none"><circle cx="50" cy="50" r="42" fill="#F3F1EA"/><text x="50" y="64" text-anchor="middle" font-size="44">${emoji}</text></svg>`;
  }

  /* =========================================================================
     UNIFIED STATE
     ========================================================================= */
  const state = {
    activeTab: 'sorter',
    lockedMode: 'unlocked',
    singleCardLock: false,
    proLookEnabled: false,
    globalRate: 0.8, // 0.8x slow default, 0.65x extra slow

    ttsEngine: localStorage.getItem('css_tts_engine_v2') || 'studio',
    openaiVoice: localStorage.getItem('css_openai_voice') || 'coral',
    openaiKey: localStorage.getItem('css_openai_key') || '',
    elevenVoice: localStorage.getItem('css_eleven_voice') || '21m00Tcm4TlvDq8ikWAM',
    elevenKey: localStorage.getItem('css_eleven_key') || '',
    selectedVoiceURI: '',
    sfxEnabled: true,

    // Sub-drill toggles
    drills: {
      ltf: true,
      thf: true,
      rl: true,
      pfbv: true,
      vowels: true,
      endings: true,
      silent: true,
      boxes: true,
      heart: true,
      glue: true,
      magice: true,
      ladder: true,
      bossyr: true,
      rhyme: true,
      liso: true,
      blend: true,
      grammar: true,
      natural: true,
      morph: true,
      pronoun: true,
      connect: true,
      help: true,
      homophone: true,
      infer: true,
      wh: true,
      shades: true,
      social: true,
      detail: true,
      zj: true,
    },

    // Tab 1 extra indices
    boxesIdx: 0,
    boxesStates: [],
    heartIdx: 0,
    glueIdx: 0,
    magicIdx: 0,
    magicActive: false,
    ladderIdx: 0,
    ladderStep: 0,

    // Tab 4: Fluency & Read
    fluencyMode: 'scoop',
    fluencyCount: 0,
    scoopIdx: 0,
    linkIdx: 0,
    melodyIdx: 0,
    punctIdx: 0,
    punctMark: '.',
    sylIdx: 0,
    sylSplit: false,
    storyIdx: 0,
    storySolved: false,
    wordmapIdx: 0,
    wordmapOpen: [false, false, false, false],
    dirIdx: 0,
    dirStep: 0,
    dlgIdx: 0,
    builderIdx: 0,
    builderPlaced: [],
    builderBankOrder: [],
    allMissed: new Set(),
    retellRecorder: null,
    retellChunks: [],
    retellBlobUrl: null,
    retellRecording: false,
    echoRecorder: null,
    echoChunks: [],
    echoBlobUrl: null,
    echoRecording: false,

    // Tab 1: Phonics & Blending
    phonicsMode: 'ltf', // 'ltf' | 'thf' | 'liso' | 'blend'
    phonicsTipIdx: 0,
    sorterPromptMode: 'sound',
    sorterDeck: [],
    sorterCurrent: null,
    sorterSolved: false,
    sorterCount: 0,
    blendWordIdx: 0,
    blendStepIdx: 0,

    // Tab 2: Word Fixer, Grammar & Listening
    fixerFilter: 'all', // 'all' | 'grammar' | 'detail'
    fixerTipIdx: 0,
    fixerIndex: 0,
    fixerChoiceCount: 3,
    fixerAuto3: true,
    fixerSolved: false,
    fixerCompletedSet: new Set(),
    beatRunToken: 0,

    // Tab 3: /z/ vs /j/
    zStage: 1,
    mouthView: 'z', // 'z' | 'j' | 'both'
    zBiteNote: false,
    zTipIdx: 0,
    zActiveKey: 'z',
    zAttempts: 0,
    zAutoCount: true,

    // Bonus Tab: D/G
    dgSubView: 'warmup',
    dgMode: 'beginning',
    dgBank: 'expanded',
    dgExtraSlow: false,
    dgAutoPlay: true,
    dgStars: 0,
    dgDeck: [],
    dgCurrent: null,
    dgSolved: false,
    dgMissedThisRound: false,
    dgPracticingMissed: false,
    dgMissedMap: new Map(),
    dgPraiseIdx: 0,
    dgNudgeIdx: 0,

    proLookTimer: null,
    eyeTrackToken: 0,
  };

  /* =========================================================================
     DOM REFERENCES
     ========================================================================= */
  const els = {
    confettiLayer: document.getElementById('confetti-layer'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    lockIndicator: document.getElementById('lock-indicator'),
    globalSpeedBtn: document.getElementById('global-speed-btn'),
    globalSpeedLabel: document.getElementById('global-speed-label'),
    globalStarCount: document.getElementById('global-star-count'),
    globalStickerTray: document.getElementById('global-sticker-tray'),
    openControlsBtn: document.getElementById('open-controls-btn'),
    missedBadge: document.getElementById('missed-badge'),

    panelDG: document.getElementById('panel-dg'),
    panelSorter: document.getElementById('panel-sorter'),
    panelFixer: document.getElementById('panel-fixer'),
    panelZLadder: document.getElementById('panel-zladder'),
    panelFluency: document.getElementById('panel-fluency'),
    phonicsMouthCue: document.getElementById('phonics-mouth-cue'),

    // Tab 4: Fluency
    fluencyCount: document.getElementById('fluency-count'),
    fluencyModePills: document.querySelectorAll('[data-fluency-mode]'),
    fluencyScoopView: document.getElementById('fluency-scoop-view'),
    fluencyLinkingView: document.getElementById('fluency-linking-view'),
    fluencyMelodyView: document.getElementById('fluency-melody-view'),
    fluencyPunctView: document.getElementById('fluency-punct-view'),
    fluencySyllableView: document.getElementById('fluency-syllable-view'),
    punctProgress: document.getElementById('punct-progress'),
    punctDisplay: document.getElementById('punct-display'),
    punctTip: document.getElementById('punct-tip'),
    punctBtns: document.querySelectorAll('[data-punct]'),
    punctNextBtn: document.getElementById('punct-next-btn'),
    fluencyStoryView: document.getElementById('fluency-story-view'),
    fluencyWordmapView: document.getElementById('fluency-wordmap-view'),
    fluencyDirectionsView: document.getElementById('fluency-directions-view'),
    fluencyDialogueView: document.getElementById('fluency-dialogue-view'),
    fluencyBuilderView: document.getElementById('fluency-builder-view'),
    builderProgress: document.getElementById('builder-progress'),
    builderEmoji: document.getElementById('builder-emoji'),
    builderTray: document.getElementById('builder-tray'),
    builderBank: document.getElementById('builder-bank'),
    builderFeedback: document.getElementById('builder-feedback'),
    builderFeedbackText: document.getElementById('builder-feedback-text'),
    builderNextBtn: document.getElementById('builder-next-btn'),
    builderHearBtn: document.getElementById('builder-hear-btn'),
    builderResetBtn: document.getElementById('builder-reset-btn'),
    allMissedBox: document.getElementById('all-missed-box'),
    allMissedList: document.getElementById('all-missed-list'),
    copyRecapBtn: document.getElementById('copy-recap-btn'),
    recapStatus: document.getElementById('recap-status'),
    drillRhymeToggle: document.getElementById('drill-rhyme-toggle'),
    dlgProgress: document.getElementById('dlg-progress'),
    dlgTitle: document.getElementById('dlg-title'),
    dlgLines: document.getElementById('dlg-lines'),
    dlgHearAllBtn: document.getElementById('dlg-hear-all-btn'),
    dlgNextBtn: document.getElementById('dlg-next-btn'),
    wordmapProgress: document.getElementById('wordmap-progress'),
    wordmapCenter: document.getElementById('wordmap-center'),
    wordmapGrid: document.getElementById('wordmap-grid'),
    wordmapRevealBtn: document.getElementById('wordmap-reveal-btn'),
    wordmapNextBtn: document.getElementById('wordmap-next-btn'),
    dirProgress: document.getElementById('dir-progress'),
    dirStepBadge: document.getElementById('dir-step-badge'),
    dirPromptText: document.getElementById('dir-prompt-text'),
    dirHearSlow: document.getElementById('dir-hear-slow'),
    dirHearBtn: document.getElementById('dir-hear-btn'),
    dirBoard: document.getElementById('dir-board'),
    dirFeedback: document.getElementById('dir-feedback'),
    dirFeedbackText: document.getElementById('dir-feedback-text'),
    dirNextBtn: document.getElementById('dir-next-btn'),
    linkingProgress: document.getElementById('linking-progress'),
    linkingDisplay: document.getElementById('linking-display'),
    linkingHint: document.getElementById('linking-hint'),
    linkingHearSlow: document.getElementById('linking-hear-slow'),
    linkingHearBtn: document.getElementById('linking-hear-btn'),
    linkingNextBtn: document.getElementById('linking-next-btn'),
    melodyProgress: document.getElementById('melody-progress'),
    melodyTypeBadge: document.getElementById('melody-type-badge'),
    melodyDisplay: document.getElementById('melody-display'),
    melodyCurveBox: document.getElementById('melody-curve-box'),
    melodyHint: document.getElementById('melody-hint'),
    melodyHearSlow: document.getElementById('melody-hear-slow'),
    melodyHearBtn: document.getElementById('melody-hear-btn'),
    melodyNextBtn: document.getElementById('melody-next-btn'),
    scoopProgress: document.getElementById('scoop-progress'),
    scoopPhraseRow: document.getElementById('scoop-phrase-row'),
    scoopHearSlow: document.getElementById('scoop-hear-slow'),
    scoopHearBtn: document.getElementById('scoop-hear-btn'),
    scoopNextBtn: document.getElementById('scoop-next-btn'),
    echoRecordBtn: document.getElementById('echo-record-btn'),
    echoPlayBtn: document.getElementById('echo-play-btn'),
    echoCompareBtn: document.getElementById('echo-compare-btn'),
    echoStatus: document.getElementById('echo-status'),
    syllableProgress: document.getElementById('syllable-progress'),
    syllableDisplay: document.getElementById('syllable-display'),
    syllableSplitBtn: document.getElementById('syllable-split-btn'),
    syllableHearSlow: document.getElementById('syllable-hear-slow'),
    syllableHearBtn: document.getElementById('syllable-hear-btn'),
    syllableNextBtn: document.getElementById('syllable-next-btn'),
    storyProgress: document.getElementById('story-progress'),
    storyReadBtn: document.getElementById('story-read-btn'),
    storyTitle: document.getElementById('story-title'),
    storyBody: document.getElementById('story-body'),
    storyProLook: document.getElementById('story-pro-look'),
    storyProFill: document.getElementById('story-pro-fill'),
    storyQuestion: document.getElementById('story-question'),
    storyChoices: document.getElementById('story-choices'),
    storyNudge: document.getElementById('story-nudge'),
    storyReveal: document.getElementById('story-reveal'),
    storyFeedback: document.getElementById('story-feedback'),
    storyRetellSteps: document.getElementById('story-retell-steps'),
    retellRecordBtn: document.getElementById('retell-record-btn'),
    retellPlayBtn: document.getElementById('retell-play-btn'),
    retellStatus: document.getElementById('retell-status'),
    storyNextBtn: document.getElementById('story-next-btn'),
    storyStarters: document.querySelectorAll('.story-starter'),

    // D/G
    dgWarmupToggleBtn: document.getElementById('dg-warmup-toggle-btn'),
    dgStarCount: document.getElementById('dg-star-count'),
    dgStickerTray: document.getElementById('dg-sticker-tray'),
    dgWarmupView: document.getElementById('dg-warmup-view'),
    dgGameView: document.getElementById('dg-game-view'),
    warmupDBtn: document.getElementById('warmup-d-btn'),
    warmupGBtn: document.getElementById('warmup-g-btn'),
    warmupDMascot: document.getElementById('warmup-d-mascot'),
    warmupGMascot: document.getElementById('warmup-g-mascot'),
    gameDMascot: document.getElementById('game-d-mascot'),
    gameGMascot: document.getElementById('game-g-mascot'),
    dgModePills: document.querySelectorAll('[data-dg-mode]'),
    dgStartBtn: document.getElementById('dg-start-btn'),
    dgModeBadge: document.getElementById('dg-mode-badge'),
    dgPositionCue: document.getElementById('dg-position-cue'),
    dgProLook: document.getElementById('dg-pro-look'),
    dgProFill: document.getElementById('dg-pro-fill'),
    dgListeningPanel: document.getElementById('dg-listening-panel'),
    dgListenBtn: document.getElementById('dg-listen-btn'),
    dgSlowBtn: document.getElementById('dg-slow-btn'),
    dgNudgeBanner: document.getElementById('dg-nudge-banner'),
    dgNudgeText: document.getElementById('dg-nudge-text'),
    dgRevealPanel: document.getElementById('dg-reveal-panel'),
    dgRevealPraise: document.getElementById('dg-reveal-praise'),
    dgRevealIllustration: document.getElementById('dg-reveal-illustration'),
    dgRevealWord: document.getElementById('dg-reveal-word'),
    dgRevealReplayBtn: document.getElementById('dg-reveal-replay-btn'),
    dgNextBtn: document.getElementById('dg-next-btn'),
    dgChoiceD: document.getElementById('dg-choice-d'),
    dgChoiceG: document.getElementById('dg-choice-g'),

    // Tab 1: Phonics & Blend
    sorterCount: document.getElementById('sorter-count'),
    phonicsSubdrillPills: document.querySelectorAll('[data-phonics-mode]'),
    phonicsChunkText: document.getElementById('phonics-chunk-text'),
    phonicsChunkNext: document.getElementById('phonics-chunk-next'),
    phonicsReadBtn: document.getElementById('phonics-read-btn'),
    phonicsProLook: document.getElementById('phonics-pro-look'),
    phonicsProFill: document.getElementById('phonics-pro-fill'),
    phonicsContrastView: document.getElementById('phonics-contrast-view'),
    phonicsBlendView: document.getElementById('phonics-blend-view'),
    phonicsBoxesView: document.getElementById('phonics-boxes-view'),
    phonicsHeartView: document.getElementById('phonics-heart-view'),
    phonicsGlueView: document.getElementById('phonics-glue-view'),
    phonicsMagicEView: document.getElementById('phonics-magice-view'),
    phonicsLadderView: document.getElementById('phonics-ladder-view'),
    magiceProgress: document.getElementById('magice-progress'),
    magiceDisplay: document.getElementById('magice-display'),
    magiceCaption: document.getElementById('magice-caption'),
    magiceToggleBtn: document.getElementById('magice-toggle-btn'),
    magiceHearBtn: document.getElementById('magice-hear-btn'),
    magiceNextBtn: document.getElementById('magice-next-btn'),
    ladderProgress: document.getElementById('ladder-progress'),
    ladderSteps: document.getElementById('ladder-steps'),
    ladderClue: document.getElementById('ladder-clue'),
    ladderHearBtn: document.getElementById('ladder-hear-btn'),
    ladderClimbBtn: document.getElementById('ladder-climb-btn'),
    ladderNextBtn: document.getElementById('ladder-next-btn'),
    boxesProgress: document.getElementById('boxes-progress'),
    elkoninRow: document.getElementById('elkonin-row'),
    boxesCaption: document.getElementById('boxes-caption'),
    boxesHearSlow: document.getElementById('boxes-hear-slow'),
    boxesHearBtn: document.getElementById('boxes-hear-btn'),
    boxesRevealBtn: document.getElementById('boxes-reveal-btn'),
    boxesNextBtn: document.getElementById('boxes-next-btn'),
    heartProgress: document.getElementById('heart-progress'),
    heartDisplay: document.getElementById('heart-display'),
    heartTip: document.getElementById('heart-tip'),
    heartHearSlow: document.getElementById('heart-hear-slow'),
    heartHearBtn: document.getElementById('heart-hear-btn'),
    heartNextBtn: document.getElementById('heart-next-btn'),
    glueProgress: document.getElementById('glue-progress'),
    glueDisplay: document.getElementById('glue-display'),
    glueTip: document.getElementById('glue-tip'),
    glueHearSlow: document.getElementById('glue-hear-slow'),
    glueHearBtn: document.getElementById('glue-hear-btn'),
    glueNextBtn: document.getElementById('glue-next-btn'),
    sorterGlyph: document.getElementById('sorter-target-glyph'),
    sorterSoundOnlyBadge: document.getElementById('sorter-sound-only-badge'),
    sorterPlaySlow: document.getElementById('sorter-play-slow'),
    sorterPlayNormal: document.getElementById('sorter-play-normal'),
    wordHelperBtn: document.getElementById('word-helper-btn'),
    wordHelperCard: document.getElementById('word-helper-card'),
    wordHelperContent: document.getElementById('word-helper-content'),
    sorterFeedback: document.getElementById('sorter-feedback'),
    sorterFeedbackText: document.getElementById('sorter-feedback-text'),
    sorterNextBtn: document.getElementById('sorter-next-btn'),
    sorterBins: document.getElementById('sorter-bins'),

    blendProgress: document.getElementById('blend-progress'),
    blendHelperBtn: document.getElementById('blend-helper-btn'),
    blendHelperCard: document.getElementById('blend-helper-card'),
    blendHelperContent: document.getElementById('blend-helper-content'),
    blendTiles: document.getElementById('blend-tiles'),
    blendStepCaption: document.getElementById('blend-step-caption'),
    blendHearBtn: document.getElementById('blend-hear-btn'),
    blendAddBtn: document.getElementById('blend-add-btn'),
    blendResetBtn: document.getElementById('blend-reset-btn'),
    blendNextWordBtn: document.getElementById('blend-next-word-btn'),

    // Tab 2: Word Fixer
    fixerNavPill: document.getElementById('fixer-nav-pill'),
    fixerPrevBtn: document.getElementById('fixer-prev-btn'),
    fixerNextNavBtn: document.getElementById('fixer-next-nav-btn'),
    fixerProgress: document.getElementById('fixer-progress'),
    fixerFilterPills: document.querySelectorAll('[data-fixer-filter]'),
    fixerChunkText: document.getElementById('fixer-chunk-text'),
    fixerChunkNext: document.getElementById('fixer-chunk-next'),
    fixerReadBtn: document.getElementById('fixer-read-btn'),
    fixerProLook: document.getElementById('fixer-pro-look'),
    fixerProFill: document.getElementById('fixer-pro-fill'),
    fixerIllustration: document.getElementById('fixer-illustration'),
    fixerContextTag: document.getElementById('fixer-context-tag'),
    fixerPromptText: document.getElementById('fixer-prompt-text'),
    fixerHearPromptBtn: document.getElementById('fixer-hear-prompt-btn'),
    fixerHearSlowBtn: document.getElementById('fixer-hear-slow-btn'),
    fixerChoices: document.getElementById('fixer-choices'),
    fixerNudge: document.getElementById('fixer-nudge'),
    fixerReveal: document.getElementById('fixer-reveal'),
    fixerTargetPhrase: document.getElementById('fixer-target-phrase'),
    beatDots: [document.getElementById('beat-1'), document.getElementById('beat-2'), document.getElementById('beat-3')],
    starterChips: document.querySelectorAll('.starter-chip'),
    fixerReplay3Btn: document.getElementById('fixer-replay3-btn'),
    fixerNextCardBtn: document.getElementById('fixer-next-card-btn'),

    // Tab 3: /z/ vs /j/
    zAttemptCount: document.getElementById('z-attempt-count'),
    zStagePills: document.querySelectorAll('[data-z-stage]'),
    mouthViewPills: document.querySelectorAll('[data-mouth-view]'),
    zStageVisual: document.getElementById('z-stage-visual'),
    zBiteNote: document.getElementById('z-bite-note'),
    zChunkText: document.getElementById('z-chunk-text'),
    zChunkNext: document.getElementById('z-chunk-next'),
    zjContrastStrip: document.getElementById('zj-contrast-strip'),
    zjPairBtns: document.querySelectorAll('[data-zj-pair]'),
    zActiveLabel: document.getElementById('z-active-label'),
    zActiveHint: document.getElementById('z-active-hint'),
    zPlay065: document.getElementById('z-play-065'),
    zPlay08: document.getElementById('z-play-08'),
    zLogAttemptBtn: document.getElementById('z-log-attempt-btn'),
    zWordChips: document.querySelectorAll('.z-word-chip'),

    // Teacher Drawer
    drawer: document.getElementById('teacher-drawer'),
    closeControlsBtn: document.getElementById('close-controls-btn'),
    proLookToggle: document.getElementById('pro-look-toggle'),
    globalRateSelect: document.getElementById('global-rate-select'),
    modeLockSelect: document.getElementById('mode-lock-select'),
    singleCardLockToggle: document.getElementById('single-card-lock-toggle'),
    drillLtfToggle: document.getElementById('drill-ltf-toggle'),
    drillThfToggle: document.getElementById('drill-thf-toggle'),
    drillRlToggle: document.getElementById('drill-rl-toggle'),
    drillPfbvToggle: document.getElementById('drill-pfbv-toggle'),
    drillVowelsToggle: document.getElementById('drill-vowels-toggle'),
    drillEndingsToggle: document.getElementById('drill-endings-toggle'),
    drillSilentToggle: document.getElementById('drill-silent-toggle'),
    drillBoxesToggle: document.getElementById('drill-boxes-toggle'),
    drillHeartToggle: document.getElementById('drill-heart-toggle'),
    drillGlueToggle: document.getElementById('drill-glue-toggle'),
    drillMagiceToggle: document.getElementById('drill-magice-toggle'),
    drillLadderToggle: document.getElementById('drill-ladder-toggle'),
    drillBossyrToggle: document.getElementById('drill-bossyr-toggle'),
    drillLisoToggle: document.getElementById('drill-liso-toggle'),
    drillBlendToggle: document.getElementById('drill-blend-toggle'),
    drillGrammarToggle: document.getElementById('drill-grammar-toggle'),
    drillNaturalToggle: document.getElementById('drill-natural-toggle'),
    drillMorphToggle: document.getElementById('drill-morph-toggle'),
    drillPronounToggle: document.getElementById('drill-pronoun-toggle'),
    drillConnectToggle: document.getElementById('drill-connect-toggle'),
    drillHelpToggle: document.getElementById('drill-help-toggle'),
    drillHomophoneToggle: document.getElementById('drill-homophone-toggle'),
    drillInferToggle: document.getElementById('drill-infer-toggle'),
    drillWhToggle: document.getElementById('drill-wh-toggle'),
    drillShadesToggle: document.getElementById('drill-shades-toggle'),
    drillSocialToggle: document.getElementById('drill-social-toggle'),
    focusPresetBtns: document.querySelectorAll('[data-focus-preset]'),
    drillDetailToggle: document.getElementById('drill-detail-toggle'),
    drillZjToggle: document.getElementById('drill-zj-toggle'),
    zBiteNoteToggle: document.getElementById('z-bite-note-toggle'),

    ttsEngineSelect: document.getElementById('tts-engine-select'),
    studioVoiceBox: document.getElementById('studio-voice-box'),
    testStudioBtn: document.getElementById('test-studio-btn'),
    browserVoiceBox: document.getElementById('browser-voice-box'),
    openaiVoiceBox: document.getElementById('openai-voice-box'),
    elevenVoiceBox: document.getElementById('eleven-voice-box'),
    openaiVoiceSelect: document.getElementById('openai-voice-select'),
    openaiApiKey: document.getElementById('openai-api-key'),
    testOpenaiBtn: document.getElementById('test-openai-btn'),
    elevenVoiceSelect: document.getElementById('eleven-voice-select'),
    elevenApiKey: document.getElementById('eleven-api-key'),
    testElevenBtn: document.getElementById('test-eleven-btn'),
    voiceSelect: document.getElementById('voice-select'),
    testVoiceBtn: document.getElementById('test-voice-btn'),
    sfxToggle: document.getElementById('sfx-toggle'),
    speechNote: document.getElementById('speech-note'),

    sorterPromptMode: document.getElementById('sorter-prompt-mode'),
    fixerChoiceCount: document.getElementById('fixer-choice-count'),
    fixerAuto3Toggle: document.getElementById('fixer-auto3-toggle'),
    drawerZStage: document.getElementById('drawer-z-stage'),
    zAutoCountToggle: document.getElementById('z-autocount-toggle'),
    drawerDGMode: document.getElementById('drawer-dg-mode'),
    drawerDGBank: document.getElementById('drawer-dg-bank'),
    drawerDGAutoplay: document.getElementById('drawer-dg-autoplay'),
    practiceMissedBtn: document.getElementById('practice-missed-btn'),
    dgMissedList: document.getElementById('dg-missed-list'),
    statDG: document.getElementById('stat-dg'),
    statSorted: document.getElementById('stat-sorted'),
    statFixed: document.getElementById('stat-fixed'),
    statZ: document.getElementById('stat-z'),
    resetAllBtn: document.getElementById('reset-all-btn'),
  };

  /* =========================================================================
     VOICE & AUDIO ENGINE (Studio Neural MP3 + OpenAI + ElevenLabs + Browser)
     ========================================================================= */
  const speechSupported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const NOVELTY_RE = /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|jester|junior|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|fred|kathy/i;
  let rankedVoices = [];
  let studioManifest = {};
  const neuralCache = new Map();
  let currentAudioEl = null;
  let audioCtx = null;

  async function loadStudioManifest() {
    try {
      const res = await fetch('audio_hd/manifest.json', { cache: 'no-cache' });
      if (res.ok) studioManifest = await res.json();
    } catch (_) {
      studioManifest = {};
    }
  }

  function loadVoices() {
    if (!speechSupported) return;
    const all = window.speechSynthesis.getVoices() || [];
    const english = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    const clean = english.filter((v) => !NOVELTY_RE.test(v.name || ''));
    rankedVoices = (clean.length ? clean : english).slice().sort((a, b) => {
      const sc = (v) => (/natural|neural|premium|enhanced|siri|google us/i.test(v.name) ? 50 : 0) + (v.lang === 'en-US' ? 15 : 0);
      return sc(b) - sc(a);
    });

    els.voiceSelect.innerHTML = '';
    if (!rankedVoices.length) {
      els.voiceSelect.innerHTML = '<option value="">System Default Voice</option>';
      return;
    }
    if (!state.selectedVoiceURI) state.selectedVoiceURI = rankedVoices[0].voiceURI;
    rankedVoices.forEach((v, i) => {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = `${i === 0 ? '★ ' : ''}${v.name} (${v.lang})`;
      if (v.voiceURI === state.selectedVoiceURI) opt.selected = true;
      els.voiceSelect.appendChild(opt);
    });
  }

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, delay, dur, type = 'sine', peak = 0.08) {
    if (!state.sfxEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(peak, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playSoftChime() {
    playTone(523.25, 0, 0.16, 'triangle', 0.09);
    playTone(659.25, 0.09, 0.22, 'sine', 0.09);
  }

  function playGentleNudge() {
    playTone(330, 0, 0.14, 'sine', 0.05);
    playTone(293.66, 0.1, 0.16, 'sine', 0.04);
  }

  function playCalmZSound(rate = 0.8, activeBtn = null) {
    return new Promise((resolve) => {
      if (activeBtn) activeBtn.classList.add('is-speaking');
      const ctx = getAudioCtx();
      const dur = rate <= 0.7 ? 1.3 : 0.95;
      if (!ctx) {
        setTimeout(() => { if (activeBtn) activeBtn.classList.remove('is-speaking'); resolve(); }, dur * 1000);
        return;
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(175, now);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420, now);
      const vg = ctx.createGain();
      vg.gain.setValueAtTime(0.001, now);
      vg.gain.linearRampToValueAtTime(0.08, now + 0.08);
      vg.gain.setValueAtTime(0.08, now + dur - 0.12);
      vg.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(lp).connect(vg).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);

      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(5200, now);
      bp.Q.setValueAtTime(2.6, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.055, now + 0.08);
      ng.gain.setValueAtTime(0.055, now + dur - 0.12);
      ng.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(bp).connect(ng).connect(ctx.destination);
      src.start(now);
      src.stop(now + dur + 0.02);

      setTimeout(() => { if (activeBtn) activeBtn.classList.remove('is-speaking'); resolve(); }, dur * 1000);
    });
  }

  function cancelSpeech() {
    state.beatRunToken += 1;
    state.eyeTrackToken += 1;
    if (currentAudioEl) {
      currentAudioEl.pause();
      currentAudioEl = null;
    }
    if (speechSupported) window.speechSynthesis.cancel();
  }

  function showSpeechNote(msg) {
    els.speechNote.hidden = !msg;
    els.speechNote.textContent = msg || '';
  }

  function playAudioUrl(url, rate = 1.0, activeBtn = null) {
    return new Promise((resolve, reject) => {
      if (currentAudioEl) { currentAudioEl.pause(); currentAudioEl = null; }
      const audio = new Audio(url);
      // Native 1.0x playback avoids metallic browser time-stretching distortion!
      audio.playbackRate = rate;
      currentAudioEl = audio;
      if (activeBtn) activeBtn.classList.add('is-speaking');
      const done = () => {
        if (activeBtn) activeBtn.classList.remove('is-speaking');
        if (currentAudioEl === audio) currentAudioEl = null;
      };
      audio.onended = () => { done(); resolve(); };
      audio.onerror = (e) => { done(); reject(e); };
      audio.play().catch((e) => { done(); reject(e); });
    });
  }

  async function fetchOpenAIAudio(text, rate) {
    const key = `openai|${state.openaiVoice}|${rate.toFixed(2)}|${text}`;
    if (neuralCache.has(key)) return neuralCache.get(key);
    const res = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${state.openaiKey.trim()}` },
      body: JSON.stringify({
        model: 'gpt-4o-mini-tts',
        voice: state.openaiVoice,
        input: text,
        instructions: 'Speak warmly, calmly, and clearly like a kind speech therapist.',
        speed: Math.max(0.65, Math.min(1.05, rate)),
        response_format: 'mp3',
      }),
    });
    if (!res.ok) throw new Error('OpenAI error');
    const url = URL.createObjectURL(await res.blob());
    neuralCache.set(key, url);
    return url;
  }

  async function fetchElevenAudio(text) {
    const key = `eleven|${state.elevenVoice}|${text}`;
    if (neuralCache.has(key)) return neuralCache.get(key);
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(state.elevenVoice)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'xi-api-key': state.elevenKey.trim(), Accept: 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: 'eleven_flash_v2_5', voice_settings: { stability: 0.62, similarity_boost: 0.78 } }),
    });
    if (!res.ok) throw new Error('ElevenLabs error');
    const url = URL.createObjectURL(await res.blob());
    neuralCache.set(key, url);
    return url;
  }

  function speakBrowserOnce(text, rate = state.globalRate, activeBtn = null) {
    return new Promise((resolve) => {
      if (activeBtn) activeBtn.classList.add('is-speaking');
      if (!speechSupported) {
        setTimeout(() => { if (activeBtn) activeBtn.classList.remove('is-speaking'); resolve(); }, 400);
        return;
      }
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'en-US';
      utt.rate = rate;
      utt.pitch = 1.0;
      const match = rankedVoices.find((v) => v.voiceURI === state.selectedVoiceURI);
      if (match) utt.voice = match;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        if (activeBtn) activeBtn.classList.remove('is-speaking');
        resolve();
      };
      utt.onend = finish;
      utt.onerror = finish;
      setTimeout(finish, 4500);
      window.speechSynthesis.speak(utt);
    });
  }

  async function speakOnce(text, rate = state.globalRate, activeBtn = null) {
    showSpeechNote('');
    if (state.ttsEngine === 'studio' && studioManifest[text]) {
      try {
        const entry = studioManifest[text];
        const url = typeof entry === 'string' ? entry : (rate <= 0.7 ? entry.slow : entry.norm);
        // Play at pure native 1.0x so there is ZERO browser time-stretch warble!
        await playAudioUrl(url, 1.0, activeBtn);
        return;
      } catch (_) {}
    } else if (state.ttsEngine === 'openai' && state.openaiKey.trim()) {
      try {
        const url = await fetchOpenAIAudio(text, rate);
        await playAudioUrl(url, 1.0, activeBtn);
        return;
      } catch (_) {
        showSpeechNote('OpenAI voice unavailable — using fallback.');
      }
    } else if (state.ttsEngine === 'elevenlabs' && state.elevenKey.trim()) {
      try {
        const url = await fetchElevenAudio(text);
        await playAudioUrl(url, rate, activeBtn);
        return;
      } catch (_) {
        showSpeechNote('ElevenLabs voice unavailable — using fallback.');
      }
    }
    return speakBrowserOnce(text, rate, activeBtn);
  }

  /* =========================================================================
     GLOBAL ACCOMMODATIONS: 3-SECOND PRO LOOK & EYE-TRACKING READER
     ========================================================================= */
  function startProLook(barEl, fillEl, targetsToLock) {
    clearTimeout(state.proLookTimer);
    if (!state.proLookEnabled) {
      barEl.hidden = true;
      targetsToLock.forEach((el) => el.classList.remove('pro-locked'));
      return;
    }

    barEl.hidden = false;
    fillEl.classList.remove('scanning');
    void fillEl.offsetWidth;
    targetsToLock.forEach((el) => el.classList.add('pro-locked'));
    fillEl.classList.add('scanning');

    state.proLookTimer = setTimeout(() => {
      targetsToLock.forEach((el) => el.classList.remove('pro-locked'));
      barEl.hidden = true;
    }, 3000);
  }

  async function eyeTrackReadElement(el, spokenText, btnEl) {
    const token = ++state.eyeTrackToken;
    btnEl.setAttribute('aria-pressed', 'true');
    const originalHtml = el.innerHTML;
    const plain = el.textContent.trim();
    const words = plain.split(/\s+/).filter(Boolean);

    el.innerHTML = words.map((w, i) => `<span class="eye-word" data-ew="${i}">${w}</span>`).join(' ');
    const spans = el.querySelectorAll('.eye-word');

    const stepMs = state.globalRate <= 0.7 ? 420 : 320;
    const sweepPromise = (async () => {
      for (let i = 0; i < spans.length; i++) {
        if (token !== state.eyeTrackToken) return;
        spans.forEach((s, idx) => s.classList.toggle('is-lit', idx === i));
        await new Promise((r) => setTimeout(r, stepMs));
      }
    })();

    await Promise.all([speakOnce(spokenText, state.globalRate, btnEl), sweepPromise]);
    if (token === state.eyeTrackToken) {
      el.innerHTML = originalHtml;
      btnEl.setAttribute('aria-pressed', 'false');
    }
  }

  function setGlobalRate(rate) {
    state.globalRate = Number(rate);
    const isExtra = state.globalRate <= 0.7;
    els.globalSpeedLabel.textContent = isExtra ? '0.65x' : '0.8x';
    els.globalRateSelect.value = String(state.globalRate);
    els.dgSlowBtn.setAttribute('aria-pressed', String(isExtra));
  }

  /* =========================================================================
     TAB SWITCHING, FOCUS LOCK & SUB-DRILL VISIBILITY
     ========================================================================= */
  function setActiveTab(tabName) {
    if (state.lockedMode !== 'unlocked' && tabName !== state.lockedMode) tabName = state.lockedMode;
    cancelSpeech();
    state.activeTab = tabName;
    els.tabBtns.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tabName)));
    els.panelDG.hidden = tabName !== 'dg';
    els.panelSorter.hidden = tabName !== 'sorter';
    els.panelFixer.hidden = tabName !== 'fixer';
    els.panelZLadder.hidden = tabName !== 'zladder';
    els.panelFluency.hidden = tabName !== 'fluency';
  }

  function applyFocusLock(val) {
    state.lockedMode = val;
    els.modeLockSelect.value = val;
    const locked = val !== 'unlocked';
    els.lockIndicator.hidden = !locked;
    els.tabBtns.forEach((b) => { b.hidden = locked ? b.dataset.tab !== val : false; });
    if (locked) setActiveTab(val);
  }

  function applySubDrillVisibility() {
    els.phonicsSubdrillPills.forEach((p) => {
      const m = p.dataset.phonicsMode;
      p.hidden = !state.drills[m];
    });
    if (!state.drills[state.phonicsMode]) {
      const firstEnabled = ['ltf', 'thf', 'rl', 'pfbv', 'vowels', 'endings', 'silent', 'boxes', 'heart', 'glue', 'magice', 'ladder', 'bossyr', 'liso', 'blend'].find((m) => state.drills[m]) || 'ltf';
      setPhonicsMode(firstEnabled);
    }

    els.fixerFilterPills.forEach((p) => {
      const f = p.dataset.fixerFilter;
      if (f === 'grammar') p.hidden = !state.drills.grammar;
      if (f === 'natural') p.hidden = !state.drills.natural;
      if (f === 'morph') p.hidden = !state.drills.morph;
      if (f === 'pronoun') p.hidden = !state.drills.pronoun;
      if (f === 'connect') p.hidden = !state.drills.connect;
      if (f === 'help') p.hidden = !state.drills.help;
      if (f === 'homophone') p.hidden = !state.drills.homophone;
      if (f === 'infer') p.hidden = !state.drills.infer;
      if (f === 'wh') p.hidden = !state.drills.wh;
      if (f === 'shades') p.hidden = !state.drills.shades;
      if (f === 'social') p.hidden = !state.drills.social;
      if (f === 'detail') p.hidden = !state.drills.detail;
    });
    els.zjContrastStrip.hidden = !state.drills.zj;
    els.zBiteNote.hidden = !state.zBiteNote;
    els.fixerNavPill.hidden = state.singleCardLock;
  }

  /* =========================================================================
     TAB 1: PHONICS, BLENDING & LETTER CONTRAST
     ========================================================================= */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function setPhonicsMode(mode) {
    state.phonicsMode = mode;
    state.phonicsTipIdx = 0;
    els.phonicsSubdrillPills.forEach((p) => p.setAttribute('aria-checked', String(p.dataset.phonicsMode === mode)));
    renderPhonicsTip();

    const specialViews = ['blend', 'boxes', 'heart', 'glue', 'magice', 'ladder'];
    const isSpecial = specialViews.includes(mode);
    els.phonicsContrastView.hidden = isSpecial;
    els.phonicsBlendView.hidden = mode !== 'blend';
    els.phonicsBoxesView.hidden = mode !== 'boxes';
    els.phonicsHeartView.hidden = mode !== 'heart';
    els.phonicsGlueView.hidden = mode !== 'glue';
    els.phonicsMagicEView.hidden = mode !== 'magice';
    els.phonicsLadderView.hidden = mode !== 'ladder';

    if (isSpecial) {
      els.phonicsProLook.hidden = true;
      if (mode === 'blend') renderBlendWord();
      else if (mode === 'boxes') initElkoninWord();
      else if (mode === 'heart') renderHeartWord();
      else if (mode === 'glue') renderGlueBlend();
      else if (mode === 'magice') renderMagicE();
      else if (mode === 'ladder') renderLadder();
    } else {
      state.sorterDeck = [];
      nextSorterItem();
    }
  }

  function renderMagicE() {
    const p = MAGICE_PAIRS[state.magicIdx];
    els.magiceProgress.textContent = `Pair ${state.magicIdx + 1} of ${MAGICE_PAIRS.length}`;
    els.magiceDisplay.innerHTML = state.magicActive
      ? `<span>${p.pre}</span><span class="magice-vowel is-long">${p.v}</span><span>${p.post}</span><span class="magice-e">e</span>`
      : `<span>${p.pre}</span><span class="magice-vowel">${p.v}</span><span>${p.post}</span>`;
    els.magiceCaption.textContent = state.magicActive
      ? `Magic "e" is silent! "${p.base}" becomes "${p.magic}" (long ${p.v.toUpperCase()})!`
      : `Short vowel word: "${p.base}". Tap Add Magic e to transform it!`;
    els.magiceToggleBtn.textContent = state.magicActive ? '↺ Remove Magic e' : '✨ Add Magic e';
  }

  function renderLadder() {
    const lad = WORD_LADDERS[state.ladderIdx];
    const step = lad.steps[state.ladderStep];
    els.ladderProgress.textContent = `Ladder ${state.ladderIdx + 1} of ${WORD_LADDERS.length}`;
    els.ladderSteps.innerHTML = lad.steps
      .slice(0, state.ladderStep + 1)
      .map((s, i) => `<span class="ladder-rung ${i === state.ladderStep ? 'is-current' : ''}">${s.word}</span>${i < state.ladderStep ? '<span class="ladder-arrow">→</span>' : ''}`)
      .join('');
    els.ladderClue.textContent = step.clue;
    els.ladderClimbBtn.hidden = state.ladderStep >= lad.steps.length - 1;
  }

  function initElkoninWord() {
    const item = ELKONIN_WORDS[state.boxesIdx];
    state.boxesStates = item.boxes.map(() => 0);
    renderElkonin();
  }

  function renderElkonin() {
    const item = ELKONIN_WORDS[state.boxesIdx];
    els.boxesProgress.textContent = `Word ${state.boxesIdx + 1} of ${ELKONIN_WORDS.length} (${item.boxes.length} sounds)`;
    els.elkoninRow.innerHTML = '';
    item.boxes.forEach((grapheme, idx) => {
      const st = state.boxesStates[idx] || 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `elkonin-box ${st === 1 ? 'is-counted' : ''} ${st === 2 ? 'is-mapped' : ''}`;
      btn.textContent = st === 0 ? '' : (st === 1 ? '●' : grapheme);
      btn.setAttribute('aria-label', `Sound box ${idx + 1}`);
      btn.addEventListener('click', () => {
        state.boxesStates[idx] = Math.min(2, (state.boxesStates[idx] || 0) + 1);
        playSoftChime();
        renderElkonin();
        if (state.boxesStates.every((v) => v === 2)) {
          els.boxesCaption.textContent = `Mapped! Slide across and read: "${item.word}"!`;
          speakOnce(item.word, state.globalRate);
        }
      });
      els.elkoninRow.appendChild(btn);
    });
    if (!state.boxesStates.every((v) => v === 2)) {
      els.boxesCaption.textContent = 'Tap each box once to count its sound (●), tap again to map its letters!';
    }
  }

  function renderHeartWord() {
    const item = HEART_WORDS[state.heartIdx];
    els.heartProgress.textContent = `Heart Word ${state.heartIdx + 1} of ${HEART_WORDS.length}`;
    els.heartDisplay.innerHTML = item.parts
      .map((p) => `<span class="heart-part ${p.heart ? 'is-tricky' : ''}">${p.heart ? '<span class="heart-icon">❤️</span>' : '<span class="heart-icon" style="visibility:hidden">❤️</span>'}<span>${p.t}</span></span>`)
      .join('');
    els.heartTip.textContent = item.tip;
  }

  function renderGlueBlend() {
    const item = GLUE_BLENDS[state.glueIdx];
    els.glueProgress.textContent = `Blend ${state.glueIdx + 1} of ${GLUE_BLENDS.length}`;
    els.glueDisplay.innerHTML = `<span class="glue-onset">${item.onset}</span><span class="glue-plus">+</span><span class="glue-rime">${item.rime}</span><span class="glue-plus">=</span><span class="glue-rime" style="background:var(--indigo-soft);color:var(--indigo);border-color:var(--indigo-border);">${item.word}</span>`;
    els.glueTip.textContent = item.tip;
  }

  function renderPhonicsTip() {
    const tips = PHONICS_TIPS[state.phonicsMode] || PHONICS_TIPS.ltf;
    els.phonicsChunkText.textContent = tips[state.phonicsTipIdx % tips.length];
  }

  function getPhonicsPool() {
    if (state.phonicsMode === 'thf') return THF_ITEMS;
    if (state.phonicsMode === 'rl') return RL_ITEMS;
    if (state.phonicsMode === 'pfbv') return PFBV_ITEMS;
    if (state.phonicsMode === 'vowels') return VOWEL_ITEMS;
    if (state.phonicsMode === 'endings') return ENDING_ITEMS;
    if (state.phonicsMode === 'silent') return SILENT_ITEMS;
    if (state.phonicsMode === 'bossyr') return BOSSYR_ITEMS;
    if (state.phonicsMode === 'rhyme') return RHYME_ITEMS;
    if (state.phonicsMode === 'liso') return LISO_ITEMS;
    return LTF_ITEMS;
  }

  function nextSorterItem() {
    if (!state.sorterDeck.length) state.sorterDeck = shuffle(getPhonicsPool());
    state.sorterCurrent = state.sorterDeck.shift();
    state.sorterSolved = false;
    renderSorter();
  }

  function renderSorter() {
    const item = state.sorterCurrent;
    if (!item) return;

    // Listening contrast drills hide the answer letter/spelling before answering!
    const isListeningQuiz = ['ltf', 'thf', 'rl', 'pfbv', 'vowels', 'bossyr', 'rhyme'].includes(state.phonicsMode);
    const visualOnly = state.sorterPromptMode === 'visual';

    if (state.phonicsMode === 'endings' && item.endPart) {
      els.sorterGlyph.hidden = false;
      els.sorterSoundOnlyBadge.hidden = true;
      const stem = item.word.slice(0, -item.endPart.length);
      els.sorterGlyph.innerHTML = `${stem}<span class="crisp-end-letter">${item.endPart}</span><span class="crisp-stop-dot" title="Clean Stop"></span>`;
    } else if (state.phonicsMode === 'silent') {
      // Show plain un-dimmed word BEFORE answering so the silent letter isn't given away!
      els.sorterGlyph.hidden = false;
      els.sorterSoundOnlyBadge.hidden = true;
      els.sorterGlyph.textContent = item.word;
    } else if (state.phonicsMode === 'liso') {
      els.sorterGlyph.hidden = false;
      els.sorterSoundOnlyBadge.hidden = true;
      els.sorterGlyph.textContent = item.display;
    } else if (isListeningQuiz && !visualOnly) {
      // Hide spelling & letter before answering so the student truly listens!
      els.sorterGlyph.hidden = true;
      els.sorterSoundOnlyBadge.hidden = false;
    } else {
      // Visual-shape-only mode (no audio)
      els.sorterGlyph.hidden = false;
      els.sorterSoundOnlyBadge.hidden = true;
      els.sorterGlyph.textContent = item.display;
    }

    // Show side-profile mouth cue for r vs. l
    if (state.phonicsMode === 'rl') {
      els.phonicsMouthCue.hidden = false;
      els.phonicsMouthCue.innerHTML = `
        <div class="mouth-card" style="flex:1;min-width:220px;">
          <h3 class="mouth-card-title is-j">/r/ Tongue Curled Back</h3>
          <p class="mouth-caption">Curl tongue gently back — do NOT touch the roof.</p>
        </div>
        <div class="mouth-card" style="flex:1;min-width:220px;">
          <h3 class="mouth-card-title">/l/ Tongue Tip UP</h3>
          <p class="mouth-caption">Touch tongue tip to the bump right behind top teeth.</p>
        </div>`;
    } else {
      els.phonicsMouthCue.hidden = true;
    }

    const showAudio = state.sorterPromptMode !== 'visual';
    els.sorterPlaySlow.hidden = !showAudio;
    els.sorterPlayNormal.hidden = !showAudio;

    // Known-word anchor bridge button
    if (item.anchor) {
      els.wordHelperBtn.hidden = false;
      els.wordHelperContent.innerHTML = item.anchor.html;
      els.wordHelperCard.hidden = true;
    } else {
      els.wordHelperBtn.hidden = true;
      els.wordHelperCard.hidden = true;
    }

    els.sorterFeedback.hidden = true;
    els.sorterFeedback.classList.remove('is-nudge');
    els.sorterNextBtn.hidden = true;

    // Render choice bins for current phonics mode
    let bins;
    if (state.phonicsMode === 'thf') {
      bins = [
        { key: 'th', letter: 'th', cue: 'tongue between teeth', example: 'three / bath', cls: 'bin-l' },
        { key: 'f',  letter: 'f',  cue: 'teeth on bottom lip',  example: 'free / laugh', cls: 'bin-f' },
        { key: 's',  letter: 's',  cue: 'smooth snake air',     example: 'mouse',        cls: 'bin-t' },
      ];
    } else if (state.phonicsMode === 'rl') {
      bins = [
        { key: 'r', letter: 'r', cue: 'tongue curled back (no touch)', example: 'right / rock', cls: 'bin-f' },
        { key: 'l', letter: 'l', cue: 'tongue tip UP behind teeth',    example: 'light / lock', cls: 'bin-l' },
      ];
    } else if (state.phonicsMode === 'pfbv') {
      bins = item.group === 'bv'
        ? [
            { key: 'b', letter: 'b', cue: 'both lips pop together',     example: 'berry / boat', cls: 'bin-l' },
            { key: 'v', letter: 'v', cue: 'top teeth on lip + buzz',    example: 'very / vote',  cls: 'bin-t' },
          ]
        : [
            { key: 'p', letter: 'p', cue: 'both lips pop with air',     example: 'pan / pine',   cls: 'bin-l' },
            { key: 'f', letter: 'f', cue: 'top teeth on bottom lip',    example: 'fan / fine',   cls: 'bin-f' },
          ];
    } else if (state.phonicsMode === 'vowels') {
      bins = [
        { key: 'long',  letter: 'Long',  cue: 'stretched / wide vowel', example: 'sheep / seat / bad', cls: 'bin-t' },
        { key: 'short', letter: 'Short', cue: 'quick / relaxed vowel',  example: 'ship / sit / bed',   cls: 'bin-f' },
      ];
    } else if (state.phonicsMode === 'endings') {
      bins = [
        { key: 'clean', letter: '● Clean Stop', cue: 'Crisp ending — no extra "-eu" vowel!', example: 'Tap when you say it cleanly!', cls: 'bin-t' },
      ];
    } else if (state.phonicsMode === 'silent') {
      bins = [
        { key: 'k',  letter: 'k',  cue: 'silent k',  example: 'know / knee',  cls: 'bin-l' },
        { key: 'w',  letter: 'w',  cue: 'silent w',  example: 'write / wrap', cls: 'bin-t' },
        { key: 'gh', letter: 'gh', cue: 'silent gh', example: 'light / night', cls: 'bin-f' },
        { key: 'b',  letter: 'b',  cue: 'silent b',  example: 'climb / thumb', cls: 'bin-l' },
      ];
    } else if (state.phonicsMode === 'bossyr') {
      bins = [
        { key: 'ar', letter: 'ar',       cue: 'like "car"',  example: 'car / star',  cls: 'bin-l' },
        { key: 'or', letter: 'or',       cue: 'like "fork"', example: 'fork / corn', cls: 'bin-t' },
        { key: 'er', letter: 'er·ir·ur', cue: 'like "bird"', example: 'bird / surf', cls: 'bin-f' },
      ];
    } else if (state.phonicsMode === 'rhyme' && item.options) {
      const clsList = ['bin-l', 'bin-t', 'bin-f'];
      bins = shuffle(item.options).map((o, i) => ({ ...o, cls: clsList[i % 3] }));
    } else if (state.phonicsMode === 'liso') {
      bins = [
        { key: 'l', letter: 'L', cue: 'tongue tip UP behind top teeth', example: 'Tap when you say it!', cls: 'bin-l' },
      ];
    } else {
      bins = [
        { key: 'l', letter: 'l', cue: 'tall straight line • /l/', example: 'leaf', cls: 'bin-l' },
        { key: 't', letter: 't', cue: 'tall line + cross • /t/',  example: 'top',  cls: 'bin-t' },
        { key: 'f', letter: 'f', cue: 'tall hook + cross • /f/',  example: 'fish', cls: 'bin-f' },
      ];
    }

    els.sorterBins.innerHTML = '';
    bins.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bin-card ${b.cls}`;
      btn.dataset.bin = b.key;
      btn.innerHTML = `<span class="bin-letter">${b.letter}</span><span class="bin-cue">${b.cue}</span><span class="bin-example">${b.example}</span>`;
      btn.addEventListener('click', () => handleBinChoice(b.key));
      els.sorterBins.appendChild(btn);
    });

    startProLook(els.phonicsProLook, els.phonicsProFill, [els.sorterBins]);
  }

  function handleBinChoice(key) {
    if (!state.sorterCurrent || state.sorterSolved) return;
    const target = state.sorterCurrent;
    const binBtns = els.sorterBins.querySelectorAll('.bin-card');

    if (key === target.key) {
      state.sorterSolved = true;
      state.sorterCount += 1;
      playSoftChime();
      updateAllStats();
      binBtns.forEach((b) => {
        b.disabled = true;
        b.classList.toggle('is-matched', b.dataset.bin === key);
        b.classList.toggle('is-dimmed', b.dataset.bin !== key);
      });
      els.sorterFeedback.classList.remove('is-nudge');
      els.sorterFeedbackText.textContent = `Nice work! "${target.word}"!`;
      els.sorterNextBtn.hidden = false;
      els.sorterFeedback.hidden = false;

      // Reveal the word (or silent-letter markup) ONLY after answering!
      els.sorterSoundOnlyBadge.hidden = true;
      els.sorterGlyph.hidden = false;
      if (state.phonicsMode === 'silent' && target.html) {
        els.sorterGlyph.innerHTML = `<div>${target.html}<span class="silent-tag">🤫 ${target.silentName}</span></div>`;
      } else if (state.phonicsMode !== 'endings') {
        els.sorterGlyph.textContent = target.word;
      }
    } else {
      playGentleNudge();
      state.allMissed.add(`Phonics (${state.phonicsMode}): ${target.word}`);
      updateAllStats();
      els.sorterFeedback.classList.add('is-nudge');
      els.sorterFeedbackText.textContent = 'Look closely and listen again—try another choice!';
      els.sorterNextBtn.hidden = true;
      els.sorterFeedback.hidden = false;
    }
  }

  // Forward Chaining Blender
  function renderBlendWord() {
    const item = BLEND_WORDS[state.blendWordIdx];
    const step = item.steps[state.blendStepIdx];
    const isLast = state.blendStepIdx >= item.steps.length - 1;

    els.blendProgress.textContent = `Word ${state.blendWordIdx + 1} of ${BLEND_WORDS.length}`;
    if (item.anchorHtml) {
      els.blendHelperBtn.hidden = false;
      els.blendHelperContent.innerHTML = item.anchorHtml;
      els.blendHelperCard.hidden = true;
    } else {
      els.blendHelperBtn.hidden = true;
      els.blendHelperCard.hidden = true;
    }

    els.blendTiles.innerHTML = step.tiles
      .map((t, i) => `<span class="blend-tile ${i === step.tiles.length - 1 ? 'is-newest' : ''}">${t}</span>`)
      .join('');
    els.blendStepCaption.textContent = step.caption;

    els.blendAddBtn.hidden = isLast;
    els.blendNextWordBtn.hidden = !isLast;
  }

  /* =========================================================================
     TAB 2: WORD FIXER, GRAMMAR & CAREFUL LISTENING
     ========================================================================= */
  function getActiveFixerList() {
    let list = FIXER_SCENARIOS.filter((s) => {
      if (s.category === 'grammar' && !state.drills.grammar) return false;
      if (s.category === 'natural' && !state.drills.natural) return false;
      if (s.category === 'morph' && !state.drills.morph) return false;
      if (s.category === 'pronoun' && !state.drills.pronoun) return false;
      if (s.category === 'connect' && !state.drills.connect) return false;
      if (s.category === 'help' && !state.drills.help) return false;
      if (s.category === 'homophone' && !state.drills.homophone) return false;
      if (s.category === 'infer' && !state.drills.infer) return false;
      if (s.category === 'wh' && !state.drills.wh) return false;
      if (s.category === 'shades' && !state.drills.shades) return false;
      if (s.category === 'social' && !state.drills.social) return false;
      if (s.category === 'detail' && !state.drills.detail) return false;
      return true;
    });
    if (state.fixerFilter !== 'all') {
      list = list.filter((s) => s.category === state.fixerFilter);
    }
    return list.length ? list : FIXER_SCENARIOS;
  }

  function renderFixerTip() {
    els.fixerChunkText.textContent = FIXER_TIPS[state.fixerTipIdx % FIXER_TIPS.length];
  }

  function resetBeatDots() {
    els.beatDots.forEach((d) => d.classList.remove('is-active', 'is-done'));
  }

  function renderFixerScenario() {
    cancelSpeech();
    const list = getActiveFixerList();
    state.fixerIndex = ((state.fixerIndex % list.length) + list.length) % list.length;
    const scenario = list[state.fixerIndex];
    state.fixerSolved = false;

    els.fixerProgress.textContent = `Card ${state.fixerIndex + 1} of ${list.length}`;
    els.fixerIllustration.innerHTML = SVGS[scenario.artKey] || SVGS.book;
    els.fixerContextTag.textContent = scenario.tag;
    if (scenario.promptHtml) {
      els.fixerPromptText.innerHTML = scenario.promptHtml;
    } else {
      els.fixerPromptText.textContent = scenario.prompt;
    }

    els.fixerNudge.hidden = true;
    els.fixerReveal.hidden = true;
    els.starterChips.forEach((c) => c.classList.remove('is-picked'));
    resetBeatDots();

    const correct = scenario.choices.find((c) => c.correct);
    const distractors = scenario.choices.filter((c) => !c.correct);
    const base = state.fixerChoiceCount === 2 ? [correct, distractors[0]] : scenario.choices.slice();
    const shift = state.fixerIndex % base.length;
    const ordered = base.slice(shift).concat(base.slice(0, shift));

    els.fixerChoices.innerHTML = '';
    ordered.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-icon" aria-hidden="true">${choice.icon}</span><span>${choice.text}</span>`;
      btn.addEventListener('click', () => handleFixerAnswer(choice, btn, scenario));
      els.fixerChoices.appendChild(btn);
    });

    startProLook(els.fixerProLook, els.fixerProFill, [els.fixerChoices]);
  }

  async function speakThreeTimesWithBeats(phrase) {
    const token = ++state.beatRunToken;
    resetBeatDots();
    for (let i = 0; i < 3; i++) {
      if (token !== state.beatRunToken) return;
      const dot = els.beatDots[i];
      dot.classList.add('is-active');
      await speakOnce(phrase, state.globalRate);
      if (token !== state.beatRunToken) return;
      dot.classList.remove('is-active');
      dot.classList.add('is-done');
      if (i < 2) await new Promise((r) => setTimeout(r, 380));
    }
  }

  function handleFixerAnswer(choice, clickedBtn, scenario) {
    if (state.fixerSolved) return;
    if (choice.correct) {
      state.fixerSolved = true;
      state.fixerCompletedSet.add(scenario.id);
      playSoftChime();
      updateAllStats();

      els.fixerNudge.hidden = true;
      els.fixerChoices.querySelectorAll('.choice-btn').forEach((b) => {
        b.disabled = true;
        b.classList.add(b === clickedBtn ? 'is-correct' : 'is-off');
      });

      els.fixerTargetPhrase.textContent = scenario.target;
      els.fixerReveal.hidden = false;

      if (state.fixerAuto3) {
        setTimeout(() => {
          if (state.fixerSolved && state.activeTab === 'fixer') {
            speakThreeTimesWithBeats(scenario.target);
          }
        }, 260);
      }
    } else {
      playGentleNudge();
      state.allMissed.add(`Word Fixer: ${scenario.target}`);
      updateAllStats();
      clickedBtn.classList.add('is-off');
      els.fixerNudge.hidden = false;
    }
  }

  /* =========================================================================
     TAB 3: /z/ vs. /j/ MOUTH-PART TRANSFER & ARTICULATION
     ========================================================================= */
  function renderZTip() {
    els.zChunkText.textContent = Z_TIPS[state.zTipIdx % Z_TIPS.length];
  }

  function renderZStageVisual() {
    const fingerBadge =
      state.zStage === 1
        ? `<div class="mouth-card"><h3 class="mouth-card-title">Stage 1: Finger Cue</h3><div style="width:88px;height:88px;">${SVGS.fingerCue}</div><p class="mouth-caption">Gentle finger cue to find your spot.</p></div>`
        : state.zStage === 2
          ? `<div class="mouth-card"><h3 class="mouth-card-title">Stage 2: Fading Finger</h3><div class="faded-finger" style="width:88px;height:88px;">${SVGS.fingerCue}</div><p class="mouth-caption">Where do your tongue and teeth go?</p></div>`
          : '';

    const zCard = `
      <div class="mouth-card">
        <h3 class="mouth-card-title">/z/ Continuous Airflow</h3>
        ${SVGS.mouthZ(state.zBiteNote)}
        <p class="mouth-caption">Small jaw space. Tongue floats behind front teeth—NOT touching.</p>
      </div>`;

    const jCard = `
      <div class="mouth-card">
        <h3 class="mouth-card-title is-j">/j/ Roof Tap &amp; Release</h3>
        ${SVGS.mouthJ}
        <p class="mouth-caption">Tongue touches the roof of the mouth first, then pops forward.</p>
      </div>`;

    let cards = fingerBadge;
    if (state.mouthView === 'z') cards += zCard;
    else if (state.mouthView === 'j') cards += jCard;
    else cards += zCard + jCard;

    els.zStageVisual.innerHTML = `<div class="mouth-diagram-grid">${cards}</div>`;
  }

  function setZStage(stageNum) {
    state.zStage = Number(stageNum);
    els.zStagePills.forEach((p) => p.setAttribute('aria-checked', String(Number(p.dataset.zStage) === state.zStage)));
    els.drawerZStage.value = String(state.zStage);
    renderZStageVisual();
  }

  function setMouthView(view) {
    state.mouthView = view;
    els.mouthViewPills.forEach((p) => p.setAttribute('aria-checked', String(p.dataset.mouthView === view)));
    renderZStageVisual();
  }

  function selectZItem(key) {
    state.zActiveKey = key;
    const item = Z_ITEMS[key];
    els.zActiveLabel.textContent = item.label;
    els.zActiveHint.textContent = item.hint;
    els.zWordChips.forEach((c) => c.classList.toggle('active', c.dataset.zItem === key));
  }

  function playZTarget(rate, btn) {
    const item = Z_ITEMS[state.zActiveKey];
    if (state.zAutoCount) {
      state.zAttempts += 1;
      updateAllStats();
    }
    if (item.isIsolatedZ) playCalmZSound(rate, btn);
    else speakOnce(item.spoken, rate, btn);
  }

  /* =========================================================================
     TAB 4: FLUENCY (PHRASE SCOOPING, ECHO RECORDER, SYLLABLES & MICRO-STORIES)
     ========================================================================= */
  function setFluencyMode(mode) {
    state.fluencyMode = mode;
    els.fluencyModePills.forEach((p) => p.setAttribute('aria-checked', String(p.dataset.fluencyMode === mode)));
    els.fluencyScoopView.hidden = mode !== 'scoop';
    els.fluencyLinkingView.hidden = mode !== 'linking';
    els.fluencyMelodyView.hidden = mode !== 'melody';
    els.fluencyPunctView.hidden = mode !== 'punct';
    els.fluencySyllableView.hidden = mode !== 'syllable';
    els.fluencyStoryView.hidden = mode !== 'story';
    els.fluencyWordmapView.hidden = mode !== 'wordmap';
    els.fluencyDirectionsView.hidden = mode !== 'directions';
    els.fluencyDialogueView.hidden = mode !== 'dialogue';
    els.fluencyBuilderView.hidden = mode !== 'builder';
    if (mode === 'scoop') renderScoop();
    else if (mode === 'linking') renderLinking();
    else if (mode === 'melody') renderMelody();
    else if (mode === 'punct') renderPunct();
    else if (mode === 'syllable') renderSyllable();
    else if (mode === 'story') renderStory();
    else if (mode === 'wordmap') { state.wordmapOpen = [false, false, false, false]; renderWordMap(); }
    else if (mode === 'directions') { state.dirStep = 0; renderDirectionCard(); }
    else if (mode === 'dialogue') renderDialogue();
    else initBuilder();
  }

  function initBuilder() {
    const item = BUILDER_SENTENCES[state.builderIdx];
    state.builderPlaced = [];
    state.builderBankOrder = shuffle(item.words.map((w, i) => ({ w, id: i })));
    renderBuilder();
  }

  function renderBuilder() {
    const item = BUILDER_SENTENCES[state.builderIdx];
    els.builderProgress.textContent = `Sentence ${state.builderIdx + 1} of ${BUILDER_SENTENCES.length}`;
    els.builderEmoji.textContent = item.emoji;
    els.builderFeedback.hidden = true;
    els.builderFeedback.classList.remove('is-nudge');
    els.builderNextBtn.hidden = true;

    els.builderTray.innerHTML = '';
    if (!state.builderPlaced.length) {
      els.builderTray.innerHTML = '<span class="chunk-mini-hint">Tap words below to build the sentence...</span>';
    } else {
      state.builderPlaced.forEach((tok, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'builder-tile in-tray';
        b.textContent = tok.w;
        b.addEventListener('click', () => {
          state.builderPlaced.splice(idx, 1);
          renderBuilder();
        });
        els.builderTray.appendChild(b);
      });
    }

    const placedIds = new Set(state.builderPlaced.map((t) => t.id));
    els.builderBank.innerHTML = '';
    state.builderBankOrder.forEach((tok) => {
      if (placedIds.has(tok.id)) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'builder-tile';
      b.textContent = tok.w;
      b.addEventListener('click', () => {
        state.builderPlaced.push(tok);
        renderBuilder();
        if (state.builderPlaced.length === item.words.length) {
          const built = state.builderPlaced.map((t) => t.w).join(' ');
          if (built === item.sentence) {
            playSoftChime();
            state.fluencyCount += 1;
            updateAllStats();
            els.builderFeedback.hidden = false;
            els.builderFeedbackText.textContent = `Awesome sentence! "${item.sentence}"`;
            els.builderNextBtn.hidden = false;
            speakOnce(item.sentence, state.globalRate);
          } else {
            playGentleNudge();
            els.builderFeedback.classList.add('is-nudge');
            els.builderFeedbackText.textContent = 'Almost! Tap a word in the box to move it back and try a new order.';
            els.builderFeedback.hidden = false;
          }
        }
      });
      els.builderBank.appendChild(b);
    });
  }

  function renderDialogue() {
    const dlg = MINI_DIALOGUES[state.dlgIdx];
    els.dlgProgress.textContent = `Dialogue ${state.dlgIdx + 1} of ${MINI_DIALOGUES.length}`;
    els.dlgTitle.textContent = dlg.title;
    els.dlgLines.innerHTML = '';
    dlg.lines.forEach((line) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dlg-line ${line.kind === 'teacher' ? 'is-teacher' : 'is-student'}`;
      btn.innerHTML = `<div><span class="dlg-role">${line.role}</span><span>${line.text}</span></div><span aria-hidden="true">🔊</span>`;
      btn.addEventListener('click', () => speakOnce(line.text, state.globalRate, btn));
      els.dlgLines.appendChild(btn);
    });
  }

  function renderWordMap() {
    const m = WORD_MAPS[state.wordmapIdx];
    els.wordmapProgress.textContent = `Word Map ${state.wordmapIdx + 1} of ${WORD_MAPS.length}`;
    els.wordmapCenter.textContent = m.center;
    els.wordmapGrid.innerHTML = '';
    m.bubbles.forEach((b, idx) => {
      const open = state.wordmapOpen[idx];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `wordmap-bubble ${open ? 'is-open' : ''}`;
      btn.innerHTML = `<span class="wordmap-q">${b.q}</span><span class="wordmap-a">${open ? b.a : 'Tap to reveal...'}</span>`;
      btn.addEventListener('click', () => {
        state.wordmapOpen[idx] = true;
        renderWordMap();
        speakOnce(b.a, state.globalRate);
      });
      els.wordmapGrid.appendChild(btn);
    });
  }

  function renderDirectionCard() {
    const card = DIRECTION_CARDS[state.dirIdx];
    els.dirProgress.textContent = `Direction ${state.dirIdx + 1} of ${DIRECTION_CARDS.length}`;
    els.dirStepBadge.textContent = state.dirStep >= 2 ? 'Done!' : `Step ${state.dirStep + 1} of 2`;
    els.dirPromptText.textContent = card.prompt;
    els.dirFeedback.hidden = true;
    els.dirFeedback.classList.remove('is-nudge');
    els.dirNextBtn.hidden = true;

    els.dirBoard.innerHTML = '';
    card.tiles.forEach((tile) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dir-tile';
      if (state.dirStep >= 1 && tile.id === card.order[0]) btn.classList.add('is-step1');
      if (state.dirStep >= 2 && tile.id === card.order[1]) btn.classList.add('is-step2');
      btn.disabled = state.dirStep >= 2;
      btn.innerHTML = `<span class="dir-emoji" aria-hidden="true">${tile.emoji}</span><span>${tile.label}</span>`;
      btn.addEventListener('click', () => {
        if (state.dirStep >= 2) return;
        const expected = card.order[state.dirStep];
        if (tile.id === expected) {
          state.dirStep += 1;
          playSoftChime();
          renderDirectionCard();
          if (state.dirStep === 1) {
            els.dirFeedback.hidden = false;
            els.dirFeedbackText.textContent = 'Step 1 done! Now tap Step 2.';
          } else {
            state.fluencyCount += 1;
            els.fluencyCount.textContent = String(state.fluencyCount);
            els.dirFeedback.hidden = false;
            els.dirFeedbackText.textContent = 'Awesome careful listening! Both steps in the right order!';
            els.dirNextBtn.hidden = false;
          }
        } else {
          playGentleNudge();
          els.dirFeedback.classList.add('is-nudge');
          els.dirFeedbackText.textContent = 'Listen closely to "First" and "Before" — try again!';
          els.dirFeedback.hidden = false;
        }
      });
      els.dirBoard.appendChild(btn);
    });
  }

  function renderPunct() {
    const item = PUNCT_SENTENCES[state.punctIdx];
    const m = state.punctMark;
    els.punctProgress.textContent = `Sentence ${state.punctIdx + 1} of ${PUNCT_SENTENCES.length}`;
    els.punctDisplay.innerHTML = `${item.stem}<span class="melody-focus">${m}</span>`;
    els.punctTip.textContent =
      m === '.' ? 'Period (.) = Calm, steady telling voice.'
      : m === '?' ? 'Question mark (?) = Lift your voice UP at the end!'
      : 'Exclamation (!) = Bright, excited voice!';
  }

  function renderLinking() {
    const item = LINKING_PHRASES[state.linkIdx];
    els.linkingProgress.textContent = `Link ${state.linkIdx + 1} of ${LINKING_PHRASES.length}`;
    els.linkingDisplay.innerHTML = item.words
      .map((w, i) => `<span class="link-word">${w}</span>${i < item.words.length - 1 ? '<span class="link-arc" aria-hidden="true">‿</span>' : ''}`)
      .join('');
    els.linkingHint.textContent = item.hint;
  }

  function renderMelody() {
    const item = MELODY_ITEMS[state.melodyIdx];
    els.melodyProgress.textContent = `Melody ${state.melodyIdx + 1} of ${MELODY_ITEMS.length}`;
    els.melodyTypeBadge.textContent = item.type;
    els.melodyDisplay.innerHTML = item.html;
    els.melodyHint.textContent = item.hint;

    const svgCurve =
      item.curve === 'up'
        ? '<svg viewBox="0 0 320 60" width="100%" height="100%" fill="none"><path d="M 20 46 Q 180 42 290 14" stroke="#0f766e" stroke-width="6" stroke-linecap="round"/><path d="M 274 10 L 294 14 L 282 30" stroke="#0f766e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : item.curve === 'down'
          ? '<svg viewBox="0 0 320 60" width="100%" height="100%" fill="none"><path d="M 20 16 Q 170 20 290 48" stroke="#4338ca" stroke-width="6" stroke-linecap="round"/><path d="M 282 32 L 294 48 L 274 52" stroke="#4338ca" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
          : '<svg viewBox="0 0 320 60" width="100%" height="100%" fill="none"><path d="M 20 44 Q 110 44 160 12 Q 210 44 300 44" stroke="#d97706" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="12" r="7" fill="#f59e0b"/></svg>';
    els.melodyCurveBox.innerHTML = svgCurve;
  }

  function renderScoop() {
    const item = SCOOP_SENTENCES[state.scoopIdx];
    els.scoopProgress.textContent = `Sentence ${state.scoopIdx + 1} of ${SCOOP_SENTENCES.length}`;
    els.scoopPhraseRow.innerHTML = item.phrases
      .map((ph, i) => `
        <div class="scoop-chunk" data-scoop="${i}">
          <span class="scoop-text">${ph}</span>
          <svg class="scoop-arc" viewBox="0 0 180 22" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 8 4 Q 90 22 172 4" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round"/>
          </svg>
        </div>`)
      .join('');
    resetEchoUI();
  }

  async function playScoopWithHighlight(rate, btn) {
    const item = SCOOP_SENTENCES[state.scoopIdx];
    const chunks = els.scoopPhraseRow.querySelectorAll('.scoop-chunk');
    const stepMs = rate <= 0.7 ? 1150 : 880;
    const sweep = (async () => {
      for (let i = 0; i < chunks.length; i++) {
        chunks.forEach((c, idx) => c.classList.toggle('is-lit', idx === i));
        await new Promise((r) => setTimeout(r, stepMs));
      }
      chunks.forEach((c) => c.classList.remove('is-lit'));
    })();
    await Promise.all([speakOnce(item.spoken, rate, btn), sweep]);
  }

  function resetEchoUI() {
    if (state.echoBlobUrl) {
      URL.revokeObjectURL(state.echoBlobUrl);
      state.echoBlobUrl = null;
    }
    els.echoPlayBtn.disabled = true;
    els.echoCompareBtn.disabled = true;
    els.echoRecordBtn.classList.remove('is-recording');
    els.echoRecordBtn.textContent = '🎙️ Record My Voice';
    els.echoStatus.textContent = 'Tap Record, read the sentence smoothly, then tap Stop.';
  }

  async function toggleEchoRecord() {
    if (state.echoRecording && state.echoRecorder) {
      state.echoRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      els.echoStatus.textContent = 'Microphone recording is not supported in this browser.';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.echoChunks = [];
      const rec = new MediaRecorder(stream);
      state.echoRecorder = rec;
      state.echoRecording = true;

      rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) state.echoChunks.push(e.data); };
      rec.onstop = () => {
        state.echoRecording = false;
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(state.echoChunks, { type: rec.mimeType || 'audio/webm' });
        if (state.echoBlobUrl) URL.revokeObjectURL(state.echoBlobUrl);
        state.echoBlobUrl = URL.createObjectURL(blob);
        els.echoRecordBtn.classList.remove('is-recording');
        els.echoRecordBtn.textContent = '🎙️ Record Again';
        els.echoPlayBtn.disabled = false;
        els.echoCompareBtn.disabled = false;
        els.echoStatus.textContent = 'Recorded! Tap "Play My Voice" or "Model → Me" to compare.';
        state.fluencyCount += 1;
        els.fluencyCount.textContent = String(state.fluencyCount);
      };

      rec.start();
      els.echoRecordBtn.classList.add('is-recording');
      els.echoRecordBtn.textContent = '⏹ Stop Recording';
      els.echoStatus.textContent = 'Listening... read the sentence smoothly, then tap Stop!';
    } catch (_) {
      els.echoStatus.textContent = 'Microphone permission was not granted.';
    }
  }

  function playMyEchoVoice() {
    if (!state.echoBlobUrl) return Promise.resolve();
    return new Promise((resolve) => {
      const a = new Audio(state.echoBlobUrl);
      a.onended = resolve;
      a.onerror = resolve;
      a.play().catch(resolve);
    });
  }

  function renderSyllable() {
    const item = SYLLABLE_WORDS[state.sylIdx];
    els.syllableProgress.textContent = `Word ${state.sylIdx + 1} of ${SYLLABLE_WORDS.length}`;
    if (!state.sylSplit) {
      els.syllableDisplay.innerHTML = `<span class="syl-whole">${item.word}</span>`;
      els.syllableSplitBtn.textContent = '✂️ Split Syllables';
    } else {
      els.syllableDisplay.innerHTML = item.parts
        .map((part, idx) => {
          const stressed = idx === item.stress;
          const sep = idx < item.parts.length - 1 ? '<span class="syl-sep">·</span>' : '';
          return `<span class="syl-chip ${stressed ? 'is-stressed' : ''}"><span>${part}</span><span class="syl-dot">${stressed ? '●' : '○'}</span></span>${sep}`;
        })
        .join('');
      els.syllableSplitBtn.textContent = 'Join Whole Word';
    }
  }

  function renderStory() {
    const story = MICRO_STORIES[state.storyIdx];
    state.storySolved = false;
    els.storyProgress.textContent = `Story ${state.storyIdx + 1} of ${MICRO_STORIES.length}`;
    els.storyTitle.textContent = story.title;
    els.storyBody.textContent = story.body;
    els.storyQuestion.textContent = story.question;
    els.storyNudge.hidden = true;
    els.storyReveal.hidden = true;
    els.storyStarters.forEach((s) => s.classList.remove('is-picked'));

    if (story.retell) {
      els.storyRetellSteps.innerHTML = story.retell
        .map((line, idx) => `<div class="retell-step"><strong>Step ${idx + 1}</strong>${line}</div>`)
        .join('');
    }
    resetRetellUI();

    els.storyChoices.innerHTML = '';
    story.choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-icon" aria-hidden="true">${choice.icon}</span><span>${choice.text}</span>`;
      btn.addEventListener('click', () => {
        if (state.storySolved) return;
        if (choice.correct) {
          state.storySolved = true;
          state.fluencyCount += 1;
          els.fluencyCount.textContent = String(state.fluencyCount);
          playSoftChime();
          els.storyNudge.hidden = true;
          els.storyChoices.querySelectorAll('.choice-btn').forEach((b) => {
            b.disabled = true;
            b.classList.add(b === btn ? 'is-correct' : 'is-off');
          });
          els.storyFeedback.textContent = story.feedback;
          els.storyReveal.hidden = false;
        } else {
          playGentleNudge();
          btn.classList.add('is-off');
          els.storyNudge.hidden = false;
        }
      });
      els.storyChoices.appendChild(btn);
    });

    startProLook(els.storyProLook, els.storyProFill, [els.storyChoices]);
  }

  function resetRetellUI() {
    if (state.retellBlobUrl) { URL.revokeObjectURL(state.retellBlobUrl); state.retellBlobUrl = null; }
    els.retellPlayBtn.disabled = true;
    els.retellRecordBtn.classList.remove('is-recording');
    els.retellRecordBtn.textContent = '🎙️ Record My Retell';
    els.retellStatus.textContent = 'Tap Record and tell the story: First, Next, Finally!';
  }

  async function toggleRetellRecord() {
    if (state.retellRecording && state.retellRecorder) {
      state.retellRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      els.retellStatus.textContent = 'Microphone recording is not supported in this browser.';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.retellChunks = [];
      const rec = new MediaRecorder(stream);
      state.retellRecorder = rec;
      state.retellRecording = true;
      rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) state.retellChunks.push(e.data); };
      rec.onstop = () => {
        state.retellRecording = false;
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(state.retellChunks, { type: rec.mimeType || 'audio/webm' });
        if (state.retellBlobUrl) URL.revokeObjectURL(state.retellBlobUrl);
        state.retellBlobUrl = URL.createObjectURL(blob);
        els.retellRecordBtn.classList.remove('is-recording');
        els.retellRecordBtn.textContent = '🎙️ Record Again';
        els.retellPlayBtn.disabled = false;
        els.retellStatus.textContent = 'Awesome retell! Tap Play My Retell to hear your story.';
      };
      rec.start();
      els.retellRecordBtn.classList.add('is-recording');
      els.retellRecordBtn.textContent = '⏹ Stop Recording';
      els.retellStatus.textContent = 'Listening... tell First, Next, Finally, then tap Stop!';
    } catch (_) {
      els.retellStatus.textContent = 'Microphone permission was not granted.';
    }
  }

  /* =========================================================================
     BONUS TAB: D & G MINIMAL PAIRS
     ========================================================================= */
  function setDGSubView(sub) {
    state.dgSubView = sub;
    els.dgWarmupView.hidden = sub !== 'warmup';
    els.dgGameView.hidden = sub !== 'game';
    els.dgWarmupToggleBtn.hidden = sub !== 'game';
    cancelSpeech();
  }

  function setDGMode(mode, { restart = true } = {}) {
    state.dgMode = mode;
    state.dgPracticingMissed = false;
    els.dgModePills.forEach((p) => p.setAttribute('aria-checked', String(p.dataset.dgMode === mode)));
    els.drawerDGMode.value = mode;
    if (state.dgSubView === 'game' && restart) {
      refillDGDeck();
      nextDGRound();
    }
  }

  function refillDGDeck() {
    let pool;
    if (state.dgPracticingMissed && state.dgMissedMap.size > 0) {
      const ids = new Set(state.dgMissedMap.keys());
      pool = DG_ITEMS.filter((it) => ids.has(it.pairId));
    } else {
      state.dgPracticingMissed = false;
      const bank = state.dgBank === 'core' ? DG_ITEMS.filter((it) => it.core) : DG_ITEMS.slice();
      pool = state.dgMode === 'mixed' ? bank : bank.filter((it) => it.position === state.dgMode);
    }
    state.dgDeck = shuffle(pool);
  }

  function speakDGTarget() {
    if (!state.dgCurrent) return;
    const rate = state.dgExtraSlow ? 0.65 : state.globalRate;
    speakOnce(state.dgCurrent.spokenText, rate, els.dgListenBtn);
  }

  function nextDGRound() {
    if (!state.dgDeck.length) refillDGDeck();
    state.dgCurrent = state.dgDeck.shift();
    state.dgSolved = false;
    state.dgMissedThisRound = false;

    const labels = { beginning: 'Beginning Sounds', ending: 'Ending Sounds', mixed: 'Mixed Practice' };
    els.dgModeBadge.textContent = state.dgPracticingMissed ? 'Missed Pairs' : labels[state.dgMode];
    els.dgPositionCue.innerHTML = state.dgCurrent.position === 'beginning'
      ? 'Listen to the <strong>beginning</strong> sound'
      : 'Listen to the <strong>ending</strong> sound';

    els.dgListeningPanel.hidden = false;
    els.dgRevealPanel.hidden = true;
    els.dgNudgeBanner.hidden = true;
    [els.dgChoiceD, els.dgChoiceG].forEach((b) => { b.disabled = false; b.classList.remove('is-correct', 'is-dimmed'); });

    startProLook(els.dgProLook, els.dgProFill, [els.dgChoiceD, els.dgChoiceG]);

    if (state.dgAutoPlay && state.activeTab === 'dg' && state.dgSubView === 'game') {
      setTimeout(() => { if (!state.dgSolved && state.activeTab === 'dg') speakDGTarget(); }, 220);
    }
  }

  function handleDGAnswer(choice) {
    if (!state.dgCurrent || state.dgSolved) return;
    const item = state.dgCurrent;
    const picked = choice === 'd' ? els.dgChoiceD : els.dgChoiceG;
    const other = choice === 'd' ? els.dgChoiceG : els.dgChoiceD;

    if (choice === item.sound) {
      state.dgSolved = true;
      state.dgStars += 1;
      playSoftChime();
      updateAllStats();
      picked.classList.add('is-correct');
      other.classList.add('is-dimmed');
      els.dgChoiceD.disabled = true;
      els.dgChoiceG.disabled = true;

      els.dgListeningPanel.hidden = true;
      els.dgRevealPanel.hidden = false;
      els.dgRevealIllustration.innerHTML = getWordSvg(item.word);
      const cls = item.sound === 'd' ? 'highlight-d' : 'highlight-g';
      const w = item.word;
      els.dgRevealWord.innerHTML = item.position === 'beginning'
        ? `<span class="${cls}">${w[0]}</span>${w.slice(1)}`
        : `${w.slice(0, -1)}<span class="${cls}">${w[w.length - 1]}</span>`;
      setTimeout(() => { if (state.dgSolved && state.activeTab === 'dg') speakDGTarget(); }, 340);
    } else {
      playGentleNudge();
      els.dgNudgeBanner.hidden = false;
      if (!state.dgMissedThisRound) {
        state.dgMissedThisRound = true;
        const prev = state.dgMissedMap.get(item.pairId);
        if (prev) prev.count += 1;
        else state.dgMissedMap.set(item.pairId, { pairId: item.pairId, pairLabel: item.pairLabel, count: 1 });
        renderDGMissedList();
        updateAllStats();
      }
    }
  }

  function renderDGMissedList() {
    els.dgMissedList.innerHTML = '';
    if (!state.dgMissedMap.size) {
      els.dgMissedList.innerHTML = '<p class="empty-note">No missed pairs yet.</p>';
      return;
    }
    state.dgMissedMap.forEach((entry) => {
      const row = document.createElement('div');
      row.className = 'missed-item';
      row.innerHTML = `<span>${entry.pairLabel} (${entry.count}×)</span>`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'small-btn';
      btn.textContent = 'Replay';
      btn.addEventListener('click', () => {
        state.dgDeck = shuffle(DG_ITEMS.filter((it) => it.pairId === entry.pairId));
        setActiveTab('dg');
        setDGSubView('game');
        els.drawer.close();
        nextDGRound();
      });
      row.appendChild(btn);
      els.dgMissedList.appendChild(row);
    });
  }

  /* =========================================================================
     STATS, ENGINE UI & EVENT BINDINGS
     ========================================================================= */
  function updateEngineUI() {
    els.ttsEngineSelect.value = state.ttsEngine;
    els.studioVoiceBox.hidden = state.ttsEngine !== 'studio';
    els.browserVoiceBox.hidden = state.ttsEngine !== 'browser';
    els.openaiVoiceBox.hidden = state.ttsEngine !== 'openai';
    els.elevenVoiceBox.hidden = state.ttsEngine !== 'elevenlabs';
    els.openaiVoiceSelect.value = state.openaiVoice;
    els.openaiApiKey.value = state.openaiKey;
    els.elevenVoiceSelect.value = state.elevenVoice;
    els.elevenApiKey.value = state.elevenKey;
  }

  function updateAllStats() {
    const totalStars = state.dgStars + state.sorterCount + state.fixerCompletedSet.size + state.zAttempts + state.fluencyCount;
    const stickers = ['🦆', '🐸', '🦋', '🌈', '🚀', '🦖', '🏆'];
    els.globalStarCount.textContent = String(totalStars);
    els.globalStickerTray.textContent = stickers.slice(0, Math.min(Math.floor(totalStars / 4), stickers.length)).slice(-4).join('');

    els.dgStarCount.textContent = String(state.dgStars);
    els.sorterCount.textContent = String(state.sorterCount);
    els.zAttemptCount.textContent = String(state.zAttempts);
    els.fluencyCount.textContent = String(state.fluencyCount);
    els.statDG.textContent = String(state.dgStars);
    els.statSorted.textContent = String(state.sorterCount);
    els.statFixed.textContent = String(state.fixerCompletedSet.size);
    els.statZ.textContent = String(state.zAttempts);

    // Universal missed items list
    const allMissedItems = [
      ...Array.from(state.dgMissedMap.values()).map((m) => `D/G: ${m.pairLabel} (${m.count}×)`),
      ...Array.from(state.allMissed),
    ];
    els.missedBadge.hidden = allMissedItems.length === 0;
    els.missedBadge.textContent = String(allMissedItems.length);
    els.practiceMissedBtn.disabled = state.dgMissedMap.size === 0;

    if (allMissedItems.length > 0) {
      els.allMissedBox.hidden = false;
      els.allMissedList.innerHTML = allMissedItems.map((t) => `<div class="missed-item"><span>${t}</span></div>`).join('');
    } else {
      els.allMissedBox.hidden = true;
    }
  }

  function bindEvents() {
    els.tabBtns.forEach((b) => b.addEventListener('click', () => setActiveTab(b.dataset.tab)));

    els.globalSpeedBtn.addEventListener('click', () => {
      setGlobalRate(state.globalRate <= 0.7 ? 0.8 : 0.65);
    });

    // Tab 1: Phonics & Blending
    els.phonicsSubdrillPills.forEach((p) => p.addEventListener('click', () => setPhonicsMode(p.dataset.phonicsMode)));
    els.phonicsChunkNext.addEventListener('click', () => { state.phonicsTipIdx += 1; renderPhonicsTip(); });
    els.phonicsReadBtn.addEventListener('click', () => {
      const targetEl = state.phonicsMode === 'blend' ? els.blendStepCaption : els.phonicsChunkText;
      eyeTrackReadElement(targetEl, targetEl.textContent, els.phonicsReadBtn);
    });

    els.sorterPlaySlow.addEventListener('click', () => { if (state.sorterCurrent) speakOnce(state.sorterCurrent.spoken, 0.65, els.sorterPlaySlow); });
    els.sorterPlayNormal.addEventListener('click', () => { if (state.sorterCurrent) speakOnce(state.sorterCurrent.spoken, 0.8, els.sorterPlayNormal); });
    els.wordHelperBtn.addEventListener('click', () => { els.wordHelperCard.hidden = !els.wordHelperCard.hidden; });
    els.sorterNextBtn.addEventListener('click', nextSorterItem);

    els.blendHelperBtn.addEventListener('click', () => { els.blendHelperCard.hidden = !els.blendHelperCard.hidden; });
    els.blendHearBtn.addEventListener('click', () => {
      const step = BLEND_WORDS[state.blendWordIdx].steps[state.blendStepIdx];
      speakOnce(step.spoken, state.globalRate, els.blendHearBtn);
    });
    els.blendAddBtn.addEventListener('click', () => {
      const item = BLEND_WORDS[state.blendWordIdx];
      if (state.blendStepIdx < item.steps.length - 1) {
        state.blendStepIdx += 1;
        renderBlendWord();
        speakOnce(item.steps[state.blendStepIdx].spoken, state.globalRate, els.blendHearBtn);
        if (state.blendStepIdx === item.steps.length - 1) {
          state.sorterCount += 1;
          updateAllStats();
        }
      }
    });
    els.blendResetBtn.addEventListener('click', () => { state.blendStepIdx = 0; renderBlendWord(); });
    els.blendNextWordBtn.addEventListener('click', () => {
      state.blendWordIdx = (state.blendWordIdx + 1) % BLEND_WORDS.length;
      state.blendStepIdx = 0;
      renderBlendWord();
    });

    // Tab 2: Word Fixer
    els.fixerFilterPills.forEach((p) => p.addEventListener('click', () => {
      state.fixerFilter = p.dataset.fixerFilter;
      state.fixerIndex = 0;
      els.fixerFilterPills.forEach((b) => b.setAttribute('aria-checked', String(b === p)));
      renderFixerScenario();
    }));
    els.fixerChunkNext.addEventListener('click', () => { state.fixerTipIdx += 1; renderFixerTip(); });
    els.fixerReadBtn.addEventListener('click', () => {
      const list = getActiveFixerList();
      const s = list[state.fixerIndex];
      eyeTrackReadElement(els.fixerPromptText, s.spokenPrompt, els.fixerReadBtn);
    });
    els.fixerHearPromptBtn.addEventListener('click', () => {
      const s = getActiveFixerList()[state.fixerIndex];
      speakOnce(s.spokenPrompt, 0.8, els.fixerHearPromptBtn);
    });
    els.fixerHearSlowBtn.addEventListener('click', () => {
      const s = getActiveFixerList()[state.fixerIndex];
      speakOnce(s.spokenPrompt, 0.65, els.fixerHearSlowBtn);
    });
    els.fixerReplay3Btn.addEventListener('click', () => {
      speakThreeTimesWithBeats(getActiveFixerList()[state.fixerIndex].target);
    });
    els.fixerNextCardBtn.addEventListener('click', () => { state.fixerIndex += 1; renderFixerScenario(); });
    els.fixerPrevBtn.addEventListener('click', () => { state.fixerIndex -= 1; renderFixerScenario(); });
    els.fixerNextNavBtn.addEventListener('click', () => { state.fixerIndex += 1; renderFixerScenario(); });
    els.starterChips.forEach((chip) => chip.addEventListener('click', () => {
      els.starterChips.forEach((c) => c.classList.toggle('is-picked', c === chip));
      speakOnce(chip.dataset.starter, state.globalRate);
    }));

    // Tab 3: /z/ vs /j/
    els.zStagePills.forEach((p) => p.addEventListener('click', () => setZStage(p.dataset.zStage)));
    els.mouthViewPills.forEach((p) => p.addEventListener('click', () => setMouthView(p.dataset.mouthView)));
    els.zChunkNext.addEventListener('click', () => { state.zTipIdx += 1; renderZTip(); });
    els.zWordChips.forEach((c) => c.addEventListener('click', () => selectZItem(c.dataset.zItem)));
    els.zPlay065.addEventListener('click', () => playZTarget(0.65, els.zPlay065));
    els.zPlay08.addEventListener('click', () => playZTarget(0.8, els.zPlay08));
    els.zLogAttemptBtn.addEventListener('click', () => { state.zAttempts += 1; updateAllStats(); });
    els.zjPairBtns.forEach((btn) => btn.addEventListener('click', async () => {
      const [zWord, jWord] = btn.dataset.zjPair.split('-');
      setMouthView('both');
      selectZItem(zWord);
      await speakOnce(zWord, state.globalRate, btn);
      await new Promise((r) => setTimeout(r, 320));
      selectZItem(jWord);
      await speakOnce(jWord, state.globalRate, btn);
    }));

    // Bonus Tab: D/G
    els.warmupDBtn.addEventListener('click', () => speakOnce('D! D says duh, like duck.', state.globalRate, els.warmupDBtn));
    els.warmupGBtn.addEventListener('click', () => speakOnce('G! G says guh, like goat.', state.globalRate, els.warmupGBtn));
    els.dgModePills.forEach((p) => p.addEventListener('click', () => setDGMode(p.dataset.dgMode)));
    els.dgStartBtn.addEventListener('click', () => { state.dgPracticingMissed = false; setDGSubView('game'); refillDGDeck(); nextDGRound(); });
    els.dgWarmupToggleBtn.addEventListener('click', () => setDGSubView('warmup'));
    els.dgListenBtn.addEventListener('click', speakDGTarget);
    els.dgSlowBtn.addEventListener('click', () => {
      state.dgExtraSlow = !state.dgExtraSlow;
      els.dgSlowBtn.setAttribute('aria-pressed', String(state.dgExtraSlow));
      if (!state.dgSolved) speakDGTarget();
    });
    els.dgChoiceD.addEventListener('click', () => handleDGAnswer('d'));
    els.dgChoiceG.addEventListener('click', () => handleDGAnswer('g'));
    els.dgRevealReplayBtn.addEventListener('click', speakDGTarget);
    els.dgNextBtn.addEventListener('click', nextDGRound);

    // Teacher Controls Drawer
    els.openControlsBtn.addEventListener('click', () => { updateAllStats(); renderDGMissedList(); els.drawer.showModal(); });
    els.closeControlsBtn.addEventListener('click', () => els.drawer.close());
    els.drawer.addEventListener('click', (e) => { if (e.target === els.drawer) els.drawer.close(); });

    els.proLookToggle.addEventListener('change', (e) => { state.proLookEnabled = e.target.checked; });
    els.globalRateSelect.addEventListener('change', (e) => setGlobalRate(e.target.value));
    els.modeLockSelect.addEventListener('change', (e) => applyFocusLock(e.target.value));
    els.singleCardLockToggle.addEventListener('change', (e) => { state.singleCardLock = e.target.checked; applySubDrillVisibility(); });

    els.drillLtfToggle.addEventListener('change', (e) => { state.drills.ltf = e.target.checked; applySubDrillVisibility(); });
    els.drillThfToggle.addEventListener('change', (e) => { state.drills.thf = e.target.checked; applySubDrillVisibility(); });
    els.drillRlToggle.addEventListener('change', (e) => { state.drills.rl = e.target.checked; applySubDrillVisibility(); });
    els.drillPfbvToggle.addEventListener('change', (e) => { state.drills.pfbv = e.target.checked; applySubDrillVisibility(); });
    els.drillVowelsToggle.addEventListener('change', (e) => { state.drills.vowels = e.target.checked; applySubDrillVisibility(); });
    els.drillEndingsToggle.addEventListener('change', (e) => { state.drills.endings = e.target.checked; applySubDrillVisibility(); });
    els.drillSilentToggle.addEventListener('change', (e) => { state.drills.silent = e.target.checked; applySubDrillVisibility(); });
    els.drillBoxesToggle.addEventListener('change', (e) => { state.drills.boxes = e.target.checked; applySubDrillVisibility(); });
    els.drillHeartToggle.addEventListener('change', (e) => { state.drills.heart = e.target.checked; applySubDrillVisibility(); });
    els.drillGlueToggle.addEventListener('change', (e) => { state.drills.glue = e.target.checked; applySubDrillVisibility(); });
    els.drillMagiceToggle.addEventListener('change', (e) => { state.drills.magice = e.target.checked; applySubDrillVisibility(); });
    els.drillLadderToggle.addEventListener('change', (e) => { state.drills.ladder = e.target.checked; applySubDrillVisibility(); });
    els.drillBossyrToggle.addEventListener('change', (e) => { state.drills.bossyr = e.target.checked; applySubDrillVisibility(); });
    els.drillLisoToggle.addEventListener('change', (e) => { state.drills.liso = e.target.checked; applySubDrillVisibility(); });
    els.drillBlendToggle.addEventListener('change', (e) => { state.drills.blend = e.target.checked; applySubDrillVisibility(); });
    els.drillGrammarToggle.addEventListener('change', (e) => { state.drills.grammar = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillNaturalToggle.addEventListener('change', (e) => { state.drills.natural = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillMorphToggle.addEventListener('change', (e) => { state.drills.morph = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillPronounToggle.addEventListener('change', (e) => { state.drills.pronoun = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });

    // Magic-E, Word Ladders & Punctuation events
    els.magiceToggleBtn.addEventListener('click', () => {
      state.magicActive = !state.magicActive;
      renderMagicE();
      const p = MAGICE_PAIRS[state.magicIdx];
      speakOnce(state.magicActive ? p.magic : p.base, state.globalRate, els.magiceToggleBtn);
    });
    els.magiceHearBtn.addEventListener('click', async () => {
      const p = MAGICE_PAIRS[state.magicIdx];
      await speakOnce(p.base, state.globalRate, els.magiceHearBtn);
      await new Promise((r) => setTimeout(r, 320));
      await speakOnce(p.magic, state.globalRate, els.magiceHearBtn);
    });
    els.magiceNextBtn.addEventListener('click', () => {
      state.magicIdx = (state.magicIdx + 1) % MAGICE_PAIRS.length;
      state.magicActive = false;
      state.sorterCount += 1;
      updateAllStats();
      renderMagicE();
    });

    els.ladderHearBtn.addEventListener('click', () => {
      const w = WORD_LADDERS[state.ladderIdx].steps[state.ladderStep].word;
      speakOnce(w, state.globalRate, els.ladderHearBtn);
    });
    els.ladderClimbBtn.addEventListener('click', () => {
      const lad = WORD_LADDERS[state.ladderIdx];
      if (state.ladderStep < lad.steps.length - 1) {
        state.ladderStep += 1;
        renderLadder();
        speakOnce(lad.steps[state.ladderStep].word, state.globalRate, els.ladderHearBtn);
      }
    });
    els.ladderNextBtn.addEventListener('click', () => {
      state.ladderIdx = (state.ladderIdx + 1) % WORD_LADDERS.length;
      state.ladderStep = 0;
      state.sorterCount += 1;
      updateAllStats();
      renderLadder();
    });

    els.punctBtns.forEach((btn) => btn.addEventListener('click', () => {
      state.punctMark = btn.dataset.punct;
      renderPunct();
      const text = `${PUNCT_SENTENCES[state.punctIdx].stem}${state.punctMark}`;
      speakOnce(text, state.globalRate, btn);
    }));
    els.punctNextBtn.addEventListener('click', () => {
      state.punctIdx = (state.punctIdx + 1) % PUNCT_SENTENCES.length;
      state.punctMark = '.';
      state.fluencyCount += 1;
      els.fluencyCount.textContent = String(state.fluencyCount);
      renderPunct();
    });

    // Elkonin Sound Boxes, Heart Words, Glue Blends & Story Retell events
    els.boxesHearSlow.addEventListener('click', () => speakOnce(ELKONIN_WORDS[state.boxesIdx].word, 0.65, els.boxesHearSlow));
    els.boxesHearBtn.addEventListener('click', () => speakOnce(ELKONIN_WORDS[state.boxesIdx].word, 0.8, els.boxesHearBtn));
    els.boxesRevealBtn.addEventListener('click', () => {
      const item = ELKONIN_WORDS[state.boxesIdx];
      state.boxesStates = item.boxes.map(() => 2);
      renderElkonin();
      speakOnce(item.word, state.globalRate);
    });
    els.boxesNextBtn.addEventListener('click', () => {
      state.boxesIdx = (state.boxesIdx + 1) % ELKONIN_WORDS.length;
      state.sorterCount += 1;
      updateAllStats();
      initElkoninWord();
    });

    els.heartHearSlow.addEventListener('click', () => speakOnce(HEART_WORDS[state.heartIdx].word, 0.65, els.heartHearSlow));
    els.heartHearBtn.addEventListener('click', () => speakOnce(HEART_WORDS[state.heartIdx].word, 0.8, els.heartHearBtn));
    els.heartNextBtn.addEventListener('click', () => {
      state.heartIdx = (state.heartIdx + 1) % HEART_WORDS.length;
      state.sorterCount += 1;
      updateAllStats();
      renderHeartWord();
    });

    els.glueHearSlow.addEventListener('click', () => speakOnce(GLUE_BLENDS[state.glueIdx].word, 0.65, els.glueHearSlow));
    els.glueHearBtn.addEventListener('click', () => speakOnce(GLUE_BLENDS[state.glueIdx].word, 0.8, els.glueHearBtn));
    els.glueNextBtn.addEventListener('click', () => {
      state.glueIdx = (state.glueIdx + 1) % GLUE_BLENDS.length;
      state.sorterCount += 1;
      updateAllStats();
      renderGlueBlend();
    });

    els.retellRecordBtn.addEventListener('click', toggleRetellRecord);
    els.retellPlayBtn.addEventListener('click', () => {
      if (state.retellBlobUrl) new Audio(state.retellBlobUrl).play().catch(() => {});
    });
    els.drillConnectToggle.addEventListener('change', (e) => { state.drills.connect = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillHelpToggle.addEventListener('change', (e) => { state.drills.help = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillHomophoneToggle.addEventListener('change', (e) => { state.drills.homophone = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillInferToggle.addEventListener('change', (e) => { state.drills.infer = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillWhToggle.addEventListener('change', (e) => { state.drills.wh = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillShadesToggle.addEventListener('change', (e) => { state.drills.shades = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });
    els.drillSocialToggle.addEventListener('change', (e) => { state.drills.social = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });

    // Today's Lesson Focus Presets (Anti-clutter)
    const drillToggleMap = {
      ltf: els.drillLtfToggle, thf: els.drillThfToggle, rl: els.drillRlToggle, pfbv: els.drillPfbvToggle,
      vowels: els.drillVowelsToggle, endings: els.drillEndingsToggle, silent: els.drillSilentToggle,
      boxes: els.drillBoxesToggle, heart: els.drillHeartToggle, glue: els.drillGlueToggle,
      magice: els.drillMagiceToggle, ladder: els.drillLadderToggle, bossyr: els.drillBossyrToggle,
      liso: els.drillLisoToggle, blend: els.drillBlendToggle, grammar: els.drillGrammarToggle,
      natural: els.drillNaturalToggle, morph: els.drillMorphToggle, pronoun: els.drillPronounToggle,
      connect: els.drillConnectToggle, help: els.drillHelpToggle, homophone: els.drillHomophoneToggle,
      infer: els.drillInferToggle, wh: els.drillWhToggle, shades: els.drillShadesToggle,
      social: els.drillSocialToggle, detail: els.drillDetailToggle, zj: els.drillZjToggle,
    };
    const FOCUS_PRESETS = {
      all: Object.keys(drillToggleMap),
      speaking: ['rl', 'pfbv', 'endings', 'glue', 'liso', 'natural', 'help', 'shades', 'social', 'zj'],
      listening: ['ltf', 'thf', 'vowels', 'ladder', 'detail', 'wh', 'infer', 'zj'],
      reading: ['blend', 'boxes', 'heart', 'magice', 'silent', 'bossyr', 'morph', 'pronoun', 'homophone', 'connect'],
    };
    els.focusPresetBtns.forEach((btn) => btn.addEventListener('click', () => {
      const keep = new Set(FOCUS_PRESETS[btn.dataset.focusPreset] || FOCUS_PRESETS.all);
      Object.keys(drillToggleMap).forEach((k) => {
        state.drills[k] = keep.has(k);
        if (drillToggleMap[k]) drillToggleMap[k].checked = state.drills[k];
      });
      applySubDrillVisibility();
      renderFixerScenario();
    }));

    // 2-Person Mini-Dialogues events
    els.dlgHearAllBtn.addEventListener('click', async () => {
      const dlg = MINI_DIALOGUES[state.dlgIdx];
      const lineBtns = els.dlgLines.querySelectorAll('.dlg-line');
      for (let i = 0; i < dlg.lines.length; i++) {
        await speakOnce(dlg.lines[i].text, state.globalRate, lineBtns[i]);
        await new Promise((r) => setTimeout(r, 320));
      }
    });
    els.dlgNextBtn.addEventListener('click', () => {
      state.dlgIdx = (state.dlgIdx + 1) % MINI_DIALOGUES.length;
      state.fluencyCount += 1;
      updateAllStats();
      renderDialogue();
    });

    // Rhyme toggle, Sentence Builder & Copy Today's Recap events
    els.drillRhymeToggle.addEventListener('change', (e) => { state.drills.rhyme = e.target.checked; applySubDrillVisibility(); });
    els.builderHearBtn.addEventListener('click', () => speakOnce(BUILDER_SENTENCES[state.builderIdx].sentence, state.globalRate, els.builderHearBtn));
    els.builderResetBtn.addEventListener('click', () => { state.builderPlaced = []; renderBuilder(); });
    els.builderNextBtn.addEventListener('click', () => {
      state.builderIdx = (state.builderIdx + 1) % BUILDER_SENTENCES.length;
      initBuilder();
    });

    els.copyRecapBtn.addEventListener('click', async () => {
      const missed = [
        ...Array.from(state.dgMissedMap.values()).map((m) => `D/G ${m.pairLabel}`),
        ...Array.from(state.allMissed),
      ];
      const summary = [
        'Calm Speech Studio — Today\'s Session Recap',
        `• Total Stars: ${els.globalStarCount.textContent}`,
        `• D/G Minimal Pairs Matched: ${state.dgStars}`,
        `• Phonics & Blending Completed: ${state.sorterCount}`,
        `• Word Fixer & Grammar Completed: ${state.fixerCompletedSet.size}`,
        `• /z/ & /j/ Articulation Tries: ${state.zAttempts}`,
        `• Fluency & Reading Activities: ${state.fluencyCount}`,
        missed.length ? `• Items to Review at Home: ${missed.join(', ')}` : '• Items to Review at Home: None — awesome focus today!',
      ].join('\n');
      try {
        await navigator.clipboard.writeText(summary);
        els.recapStatus.textContent = 'Copied session recap to clipboard!';
        els.recapStatus.hidden = false;
      } catch (_) {
        els.recapStatus.textContent = summary;
        els.recapStatus.hidden = false;
      }
    });
    els.drillDetailToggle.addEventListener('change', (e) => { state.drills.detail = e.target.checked; applySubDrillVisibility(); renderFixerScenario(); });

    // Word Maps & 2-Step Directions events
    els.wordmapRevealBtn.addEventListener('click', () => { state.wordmapOpen = [true, true, true, true]; renderWordMap(); });
    els.wordmapNextBtn.addEventListener('click', () => {
      state.wordmapIdx = (state.wordmapIdx + 1) % WORD_MAPS.length;
      state.wordmapOpen = [false, false, false, false];
      state.fluencyCount += 1;
      els.fluencyCount.textContent = String(state.fluencyCount);
      renderWordMap();
    });
    els.dirHearSlow.addEventListener('click', () => speakOnce(DIRECTION_CARDS[state.dirIdx].prompt, 0.65, els.dirHearSlow));
    els.dirHearBtn.addEventListener('click', () => speakOnce(DIRECTION_CARDS[state.dirIdx].prompt, 0.8, els.dirHearBtn));
    els.dirNextBtn.addEventListener('click', () => {
      state.dirIdx = (state.dirIdx + 1) % DIRECTION_CARDS.length;
      state.dirStep = 0;
      renderDirectionCard();
    });

    // Tab 4: Fluency events (Scoop, Linking, Melody, Syllable, Story)
    els.linkingHearSlow.addEventListener('click', () => speakOnce(LINKING_PHRASES[state.linkIdx].spoken, 0.65, els.linkingHearSlow));
    els.linkingHearBtn.addEventListener('click', () => speakOnce(LINKING_PHRASES[state.linkIdx].spoken, 0.8, els.linkingHearBtn));
    els.linkingNextBtn.addEventListener('click', () => {
      state.linkIdx = (state.linkIdx + 1) % LINKING_PHRASES.length;
      state.fluencyCount += 1;
      els.fluencyCount.textContent = String(state.fluencyCount);
      renderLinking();
    });
    els.melodyHearSlow.addEventListener('click', () => speakOnce(MELODY_ITEMS[state.melodyIdx].spoken, 0.65, els.melodyHearSlow));
    els.melodyHearBtn.addEventListener('click', () => speakOnce(MELODY_ITEMS[state.melodyIdx].spoken, 0.8, els.melodyHearBtn));
    els.melodyNextBtn.addEventListener('click', () => {
      state.melodyIdx = (state.melodyIdx + 1) % MELODY_ITEMS.length;
      state.fluencyCount += 1;
      els.fluencyCount.textContent = String(state.fluencyCount);
      renderMelody();
    });

    // Tab 4: Fluency events
    els.fluencyModePills.forEach((p) => p.addEventListener('click', () => setFluencyMode(p.dataset.fluencyMode)));
    els.scoopHearSlow.addEventListener('click', () => playScoopWithHighlight(0.65, els.scoopHearSlow));
    els.scoopHearBtn.addEventListener('click', () => playScoopWithHighlight(0.8, els.scoopHearBtn));
    els.scoopNextBtn.addEventListener('click', () => { state.scoopIdx = (state.scoopIdx + 1) % SCOOP_SENTENCES.length; renderScoop(); });
    els.echoRecordBtn.addEventListener('click', toggleEchoRecord);
    els.echoPlayBtn.addEventListener('click', playMyEchoVoice);
    els.echoCompareBtn.addEventListener('click', async () => {
      await playScoopWithHighlight(state.globalRate, els.echoCompareBtn);
      await new Promise((r) => setTimeout(r, 350));
      await playMyEchoVoice();
    });

    els.syllableSplitBtn.addEventListener('click', () => { state.sylSplit = !state.sylSplit; renderSyllable(); });
    els.syllableHearSlow.addEventListener('click', () => speakOnce(SYLLABLE_WORDS[state.sylIdx].word, 0.65, els.syllableHearSlow));
    els.syllableHearBtn.addEventListener('click', () => speakOnce(SYLLABLE_WORDS[state.sylIdx].word, 0.8, els.syllableHearBtn));
    els.syllableNextBtn.addEventListener('click', () => {
      state.sylIdx = (state.sylIdx + 1) % SYLLABLE_WORDS.length;
      state.sylSplit = false;
      state.fluencyCount += 1;
      els.fluencyCount.textContent = String(state.fluencyCount);
      renderSyllable();
    });

    els.storyReadBtn.addEventListener('click', () => {
      const s = MICRO_STORIES[state.storyIdx];
      eyeTrackReadElement(els.storyBody, s.body, els.storyReadBtn);
    });
    els.storyNextBtn.addEventListener('click', () => { state.storyIdx = (state.storyIdx + 1) % MICRO_STORIES.length; renderStory(); });
    els.storyStarters.forEach((chip) => chip.addEventListener('click', () => {
      els.storyStarters.forEach((c) => c.classList.toggle('is-picked', c === chip));
      speakOnce(chip.dataset.starter, state.globalRate);
    }));
    els.drillZjToggle.addEventListener('change', (e) => { state.drills.zj = e.target.checked; applySubDrillVisibility(); });
    els.zBiteNoteToggle.addEventListener('change', (e) => { state.zBiteNote = e.target.checked; applySubDrillVisibility(); renderZStageVisual(); });

    els.ttsEngineSelect.addEventListener('change', (e) => { state.ttsEngine = e.target.value; localStorage.setItem('css_tts_engine_v2', state.ttsEngine); updateEngineUI(); });
    els.testStudioBtn.addEventListener('click', () => speakOnce('Date, gate. Remove. Zip, zoo, buzz.', state.globalRate, els.testStudioBtn));
    els.openaiVoiceSelect.addEventListener('change', (e) => { state.openaiVoice = e.target.value; localStorage.setItem('css_openai_voice', state.openaiVoice); });
    els.openaiApiKey.addEventListener('input', (e) => { state.openaiKey = e.target.value; localStorage.setItem('css_openai_key', state.openaiKey); });
    els.testOpenaiBtn.addEventListener('click', () => speakOnce('Date, gate. Remove. Zip, zoo, buzz.', state.globalRate, els.testOpenaiBtn));
    els.elevenVoiceSelect.addEventListener('change', (e) => { state.elevenVoice = e.target.value; localStorage.setItem('css_eleven_voice', state.elevenVoice); });
    els.elevenApiKey.addEventListener('input', (e) => { state.elevenKey = e.target.value; localStorage.setItem('css_eleven_key', state.elevenKey); });
    els.testElevenBtn.addEventListener('click', () => speakOnce('Date, gate. Remove. Zip, zoo, buzz.', state.globalRate, els.testElevenBtn));
    els.voiceSelect.addEventListener('change', (e) => { state.selectedVoiceURI = e.target.value; });
    els.testVoiceBtn.addEventListener('click', () => speakOnce('Date, gate. Remove. Zip, zoo, buzz.', state.globalRate));
    els.sfxToggle.addEventListener('change', (e) => { state.sfxEnabled = e.target.checked; });

    els.sorterPromptMode.addEventListener('change', (e) => { state.sorterPromptMode = e.target.value; renderSorter(); });
    els.fixerChoiceCount.addEventListener('change', (e) => { state.fixerChoiceCount = Number(e.target.value); renderFixerScenario(); });
    els.fixerAuto3Toggle.addEventListener('change', (e) => { state.fixerAuto3 = e.target.checked; });
    els.drawerZStage.addEventListener('change', (e) => setZStage(e.target.value));
    els.zAutoCountToggle.addEventListener('change', (e) => { state.zAutoCount = e.target.checked; });
    els.drawerDGMode.addEventListener('change', (e) => setDGMode(e.target.value));
    els.drawerDGBank.addEventListener('change', (e) => { state.dgBank = e.target.value; if (state.dgSubView === 'game') { refillDGDeck(); nextDGRound(); } });
    els.drawerDGAutoplay.addEventListener('change', (e) => { state.dgAutoPlay = e.target.checked; });
    els.practiceMissedBtn.addEventListener('click', () => {
      if (!state.dgMissedMap.size) return;
      state.dgPracticingMissed = true;
      setActiveTab('dg');
      setDGSubView('game');
      refillDGDeck();
      els.drawer.close();
      nextDGRound();
    });

    els.resetAllBtn.addEventListener('click', () => {
      state.dgStars = 0; state.dgMissedMap.clear(); state.sorterCount = 0; state.fixerCompletedSet.clear(); state.zAttempts = 0;
      renderDGMissedList(); updateAllStats();
    });
  }

  function init() {
    els.warmupDMascot.innerHTML = SVGS.duck;
    els.warmupGMascot.innerHTML = SVGS.goat;
    els.gameDMascot.innerHTML = SVGS.duck;
    els.gameGMascot.innerHTML = SVGS.goat;

    loadStudioManifest();
    loadVoices();
    if (speechSupported && typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }

    updateEngineUI();
    setGlobalRate(0.8);
    setDGMode('beginning', { restart: false });
    setDGSubView('warmup');
    setPhonicsMode('ltf');
    renderFixerTip();
    renderFixerScenario();
    renderZTip();
    setZStage(1);
    setMouthView('z');
    selectZItem('z');
    setFluencyMode('scoop');
    applyFocusLock('unlocked');
    applySubDrillVisibility();
    setActiveTab('sorter');
    updateAllStats();
    bindEvents();
  }

  init();
})();
