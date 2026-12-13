/* Nerd Maxxing — Batch 05: Forgotten History + Philosophy & Existentialism */
(function () {
  const replacements = [
  {
    "id": "ship-of-theseus",
    "category": "Philosophy",
    "title": "The Ship of Theseus",
    "hook": "If every plank is replaced—and the old planks rebuild a second ship—which one is the original?",
    "body": "The Ship of Theseus is an ancient puzzle about identity through change. Plutarch describes a ship preserved by replacing its worn planks one by one. Philosophers later sharpened the problem: suppose every original plank is saved and used to build a second ship. Which vessel, if either, is the Ship of Theseus?\\n\\nThe puzzle exposes competing ideas about what makes an object the same object over time. Is identity grounded in the material it contains, the continuity of its history, its structure, or the way people use and recognise it? There is no universally accepted answer, partly because different theories explain different intuitions. The question also reaches beyond ships. A person changes physically, a city rebuilds its streets, and a repaired machine replaces its parts. We still speak of each as the same thing. The paradox asks what that everyday judgement commits us to—and whether identity is a single property or depends on the kind of thing being discussed.",
    "conversation": "If the original parts and the continuous history point to two different ships, what exactly makes something the same thing?",
    "tags": [
      "Metaphysics",
      "Identity",
      "DEBATED"
    ],
    "evidence": "Debated",
    "source": "Stanford Encyclopedia of Philosophy — Identity Over Time",
    "url": "https://plato.stanford.edu/entries/identity-time/",
    "related": [
      "personal-identity",
      "teletransportation",
      "sorites-paradox"
    ]
  }
];
  const additions = [
  {
    "id": "cadaver-synod",
    "category": "History",
    "title": "The Cadaver Synod",
    "hook": "In 897, a dead pope was exhumed and put on trial by his successor.",
    "body": "The Cadaver Synod was a notorious church trial held in Rome in 897. Pope Stephen VI ordered the corpse of his predecessor, Formosus, to be exhumed, dressed in papal vestments and placed before a court. A deacon was made to answer on the dead pope's behalf. Formosus was declared guilty, his papal acts were annulled and the body was subjected to further indignities before being buried again.\\n\\nThe spectacle was not simply medieval eccentricity. It unfolded amid intense factional conflict over control of the papacy and the political legitimacy of rival leaders in Italy. Formosus had made controversial appointments and alliances, and his opponents sought to reverse the authority he had exercised. The trial provoked outrage; Stephen VI was soon deposed and imprisoned, and later church authorities reversed the condemnation. Historians caution that the surviving accounts were written in a politically charged environment, but the broad outline of the event is well attested. The Cadaver Synod shows how religious institutions could become arenas for struggles over power, memory and legitimacy.",
    "conversation": "The Cadaver Synod was a political trial disguised as a religious proceeding—and even death did not keep a former pope out of the conflict.",
    "tags": [
      "Medieval history",
      "Church politics",
      "HISTORICAL ACCOUNT"
    ],
    "evidence": "Historical account",
    "source": "Bilal & Tubbs (2016) — Popes convict dead Pope Twice! The unbelievable Cadaver Synod",
    "url": "https://doi.org/10.1002/ca.22678",
    "related": [
      "affair-of-poisons",
      "defenestration-prague",
      "library-alexandria"
    ]
  },
  {
    "id": "great-stink-1858",
    "category": "History",
    "title": "The Great Stink of 1858",
    "hook": "A heatwave made the Thames so foul that Britain's Parliament finally acted on London's sewage crisis.",
    "body": "By the middle of the nineteenth century, London's population had grown far beyond the capacity of its waste systems. Human waste, industrial effluent and other refuse flowed into the Thames, which was also used by many residents as a source of water. During the hot summer of 1858, low river levels exposed sewage along the banks and the stench became overwhelming. The episode became known as the Great Stink.\\n\\nThe crisis pushed Parliament to approve funding for a major sewer system designed by engineer Joseph Bazalgette. Its network of intercepting sewers and pumping stations redirected waste away from central London and became a foundation of the city's modern sanitation infrastructure. The story is often told as if the smell alone suddenly revealed the danger, but cholera outbreaks had already exposed the public-health consequences of polluted water. Many people still believed disease spread through foul air, not contaminated water. The Great Stink mattered because political urgency, engineering and public-health reform finally converged on a problem that had been building for decades.",
    "conversation": "London did not build its modern sewer system because the problem was new; it built it because the old problem became impossible for Parliament to ignore.",
    "tags": [
      "Victorian Britain",
      "Urban history",
      "ESTABLISHED"
    ],
    "evidence": "Established",
    "source": "Historic England — The Great Stink: A Victorian Solution to the Problem of London's Waste",
    "url": "https://historicengland.org.uk/images-books/archive/collections/photographs/the-great-stink/",
    "related": [
      "great-molasses-flood",
      "radium-girls",
      "year-without-summer"
    ]
  },
  {
    "id": "boston-police-strike-1919",
    "category": "History",
    "title": "The Boston Police Strike of 1919",
    "hook": "When Boston's police walked out, a labour dispute became a national argument about public order and workers' rights.",
    "body": "In September 1919, most of Boston's police officers went on strike after a dispute over union recognition and their ability to affiliate with the American Federation of Labor. The officers had faced low pay, long hours and restrictions on organising. City officials opposed the union, arguing that police could not combine ordinary labour rights with the responsibilities of public safety.\\n\\nThe strike left the city without its usual police force and was followed by disorder and looting. Massachusetts Governor Calvin Coolidge called in the state guard and publicly defended the decision to maintain order. The strike failed, and the officers were not reinstated as a group. Its consequences reached beyond Boston: it helped harden American political opposition to public-sector strikes and shaped the debate over whether government employees should have the right to organise. Historian Joseph Slater argues that the episode became a turning point in the development of public-sector labour relations. The dispute was not simply a question of wages; it raised a lasting question about how a democracy balances collective worker rights with essential public services.",
    "conversation": "The Boston Police Strike asked a difficult question: what labour rights should workers have when their jobs are essential to public safety?",
    "tags": [
      "American history",
      "Labour history",
      "HISTORICAL ACCOUNT"
    ],
    "evidence": "Historical account",
    "source": "Joseph E. Slater (2004) — The Boston Police Strike of 1919",
    "url": "https://doi.org/10.7591/cornell/9780801440120.003.0002",
    "related": [
      "radium-girls",
      "cod-wars",
      "great-stink-1858"
    ]
  },
  {
    "id": "dutch-hunger-winter",
    "category": "History",
    "title": "The Dutch Hunger Winter",
    "hook": "A modern European society faced famine during the final months of Nazi occupation—and researchers later studied its effects across generations.",
    "body": "The Dutch Hunger Winter refers to the famine that struck parts of the western Netherlands during the final months of German occupation in 1944–45. A combination of wartime disruption, transport restrictions, a German embargo and a harsh winter cut off food supplies to major cities. Official rations fell to extremely low levels, and civilians endured hunger, cold and disease until liberation and the arrival of relief supplies in 1945.\\n\\nThe famine was a human catastrophe, but it also became an important subject in medical research. Because the crisis began and ended relatively abruptly, researchers could study people exposed to severe undernutrition at different stages of pregnancy and early life. Follow-up studies have investigated associations with later health outcomes, while emphasising that effects vary and that observational findings do not prove every proposed biological mechanism. Historian Ingrid de Zwarte has also challenged simplified accounts of how the famine unfolded, highlighting transport, distribution, community responses and the role of different authorities. The episode links occupation policy and civilian survival with questions about how early-life conditions can shape health decades later.",
    "conversation": "The Hunger Winter is both a story of wartime deprivation and an unusually revealing case study in the long reach of early-life conditions.",
    "tags": [
      "World War II",
      "Medical history",
      "HISTORICAL ACCOUNT"
    ],
    "evidence": "Historical account",
    "source": "De Zwarte (2020) — The Hunger Winter: Fighting Famine in the Occupied Netherlands, 1944–1945",
    "url": "https://doi.org/10.1017/9781108872515",
    "related": [
      "year-without-summer",
      "radium-girls",
      "taiping-rebellion"
    ]
  },
  {
    "id": "roanoke-colony",
    "category": "History",
    "title": "The Disappearance of the Roanoke Colony",
    "hook": "An English settlement was found abandoned in 1590, leaving behind one cryptic clue: “Croatoan.”",
    "body": "In 1587, a group of English settlers established a colony on Roanoke Island, off the coast of present-day North Carolina. Its governor, John White, returned to England for supplies, but war with Spain delayed his return. When he reached the island in 1590, the settlement was abandoned. The word “Croatoan” had been carved into a post, and the letters “CRO” appeared on a nearby tree. White had previously agreed that the colonists should leave a sign indicating where they moved.\\n\\nThe clue suggests that at least some settlers may have relocated toward Croatoan, associated with a nearby Indigenous community and present-day Hatteras Island. The U.S. National Park Service lists several possible explanations, including relocation, disease, famine and conflict, but says no theory has been definitively proven. Archaeological finds from the wider region have generated interest, yet many objects cannot be securely connected to the missing colonists. The mystery is not evidence that an entire population vanished without a trace; it is a case where incomplete records, changing landscapes and uncertain archaeological interpretation leave multiple possibilities open.",
    "conversation": "“Croatoan” may be a direction rather than a mystery code—but the evidence still cannot tell us exactly what happened next.",
    "tags": [
      "Colonial history",
      "Archaeology",
      "UNRESOLVED"
    ],
    "evidence": "Unresolved",
    "source": "U.S. National Park Service — Major Theories of the Lost Colony",
    "url": "https://www.nps.gov/fora/learn/historyculture/major-theories-of-the-lost-colony.htm",
    "related": [
      "voynich-manuscript",
      "library-alexandria",
      "cadaver-synod"
    ]
  },
  {
    "id": "absurdism",
    "category": "Philosophy",
    "title": "Absurdism",
    "hook": "What if humans desperately seek meaning in a universe that offers no clear answer?",
    "body": "Absurdism is most closely associated with the French-Algerian writer and philosopher Albert Camus. In The Myth of Sisyphus (1942), Camus describes the absurd as a clash between the human desire for clarity, purpose and meaning, and a world that does not provide a final explanation. The absurd is not simply that life is unpleasant or that nothing matters; it arises from the tension between our questions and the silence we encounter.\\n\\nCamus rejects both easy consolation and the conclusion that life should therefore be abandoned. His proposed response is revolt: continuing to live consciously without pretending that uncertainty has been solved. Sisyphus, condemned to roll a boulder uphill only for it to fall again, becomes an image of this defiant persistence. Camus asks readers to imagine him happy, not because the task is secretly meaningful, but because awareness and refusal can coexist. Scholars debate how Camus's position relates to existentialism, a label he resisted. Absurdism is best understood as his distinctive response to the problem of meaning, not a claim that every human purpose is worthless.",
    "conversation": "Camus's challenge is not to discover a guaranteed meaning for life, but to decide how to live without one.",
    "tags": [
      "Albert Camus",
      "Meaning",
      "ESTABLISHED"
    ],
    "evidence": "Established",
    "source": "Stanford Encyclopedia of Philosophy — Albert Camus",
    "url": "https://plato.stanford.edu/entries/camus/",
    "related": [
      "eternal-recurrence",
      "ship-of-theseus",
      "problem-of-evil"
    ]
  },
  {
    "id": "eternal-recurrence",
    "category": "Philosophy",
    "title": "Eternal Recurrence",
    "hook": "Would you choose your life if you had to live every moment of it again—forever?",
    "body": "Eternal recurrence is one of Friedrich Nietzsche's most unsettling philosophical ideas. In The Gay Science, he asks readers to imagine a demon announcing that every event in their life will return in exactly the same sequence, endlessly. Every joy, mistake, embarrassment and loss would happen again, in every detail. What would your reaction reveal about the way you live?\\n\\nScholars disagree about whether Nietzsche intended eternal recurrence as a literal claim about the structure of the universe, a thought experiment, or a test of one's capacity to affirm life. The Stanford Encyclopedia of Philosophy notes that Nietzsche's own presentations are cryptic and open to interpretation. As a practical challenge, the idea asks whether you can embrace your life without wishing to edit away its difficult parts. It is not simply a motivational slogan to enjoy every moment. It is a demanding question about whether your values and choices are ones you could affirm repeatedly, without appeal to a future that erases the past.",
    "conversation": "If your life had to repeat exactly as it happened, what would you most want to change—and what would you finally learn to affirm?",
    "tags": [
      "Nietzsche",
      "Existentialism",
      "DEBATED"
    ],
    "evidence": "Debated",
    "source": "Stanford Encyclopedia of Philosophy — Nietzsche",
    "url": "https://plato.stanford.edu/entries/nietzsche/",
    "related": [
      "absurdism",
      "ship-of-theseus",
      "problem-of-evil"
    ]
  },
  {
    "id": "trolley-problem",
    "category": "Philosophy",
    "title": "The Trolley Problem",
    "hook": "Would you divert a runaway trolley to kill one person if doing so saved five others?",
    "body": "The trolley problem is a family of thought experiments used to test our moral intuitions. In its familiar version, a runaway trolley is heading toward five people. You can pull a lever to divert it onto another track, where one person will be killed instead. Is it morally permissible to intervene? Many people say yes. But change the scenario so that saving the five requires pushing a person from a bridge, and judgements often shift—even though the numbers remain the same.\\n\\nPhilosopher Philippa Foot introduced influential versions of the dilemma, and Judith Jarvis Thomson developed it further. The cases probe distinctions such as killing versus letting die, intended harm versus foreseen side effects, and whether a person is being used as a means. They are not meant to provide a ready-made answer to real emergencies. Real decisions involve uncertainty, relationships, law and consequences that thought experiments deliberately simplify. Their value is diagnostic: they reveal which moral principles we rely on, and where those principles pull against one another.",
    "conversation": "If the numbers stay the same but your moral judgement changes, what principle is doing the work?",
    "tags": [
      "Ethics",
      "Moral philosophy",
      "DEBATED"
    ],
    "evidence": "Debated",
    "source": "Stanford Encyclopedia of Philosophy — Doing vs. Allowing Harm",
    "url": "https://plato.stanford.edu/entries/doing-allowing/",
    "related": [
      "problem-of-evil",
      "absurdism",
      "ship-of-theseus"
    ]
  },
  {
    "id": "problem-of-evil",
    "category": "Philosophy",
    "title": "The Problem of Evil",
    "hook": "If a god is all-powerful and perfectly good, why does the world contain so much suffering?",
    "body": "The problem of evil is a longstanding challenge in philosophy of religion. In its classic form, it asks how the existence of suffering and wrongdoing can be reconciled with a God understood as all-powerful, all-knowing and perfectly good. If such a being knows about suffering, has the power to prevent it and wants what is good, why does evil persist? The question is not merely emotional; it can be framed as a logical or evidential argument.\\n\\nThe logical problem claims that the existence of evil is incompatible with such a God. The evidential problem makes a more cautious claim: the scale and apparently pointless distribution of suffering may count as evidence against that conception of God, even if it does not create a strict contradiction. Responses include free-will defences, theodicies that propose reasons for permitted suffering, and arguments that human knowledge may be limited. None is accepted by all philosophers. The debate also depends on what is meant by “God” and “evil.” It remains a central philosophical problem because it tests the relationship between belief, morality and the reality of suffering.",
    "conversation": "The problem of evil is not just asking why bad things happen; it asks whether certain beliefs about divine power and goodness can explain them.",
    "tags": [
      "Philosophy of religion",
      "Ethics",
      "DEBATED"
    ],
    "evidence": "Debated",
    "source": "Stanford Encyclopedia of Philosophy — The Problem of Evil",
    "url": "https://plato.stanford.edu/entries/evil/",
    "related": [
      "absurdism",
      "trolley-problem",
      "eternal-recurrence"
    ]
  }
];
  for (const replacement of replacements) {
    const index = window.NERD_TOPICS.findIndex(topic => topic.id === replacement.id);
    if (index !== -1) window.NERD_TOPICS[index] = replacement;
  }
  const existingIds = new Set(window.NERD_TOPICS.map(topic => topic.id));
  for (const topic of additions) {
    if (!existingIds.has(topic.id)) {
      window.NERD_TOPICS.push(topic);
      existingIds.add(topic.id);
    }
  }
})();
