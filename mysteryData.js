export const CASE_INFO = {
  title: 'CASE FILE: THE MIDNIGHT MYSTERY',
  subtitle: 'The Vanishing of the Aurelian Chronometer',
  location: 'Blackwood Manor — Stormy Midnight',
  timeOfCrime: '11:30 PM',
  victim: 'Lord Arthur Blackwood',
  stolenItem: 'The Aurelian Chronometer (1889 Gold Astronomical Watch)',
  intro: [
    'At 11:30 PM, during a violent thunderstorm, a sudden blackout plunged Blackwood Manor into darkness for four minutes.',
    'When the emergency lights flickered back on, Lord Arthur Blackwood was found unconscious in his armchair—and the priceless Aurelian Chronometer had vanished from the locked Study safe.',
    'No one left the estate before the police sealed the gates. Five people were inside the manor. At least four have secrets. One of them is lying about the theft.'
  ]
};

export const EVIDENCE = {
  tampered_alarm: {
    id: 'tampered_alarm',
    name: 'Tampered Alarm Log',
    icon: '📱',
    foundAt: 'Entrance',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'Digital log from the foyer security box. The Study motion sensor was manually bypassed at 11:25 PM using Victor Hale’s technician override.',
    suspectedConnection: 'Proves the alarm did not fail from the storm—someone intentionally disabled it.'
  },
  wet_raincoat: {
    id: 'wet_raincoat',
    name: 'Soaked Raincoat',
    icon: '🧥',
    foundAt: 'Entrance',
    importance: 'Red Herring',
    isRedHerring: true,
    description:
      'A dark trench coat dripping rainwater on the umbrella stand. Victor says he stepped onto the porch at 10:50 PM to check the generator.',
    suspectedConnection: 'Looks suspicious, but the coat was dry inside the pockets and left before 11:00 PM.'
  },
  muddy_footprint: {
    id: 'muddy_footprint',
    name: 'Muddy Footprint',
    icon: '👣',
    foundAt: 'Entrance',
    importance: 'Supporting',
    isRedHerring: true,
    description:
      'A size-10 boot print in wet garden mud near the side service door, leading toward the Dining Room.',
    suspectedConnection: 'Initially suggests an intruder came from the Garden—or someone returned from outside.'
  },
  ledger_photo: {
    id: 'ledger_photo',
    name: 'Ledger Photograph',
    icon: '📸',
    foundAt: 'Library',
    importance: 'Supporting',
    isRedHerring: false,
    description:
      'A dropped instant photograph of Lord Arthur’s private trust ledger, showing Evelyn Vance was removed from the inheritance.',
    suspectedConnection: 'Proves Evelyn was secretly photographing financial records in the Library.'
  },
  horology_book: {
    id: 'horology_book',
    name: 'Horology Encyclopedia',
    icon: '📖',
    foundAt: 'Library',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'Open to an 1889 entry on master watchmaker Henri Moreau. In the margin, someone wrote in pencil: "Stolen legacy—never forgotten."',
    suspectedConnection: 'Links the Aurelian Chronometer’s true creator to the Moreau family.'
  },
  archival_ink: {
    id: 'archival_ink',
    name: 'Prussian-Blue Archival Ink',
    icon: '🖋️',
    foundAt: 'Library',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'A freshly smudged drop of rare Prussian-blue archival ink near the hidden bookcase door. Only Clara Moreau uses this ink for cataloguing.',
    suspectedConnection: 'Shows Clara moved between the Library and the Study corridor recently.'
  },
  blood_handkerchief: {
    id: 'blood_handkerchief',
    name: 'Blood-Stained Handkerchief',
    icon: '🩸',
    foundAt: 'Dining Room',
    importance: 'Red Herring',
    isRedHerring: true,
    description:
      'A fine linen handkerchief monogrammed "M.T." spotted with fresh blood and a tiny green thorn fragment.',
    suspectedConnection: 'Belongs to Marcus Thorne. Looks like violence, but notice the green thorn.'
  },
  sedative_residue: {
    id: 'sedative_residue',
    name: 'Sedative Tea Residue',
    icon: '🍵',
    foundAt: 'Dining Room',
    importance: 'Supporting',
    isRedHerring: false,
    description:
      'Lord Arthur’s 10:45 PM chamomile teacup smells faintly of valerian and chloral sedative.',
    suspectedConnection: 'Explains why Arthur slept through the theft. Points toward Dr. Julian Sterling.'
  },
  gambling_iou: {
    id: 'gambling_iou',
    name: 'Gambling IOU Note',
    icon: '📜',
    foundAt: 'Dining Room',
    importance: 'Red Herring',
    isRedHerring: true,
    description:
      'A crumpled £4,000 debt notice addressed to Marcus Thorne, due by midnight tonight.',
    suspectedConnection: 'Gives Marcus a financial motive, though he had no safe combination.'
  },
  unknown_brass_key: {
    id: 'unknown_brass_key',
    name: 'Unknown Brass Key',
    icon: '🔑',
    foundAt: 'Living Room',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'Hidden behind the Grandfather Clock’s pendulum. Tagged "Servants’ Study Passage."',
    suspectedConnection: 'Allows silent entry into the Study without using the main hallway.'
  },
  broken_watch: {
    id: 'broken_watch',
    name: 'Broken Pocket Watch',
    icon: '⌚',
    foundAt: 'Living Room',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'A silver watch with cracked glass stopped at exactly 11:30 PM, found near the doorway to the Study passage.',
    suspectedConnection: 'Pins down the exact moment the thief slipped through the passage.'
  },
  medical_vial: {
    id: 'medical_vial',
    name: 'Empty Sedative Vial',
    icon: '🧪',
    foundAt: 'Living Room',
    importance: 'Red Herring',
    isRedHerring: true,
    description:
      'A prescription sleeping-draught vial from Dr. Sterling’s bag. Missing two doses.',
    suspectedConnection: 'Confirming Julian sedated Arthur, but did Julian steal the Chronometer?'
  },
  black_glove: {
    id: 'black_glove',
    name: 'Black Leather Glove',
    icon: '🧤',
    foundAt: 'Study',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'Left beside the open Study safe. Has "V.H." stitched inside the cuff—yet it is Size Small, and the cuff bears a smear of Prussian-blue ink.',
    suspectedConnection: 'Too small for Victor Hale! The initials look planted to frame him.'
  },
  torn_letter: {
    id: 'torn_letter',
    name: 'Torn Letter to Lawyer',
    icon: '✉️',
    foundAt: 'Study',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'Arthur’s unsent draft: "If anything befalls the Chronometer, investigate C.M., granddaughter of Henri Moreau..."',
    suspectedConnection: 'Arthur already suspected Clara Moreau ("C.M.") before the blackout!'
  },
  intact_window: {
    id: 'intact_window',
    name: 'Locked Study Window',
    icon: '🪟',
    foundAt: 'Study',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'The Study window is latched from the inside with an undisturbed layer of dust along the sill.',
    suspectedConnection: 'Proves nobody climbed into the Study from the Garden.'
  },
  suspicious_message: {
    id: 'suspicious_message',
    name: 'Crumpled Note',
    icon: '📝',
    foundAt: 'Study',
    importance: 'Critical',
    isRedHerring: false,
    description:
      'Found under the Persian rug: "11:30 PM. When the lights drop, the Moreau legacy returns home."',
    suspectedConnection: 'Matches the "stolen legacy" phrase and timing of the blackout.'
  },
  rose_thorns: {
    id: 'rose_thorns',
    name: 'Snagged Fabric & Rose Thorns',
    icon: '🌹',
    foundAt: 'Garden',
    importance: 'Supporting',
    isRedHerring: false,
    description:
      'A torn thread of butler’s linen caught on the Garden rose trellis, matching the thorn in Marcus’s handkerchief.',
    suspectedConnection: 'Explains Marcus’s bloody handkerchief as a harmless garden accident.'
  },
  courier_tracks: {
    id: 'courier_tracks',
    name: 'Courier Tire Tracks',
    icon: '🚲',
    foundAt: 'Garden',
    importance: 'Supporting',
    isRedHerring: false,
    description:
      'Fresh bicycle tracks outside the back gate at 11:20 PM—corroborates Marcus meeting his debt courier.',
    suspectedConnection: 'Confirms Marcus’s secret was meeting a courier, not robbing the Study.'
  }
};

export const LOCATIONS = [
  {
    id: 'entrance',
    name: 'Entrance Foyer',
    icon: '🏠',
    description: 'Rain lashes the tall foyer windows. The main security panel blinks amber.',
    unlockedByDefault: true,
    objects: [
      { id: 'alarm_panel', name: 'Alarm Panel', icon: '📟', evidenceId: 'tampered_alarm' },
      { id: 'umbrella_stand', name: 'Umbrella Stand', icon: '☂️', evidenceId: 'wet_raincoat' },
      { id: 'marble_floor', name: 'Marble Floor', icon: '🧱', evidenceId: 'muddy_footprint' },
      {
        id: 'coat_rack',
        name: 'Coat Rack',
        icon: '🎩',
        harmlessText: 'Just damp wool overcoats and walking canes. Nothing out of place.'
      }
    ]
  },
  {
    id: 'library',
    name: 'Grand Library',
    icon: '📚',
    description: 'Towering oak shelves and half-melted candles from the blackout.',
    unlockedByDefault: true,
    objects: [
      { id: 'mahogany_desk', name: 'Mahogany Desk', icon: '🪑', evidenceId: 'ledger_photo' },
      { id: 'tall_bookshelf', name: 'Tall Bookshelf', icon: '📚', evidenceId: 'horology_book' },
      { id: 'velvet_carpet', name: 'Velvet Carpet', icon: '🟥', evidenceId: 'archival_ink' },
      {
        id: 'reading_lamp',
        name: 'Reading Lamp',
        icon: '🕯️',
        harmlessText: 'A brass reading lamp with warm candle wax beside it. No clues here.'
      }
    ]
  },
  {
    id: 'dining',
    name: 'Dining Room',
    icon: '🍽️',
    description: 'A long banquet table set with silver and Lord Arthur’s half-finished tea.',
    unlockedByDefault: true,
    objects: [
      { id: 'silver_cabinet', name: 'Silverware Cabinet', icon: '🍴', evidenceId: 'blood_handkerchief' },
      { id: 'tea_tray', name: 'Tea Tray', icon: '☕', evidenceId: 'sedative_residue' },
      { id: 'sideboard_drawer', name: 'Sideboard Drawer', icon: '🗄️', evidenceId: 'gambling_iou' },
      {
        id: 'chandelier',
        name: 'Crystal Chandelier',
        icon: '✨',
        harmlessText: 'Crystal prisms tremble slightly from the thunder outside, but nothing is hidden.'
      }
    ]
  },
  {
    id: 'living',
    name: 'Living Room',
    icon: '🛋️',
    description: 'Embers glow in the hearth beside a towering Grandfather Clock.',
    unlockedByDefault: true,
    objects: [
      { id: 'grandfather_clock', name: 'Grandfather Clock', icon: '🕰️', evidenceId: 'unknown_brass_key' },
      { id: 'fireplace_mantel', name: 'Fireplace Mantel', icon: '🔥', evidenceId: 'broken_watch' },
      { id: 'leather_sofa', name: 'Leather Sofa', icon: '🛋️', evidenceId: 'medical_vial' },
      {
        id: 'oil_painting',
        name: 'Ancestral Painting',
        icon: '🖼️',
        harmlessText: 'A stern portrait of Lord Blackwood’s grandfather. Solid wall behind it.'
      }
    ]
  },
  {
    id: 'study',
    name: 'Locked Study',
    icon: '🔐',
    description: 'The crime scene. The heavy wall safe hangs slightly ajar in the dim light.',
    unlockedByDefault: false,
    unlockHint: 'Find at least 3 clues or discover the Unknown Brass Key to unlock the Study.',
    objects: [
      { id: 'wall_safe', name: 'Wall Safe', icon: '🔒', evidenceId: 'black_glove' },
      { id: 'exec_desk', name: 'Executive Desk', icon: '🗂️', evidenceId: 'torn_letter' },
      { id: 'study_window', name: 'Study Window', icon: '🪟', evidenceId: 'intact_window' },
      { id: 'persian_carpet', name: 'Persian Carpet', icon: '🧶', evidenceId: 'suspicious_message' }
    ]
  },
  {
    id: 'garden',
    name: 'Stormy Garden',
    icon: '🌧️',
    description: 'Rain pours over thorny rose trellises and the iron back gate.',
    unlockedByDefault: false,
    unlockHint: 'Find the Muddy Footprint, Blood-Stained Handkerchief, or 5 clues to unlock the Garden.',
    objects: [
      { id: 'rose_trellis', name: 'Rose Trellis', icon: '🌹', evidenceId: 'rose_thorns' },
      { id: 'garden_gate', name: 'Back Iron Gate', icon: '🚪', evidenceId: 'courier_tracks' },
      {
        id: 'stone_fountain',
        name: 'Stone Fountain',
        icon: '⛲',
        harmlessText: 'Overflowing with rainwater. Nothing dropped in the basin.'
      },
      {
        id: 'greenhouse_bench',
        name: 'Greenhouse Bench',
        icon: '🪴',
        harmlessText: 'Just a muddy garden trowel left by the groundskeeper at 4:00 PM.'
      }
    ]
  }
];

export const CLUE_CONNECTIONS = [
  {
    id: 'conn_moreau_plot',
    pair: ['torn_letter', 'suspicious_message'],
    title: 'Twist 1: The Victim Knew',
    summary:
      'Arthur’s Torn Letter names "C.M., granddaughter of Henri Moreau," and the Crumpled Note vows to return "the Moreau legacy" at 11:30 PM!'
  },
  {
    id: 'conn_marcus_alibi',
    pair: ['blood_handkerchief', 'rose_thorns'],
    title: 'Twist 2: The Bloody Handkerchief Explained',
    summary:
      'The thorn fragment in Marcus’s handkerchief matches the Garden rose trellis—he cut his hand sneaking out to meet a courier, not in a crime struggle.'
  },
  {
    id: 'conn_no_breakin',
    pair: ['muddy_footprint', 'intact_window'],
    title: 'Twist 2B: No Outside Intruder',
    summary:
      'The Study window is locked from the inside with unbroken dust. The muddy footprint in the Entrance was Marcus returning from the Garden, not the thief!'
  },
  {
    id: 'conn_planted_glove',
    pair: ['black_glove', 'archival_ink'],
    title: 'Twist 3: Planted Evidence!',
    summary:
      'The "V.H." glove by the safe is Size Small and stained with Clara’s Prussian-blue archival ink—it was deliberately planted to frame Victor Hale!'
  },
  {
    id: 'conn_secret_entry',
    pair: ['unknown_brass_key', 'broken_watch'],
    title: 'The Secret Passage Timing',
    summary:
      'The thief used the Unknown Brass Key from the Grandfather Clock to enter the Study via the servants’ passage at exactly 11:30 PM.'
  }
];

export const SUSPECTS = [
  {
    id: 'evelyn',
    name: 'Evelyn Vance',
    avatar: '👩‍🎨',
    age: 34,
    occupation: 'Art & Antiques Restorer',
    relationship: 'Victim’s Niece',
    personality: 'Sharp, composed, fiercely independent',
    motive: 'Removed from Lord Arthur’s trust fund after a bitter gallery dispute.',
    alibi: 'Claims she was reading quietly in the Library from 11:15 PM to 11:45 PM.',
    secret: 'She was secretly photographing Arthur’s financial ledger to prove he owed her money.',
    initialSuspicion: 48,
    questions: [
      {
        id: 'ev_q1',
        prompt: 'Where were you at 11:30 PM during the blackout?',
        answer:
          'I was in the Grand Library reading by candlelight. I never left the room until I heard the commotion.',
        evidenceCondition: null
      },
      {
        id: 'ev_q2',
        prompt: 'Did you touch anything on the Library desk?',
        answer:
          'Certainly not! I stayed by the armchair and never went near Uncle Arthur’s papers.',
        isLieStatement: true,
        contradictingIds: ['ledger_photo'],
        lieExposedText:
          'Evelyn flinches: "Fine! I photographed his ledger because he cheated me out of my inheritance—but I didn’t touch his watch!"'
      },
      {
        id: 'ev_q3',
        prompt: 'What is your view of the Aurelian Chronometer?',
        answer:
          'Arthur obsessed over that watch more than his own family. Honestly, I wouldn’t care if it vanished.'
      }
    ]
  },
  {
    id: 'marcus',
    name: 'Marcus Thorne',
    avatar: '🤵',
    age: 48,
    occupation: 'Head Estate Butler',
    relationship: '20-year Household Servant',
    personality: 'Stoic, proud, visibly tense tonight',
    motive: 'Owes £4,000 in gambling debts; Arthur threatened to dismiss him.',
    alibi: 'Insists he was polishing silver in the Dining Room all evening and never stepped outside.',
    secret: 'Snuck into the Garden at 11:20 PM to pay off a loan shark’s courier and cut his hand on rose thorns.',
    initialSuspicion: 58,
    questions: [
      {
        id: 'ma_q1',
        prompt: 'Where were you at 11:30 PM?',
        answer:
          'In the Dining Room, Detective. I never stepped foot outside into that dreadful storm.',
        isLieStatement: true,
        contradictingIds: ['muddy_footprint', 'rose_thorns', 'courier_tracks'],
        lieExposedText:
          'Marcus sighs heavily: "I’m sorry, sir. I snuck out to the Garden gate to stall a debt courier and tore my hand on the roses. I swear I never entered the Study!"'
      },
      {
        id: 'ma_q2',
        prompt: 'Explain the blood-stained handkerchief in the Dining Room.',
        answer:
          'A minor kitchen nick earlier, nothing more. A butler must keep appearances.',
        evidenceCondition: 'blood_handkerchief'
      },
      {
        id: 'ma_q3',
        prompt: 'Did you know the combination to the Study safe?',
        answer:
          'Never. Only Lord Arthur—and occasionally his security consultant—knew how that safe worked.'
      }
    ]
  },
  {
    id: 'julian',
    name: 'Dr. Julian Sterling',
    avatar: '👨‍⚕️',
    age: 52,
    occupation: 'Family Physician',
    relationship: 'Personal Doctor & Confidant',
    personality: 'Clinical, smooth-talking, condescending',
    motive: 'Arthur threatened to expose Julian’s falsified clinical trial data.',
    alibi: 'Says he was in the Living Room pouring a brandy at 11:30 PM.',
    secret: 'He slipped a sedative into Arthur’s 10:45 PM tea so Arthur would sleep deeply and miss an early-morning call.',
    initialSuspicion: 42,
    questions: [
      {
        id: 'ju_q1',
        prompt: 'Why did Lord Arthur sleep right through a burglary?',
        answer:
          'Exhaustion and old age, Detective. I gave him no medication whatsoever tonight.',
        isLieStatement: true,
        contradictingIds: ['sedative_residue', 'medical_vial'],
        lieExposedText:
          'Dr. Sterling adjusts his glasses: "Very well—I added two drops of sedative to his tea so he wouldn’t make a phone call tonight. But I was in the Living Room, nowhere near the safe!"'
      },
      {
        id: 'ju_q2',
        prompt: 'Did you see anyone near the Grandfather Clock in the Living Room?',
        answer:
          'Now that you mention it, I heard the servants’ passage latch click around 11:28 PM, just before the lights died.'
      },
      {
        id: 'ju_q3',
        prompt: 'What do you know about the Archivist, Clara Moreau?',
        answer:
          'Quiet young woman. Always carrying Prussian-blue ink bottles and studying old watchmaking texts.'
      }
    ]
  },
  {
    id: 'victor',
    name: 'Victor Hale',
    avatar: '🕵️‍♂️',
    age: 41,
    occupation: 'Security & Locksmith Consultant',
    relationship: 'Contracted Alarm Technician',
    personality: 'Cocky, blunt, defensive',
    motive: 'Arthur refused to pay Victor’s final £2,500 security invoice.',
    alibi: 'Claims he was in the Entrance foyer when the storm knocked out the alarm.',
    secret: 'He manually bypassed the Study alarm at 11:25 PM to force Arthur into paying for an "upgrade"—unknowingly clearing the path for the real thief.',
    initialSuspicion: 54,
    questions: [
      {
        id: 'vi_q1',
        prompt: 'Why did the Study alarm fail right before the theft?',
        answer:
          'Lightning surge fried the relay, plain and simple. Nobody touched that panel!',
        isLieStatement: true,
        contradictingIds: ['tampered_alarm'],
        lieExposedText:
          'Victor curses under his breath: "Alright, I tripped the Study sensor at 11:25 PM to prove the old system was junk so Arthur would pay me! I didn’t steal his watch—and those tiny gloves aren’t mine!"'
      },
      {
        id: 'vi_q2',
        prompt: 'A black glove with "V.H." was found beside the safe. Explain that.',
        answer:
          'Look at my hands, Detective! I wear Size Extra-Large. Whoever left that Size Small glove is framing me!'
      },
      {
        id: 'vi_q3',
        prompt: 'Could someone open the Study safe without your code?',
        answer:
          'If they watched Arthur’s desk or had the old servants’ key, sure—especially once the sensor was off.'
      }
    ]
  },
  {
    id: 'clara',
    name: 'Clara Moreau',
    avatar: '👩‍💼',
    age: 29,
    occupation: 'Private Archivist',
    relationship: 'Hired Cataloguer (Secretly Henri Moreau’s Granddaughter)',
    personality: 'Soft-spoken, meticulous, guarded under scrutiny',
    motive: 'Arthur’s family stole the Aurelian Chronometer’s original design from her grandfather, Henri Moreau.',
    alibi: 'Claims she has no interest in horology and never stepped near the Study or Library shelves.',
    secret: 'She disabled Arthur’s backup watch, used the brass key from the Grandfather Clock at 11:30 PM, stole the Chronometer, and planted Victor’s Size-Small lookalike glove.',
    initialSuspicion: 22,
    questions: [
      {
        id: 'cl_q1',
        prompt: 'Where were you at 11:30 PM?',
        answer:
          'Sorting correspondence in the parlor. I barely know my way around the Study or the horology books.',
        isLieStatement: true,
        contradictingIds: ['horology_book', 'archival_ink', 'torn_letter', 'black_glove'],
        lieExposedText:
          'Clara’s composure cracks for a split second: "Henri Moreau built that masterpiece, not Blackwood! Even if Arthur suspected me... you still have to prove how I got past the safe!"'
      },
      {
        id: 'cl_q2',
        prompt: 'Why is there Prussian-blue archival ink near the hidden passage?',
        answer:
          'I carry ink for my cataloguing work. Anyone could have brushed against my desk.'
      },
      {
        id: 'cl_q3',
        prompt: 'Did Lord Arthur confront you earlier tonight?',
        answer:
          'He asked a few strange questions about my family name at dinner. Nothing more.'
      }
    ]
  }
];

export const HINTS = [
  'The muddy footprint and bloody handkerchief point to the Garden, but check the Study window—did anyone actually break in from outside?',
  'Look closely at the Black Glove found by the safe: its size and ink stain do not match Victor Hale.',
  'Connect Arthur’s Torn Letter with the Crumpled Note, and check who uses Prussian-blue archival ink.'
];

export const DEDUCTION_OPTIONS = {
  culprits: [
    { id: 'evelyn', label: 'Evelyn Vance (The Niece)' },
    { id: 'marcus', label: 'Marcus Thorne (The Butler)' },
    { id: 'julian', label: 'Dr. Julian Sterling (The Physician)' },
    { id: 'victor', label: 'Victor Hale (The Security Consultant)' },
    { id: 'clara', label: 'Clara Moreau (The Private Archivist)' }
  ],
  motives: [
    { id: 'debt', label: 'To pay off £4,000 in gambling debts' },
    { id: 'legacy', label: 'To reclaim the stolen Moreau horology legacy' },
    { id: 'inheritance', label: 'Revenge for being cut from the trust fund' },
    { id: 'invoice', label: 'Retaliation for an unpaid security invoice' }
  ],
  methods: [
    { id: 'garden_window', label: 'Climbed in through the Study window from the Garden' },
    {
      id: 'secret_passage',
      label: 'Used the brass key from the Grandfather Clock during Victor’s alarm bypass & planted a glove'
    },
    { id: 'brute_force', label: 'Smashed the safe open during the thunderclap' }
  ],
  proofs: [
    { id: 'black_glove', label: 'Size-Small Black Glove with Prussian-blue ink (planted to frame Victor)' },
    { id: 'torn_letter', label: 'Arthur’s Torn Letter naming "C.M." & Moreau legacy note' },
    { id: 'blood_handkerchief', label: 'Marcus’s Blood-Stained Handkerchief' },
    { id: 'gambling_iou', label: 'Marcus’s £4,000 Gambling IOU' }
  ]
};

export const ACHIEVEMENTS = [
  { id: 'first_clue', name: 'First Clue', icon: '🔍', desc: 'Collect your first piece of evidence.' },
  { id: 'sharp_mind', name: 'Sharp Mind', icon: '🧠', desc: 'Collect at least 12 pieces of evidence.' },
  { id: 'lie_detector', name: 'Lie Detector', icon: '🤥', desc: 'Catch a suspect in a lie during interrogation.' },
  { id: 'master_connector', name: 'Master Connector', icon: '🧩', desc: 'Discover 3 or more clue connections.' },
  { id: 'speed_detective', name: 'Speed Detective', icon: '⏱️', desc: 'Solve the case in under 6 minutes.' },
  { id: 'perfect_deduction', name: 'Perfect Deduction', icon: '🎯', desc: 'Achieve the Perfect Detective ending.' },
  { id: 'case_closed', name: 'Case Closed', icon: '🏆', desc: 'Complete the investigation.' }
];
