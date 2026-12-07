// One data sheet. Every fact comes from the tv-stance cards, the 2026-11-30 build note, the findings page, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-stance",
 "kind": "Derived data",
 "family": "TV",
 "title": "Stance toward political targets in Pakistani TV news",
 "facts": [
  "<b>2.94 million stance evaluations</b> toward 110 political targets across <span data-tip=\"Dunya News, ARY News, Geo News, Express News, BOL News, PTV News, Hum News, Aaj TV, 24 News, and Samaa TV.\" tabindex=\"0\">ten Pakistani news channels</span>",
  "Extracted by <span data-tip=\"gemma-3-27b-it read each chunk and extracted every evaluation of any tracked target mentioned in it. Qwen3-32B then audited each candidate.&#10;&#10;Human reviewers haven't labelled these records.\" tabindex=\"0\"><b>a language model</b></span> from 175-word chunks of English transcripts",
  "Captures the <b>target, stance score</b> (-2 to +2), <b>speaker voice</b>, and <span data-tip=\"Organized across three linked tables:&#10;&#10;Units: 3.48M chunks of roughly 175 words each.&#10;&#10;Pairs: 8.67M chunk-target pairs where a tracked target is mentioned, noting whether an evaluation was found.&#10;&#10;Stance records: 7.87M rows (zero or more per pair), each an evaluation or a neutral mention. Every record joins to a pair, and every pair to a unit.\" tabindex=\"0\"><b>supporting quote</b></span>",
  "Separates <b>quoted speakers</b> (2.37M evaluations) from the <b>channel's own voice</b> (568K)",
  "Runs from <b>May 2024 to May 2026</b>, with eight channels stopping in February 2026"
 ],
 "actions": [
  {
   "label": "Explore the data",
   "tip": "Not connected yet. Search and count the rows.",
   "primary": true
  },
  {
   "label": "Request access",
   "tip": "Not connected yet. The text is not public."
  },
  {
   "label": "See results",
   "tip": "Not connected yet. What has been found with it."
  },
  {
   "label": "Learn more",
   "tip": "Not connected yet. How it was collected and built."
  }
 ],
 "coverage": {
  "label": "Coverage by channel",
  "firstMonth": "2024-05",
  "unit": "evaluations",
  "series": [
   {
    "name": "Dunya News",
    "total": 487668,
    "span": "2024 to 2026",
    "counts": [
     0,
     6556,
     21704,
     20694,
     22654,
     22046,
     19454,
     20886,
     19766,
     20799,
     19796,
     28792,
     46424,
     30133,
     21691,
     21106,
     24623,
     32838,
     26366,
     29634,
     22948,
     7438,
     0,
     0,
     0
    ]
   },
   {
    "name": "ARY News",
    "total": 461947,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     17338,
     20509,
     23058,
     22568,
     19360,
     19065,
     17982,
     17457,
     18679,
     25304,
     41356,
     29174,
     23752,
     23611,
     25685,
     34293,
     26535,
     29373,
     22881,
     3967,
     0,
     0,
     0
    ]
   },
   {
    "name": "Geo News",
    "total": 431509,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     17846,
     18388,
     24441,
     22574,
     20191,
     19542,
     17989,
     18835,
     17054,
     22543,
     40825,
     28870,
     19828,
     20278,
     22247,
     28609,
     22696,
     23509,
     18433,
     2218,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "total": 385705,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     8616,
     16255,
     19088,
     18524,
     16923,
     15802,
     16073,
     16695,
     14935,
     23851,
     42149,
     27843,
     18780,
     19422,
     20764,
     24989,
     21050,
     22629,
     17440,
     3877,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "total": 292130,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     10038,
     13421,
     15651,
     17334,
     14291,
     12558,
     12559,
     11129,
     9690,
     16997,
     36431,
     18421,
     13122,
     12802,
     13009,
     16858,
     14364,
     16582,
     12986,
     3887,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "total": 223764,
    "span": "2024 to 2026",
    "counts": [
     1857,
     7496,
     9096,
     8326,
     9427,
     6278,
     5417,
     10661,
     7622,
     6619,
     4456,
     12540,
     19270,
     10371,
     7528,
     9762,
     9147,
     9179,
     10242,
     10738,
     11588,
     10036,
     10135,
     14265,
     1674
    ]
   },
   {
    "name": "Hum News",
    "total": 194631,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     7411,
     9949,
     10306,
     9990,
     9102,
     8850,
     8866,
     8737,
     7739,
     12004,
     16889,
     10683,
     9443,
     7661,
     7503,
     10642,
     11003,
     12142,
     12203,
     3508,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj TV",
    "total": 184861,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     2886,
     8110,
     8977,
     9544,
     7659,
     7937,
     8206,
     8320,
     5422,
     9315,
     15834,
     11454,
     9203,
     10015,
     11227,
     12437,
     9924,
     11544,
     10466,
     6381,
     0,
     0,
     0
    ]
   },
   {
    "name": "24 News",
    "total": 145318,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     189,
     262,
     206,
     191,
     206,
     291,
     285,
     241,
     114,
     759,
     25051,
     17698,
     11546,
     13175,
     14647,
     16852,
     13452,
     14747,
     12154,
     3252,
     0,
     0,
     0
    ]
   },
   {
    "name": "Samaa TV",
    "total": 134184,
    "span": "2025 to 2026",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     3068,
     22870,
     27731,
     24403,
     26289,
     23056,
     6557,
     0,
     0,
     210
    ]
   }
  ]
 },
 "status": [
  {
   "label": "Actively updating",
   "value": "No"
  },
  {
   "label": "Audited against human labels",
   "value": "No",
   "tip": "Audited only by a second language model, which measured target precision at 0.90, voice accuracy at 0.88, and recall at 0.55."
  },
  {
   "label": "Latest broadcast",
   "value": "May 2026",
   "tip": "Newest chunk is from 5 May 2026 (PTV News and Samaa TV). The other eight channels end on 9 Feb 2026. Dates are video upload dates."
  },
  {
   "label": "Topics & entities tagged",
   "value": "Yes",
   "tip": "110 targets from an entity list frozen on 16 Aug 2026: 40 people, 24 institutions, 15 countries, eight parties, and 23 others, matched via 500 English and 717 Urdu aliases."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "No",
   "tip": "Stance records include quoted spans from copyrighted broadcasts collected for research, so we can't release them publicly."
  }
 ],
 "samples": {
  "label": "Sample stance records",
  "items": [
   {
    "excerpt": "There is consensus that reforms are needed in the justice system, civil judges.",
    "source": "Hum News",
    "title": "Quoted speaker, evaluation",
    "note": "21 Oct 2024 · Supreme Court · stance -1"
   },
   {
    "excerpt": "The Prime Minister expressed gratitude for the invitation to participate in the Victory Day ceremony of Azerbaijan.",
    "source": "24 News",
    "title": "Quoted speaker, evaluation",
    "note": "7 Nov 2025 · Shehbaz Sharif · stance +1"
   },
   {
    "excerpt": "You could also call this a beautiful year in Pakistan's history.",
    "source": "Express News",
    "title": "Quoted speaker, evaluation",
    "note": "30 Dec 2024 · Pakistan · stance +1"
   },
   {
    "excerpt": "occupied Kashmir was the only area where internet… There was a closure, and the students there, especially the children, were deprived of education.",
    "source": "PTV News",
    "title": "Quoted speaker, neutral report",
    "note": "23 Jun 2024 · India · -1, not a stance"
   }
  ]
 },
 "questions": [
  "How often is <b>the army</b> evaluated by quoted guests versus the channel's own anchors and reporters?",
  "Which targets are <b>mentioned frequently</b> but rarely judged positively or negatively?",
  "How did stance toward <b>India</b> shift across 2025?",
  "What share of evaluations target <b>foreign countries</b> compared to Pakistani political actors?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "No stance record has been labelled by hand; our only quality check is <span data-tip=\"In our cross-model audit, kind precision was 0.69, target precision 0.90, voice accuracy 0.88, stance within one point 0.66, wrong sign 3.2%, and recall 0.55.\" tabindex=\"0\">one model auditing another</span>",
   "<b>Neutral reports</b>: make up 63% of all rows, yet <span data-tip=\"4.93M neutral reports still have a number from -2 to +2 in the stance column; only 22% are 0. Filter kind to 'evaluation' before counting or averaging.\" tabindex=\"0\">still have a number in the stance column</span>",
   "<b>24 News</b> (Jul 2024 to Apr 2025): <span data-tip=\"Starting in May 2025, 24 News jumps to roughly 16,000 chunks a month; we haven't traced the full cause. Separately, 14,951 of its videos were transcribed as Hindi and never translated.\" tabindex=\"0\">only 200 to 500 chunks a month</span>",
   "<b>Quoted speakers</b>: the speaker is <span data-tip=\"holder_entity_id is filled on 305,348 of 2.37M quoted evaluations, and a free-text speaker name appears on 29%. Government figures resolve at 86%, while the judiciary resolves at 45%.\" tabindex=\"0\">linked to a known entity on just 13%</span> of quoted evaluations",
   "<b>Ambiguous 'ipp' alias</b>: matches <span data-tip=\"The alias for Istehkam-e-Pakistan Party also triggers on 'independent power producer'. That affects 1,571 evaluations, which we drop in our study.\" tabindex=\"0\">two unrelated meanings</span> (a political party and power producers)",
   "<b>Hero and villain roles</b>: count them <span data-tip=\"Because multiple records can share one chunk-target pair, records repeat their pair's role about 1.38 times on average. In our checks, counting roles from the records table overcounts villains by 66%.\" tabindex=\"0\">from the pairs table, never from records</span>"
  ]
 },
 "qa": [
  {
   "q": "Does this cover everything these channels said about these targets?",
   "a": "It doesn't cover everything these channels aired about the targets. We only ran stance extraction on chunks that explicitly named one of our 110 targets (2.75M of 3.48M chunks) within videos we transcribed and translated. Recall is also 0.55, meaning a chunk with no recorded evaluation may simply have been missed."
  },
  {
   "q": "Why are there three tables?",
   "a": "Each of the three tables represents a different level of detail. The units table has one row per 175-word chunk (3.48M), the pairs table has one row per chunk and target mentioned (8.67M), and the stance records table has one row per evaluation or neutral mention (7.87M). Join records to pairs on unit and target, and pairs to units on unit."
  },
  {
   "q": "Who checked these labels?",
   "a": "Only other language models have checked these labels so far. An audit with Qwen3-32B measured target precision at 0.90, voice accuracy at 0.88, and the wrong polarity sign on 3.2% of evaluations. Under our study's filters, the table reproduces our count of 2,880,626 evaluations."
  },
  {
   "q": "Why keep the two voices apart?",
   "a": "Separating the two voices matters because they point in opposite directions. Quoted speakers account for 81% of evaluations, pulling the overall average to -0.19, while the channels' own voice averages +0.03. Pooling them mostly reflects which guests a channel puts on air."
  },
  {
   "q": "Can I rely on the dates?",
   "a": "Dates are generally reliable to the day, though they are video upload dates that haven't been audited against YouTube, and 15,872 records have no date at all. Because stance chunks don't line up one-to-one with agenda story units, linking the two requires our separate mapping tables."
  },
  {
   "q": "Can this dataset be shared outside semicolon?",
   "a": "We can't share this dataset outside semicolon because the labels and quoted spans come from copyrighted broadcasts and aren't cleared for release."
  }
 ],
 "table": {
  "label": "Table preview",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "Upload date of the video",
    "width": "11%"
   },
   {
    "name": "target",
    "tip": "Tracked target the record is about",
    "width": "15%"
   },
   {
    "name": "kind",
    "tip": "Evaluation or neutral report",
    "width": "11%"
   },
   {
    "name": "stance",
    "tip": "-2 (against) to +2 (for)",
    "width": "7%"
   },
   {
    "name": "voice",
    "tip": "The channel's own voice or a quoted speaker",
    "width": "8%"
   },
   {
    "name": "evidence",
    "tip": "English span the model quoted as evidence",
    "width": "37%"
   }
  ],
  "rows": [
   [
    "Geo News",
    "2026-02-02",
    "Bilawal Bhutto Zardari",
    "neutral report",
    0,
    "own",
    "And today we have come from Karachi. … Bilawal."
   ],
   [
    "Aaj TV",
    "2024-11-22",
    "Army / the establishment",
    "neutral report",
    -1,
    "own",
    "In Balochistan, there is a military operation."
   ],
   [
    "Geo News",
    "2026-01-03",
    "Pakistan",
    "neutral report",
    2,
    "quoted",
    "the events of last year raised the heads of Pakistanis living around the world with pride"
   ],
   [
    "Express News",
    "2025-06-18",
    "India",
    "evaluation",
    -1,
    "quoted",
    "They have been discredited in front of the whole world, and at the military level as well, they..."
   ],
   [
    "Hum News",
    "2025-01-30",
    "PTI",
    "neutral report",
    -1,
    "quoted",
    "Pervez Khattak will also not remain Chairman PTI for much longer."
   ],
   [
    "Dunya News",
    "2025-11-15",
    "Pakistan",
    "neutral report",
    -1,
    "quoted",
    "Amend Pakistan, amend it"
   ]
  ],
  "notes": [
   {
    "column": "kind",
    "note": "An evaluation judges the target; a neutral report only describes it. 63% of rows are neutral reports. Filter to evaluations before any stance count."
   },
   {
    "column": "stance",
    "note": "-2 to +2 as returned by the model. On neutral reports the value is present but does not mean stance."
   },
   {
    "column": "voice",
    "note": "\"own\" is the channel's anchor or reporter (stored as outlet); \"quoted\" is a guest, politician, or clip; a few rows are \"unclear\"."
   },
   {
    "column": "target",
    "note": "One of our 110 tracked targets, joined from its display name."
   },
   {
    "column": "evidence",
    "note": "Short English span from the machine translation. Often a single clause."
   },
   {
    "column": "quoted speaker",
    "note": "Stored as holder: for quoted evaluations, who expressed the view, with a free-text name (29%) and a linked entity ID (13%)."
   },
   {
    "column": "unit id",
    "note": "The chunk the record came from, as video id and chunk number. Joins to the pairs and units tables."
   }
  ],
  "fine": "The remaining 19 columns store pipeline metadata (snapshot name, IDs, segment boundaries, matched aliases, the unsure flag, and date source)."
 }
};
