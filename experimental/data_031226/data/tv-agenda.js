// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build note, the findings page, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-agenda",
 "kind": "Derived data",
 "family": "TV",
 "title": "Issue labels for Pakistani TV news story units",
 "facts": [
  "<b>4.27 million story units</b> tagged with issues across <span data-tip=\"Geo News, ARY News, Express News, Dunya News, BOL News, Aaj TV, Hum News, PTV News, Samaa TV, and 24 News HD.\" tabindex=\"0\">ten Pakistani TV news channels</span>",
  "Classified by <span data-tip=\"Run at temperature 0 on the English translation of each unit, using a prompt listing all 70 issues under our 14-domain codebook.\" tabindex=\"0\"><b>gemma-3-27b-it</b></span> against a <b>fixed 70-issue codebook</b>",
  "Assigns one <b>issue</b>, its broader <b>domain</b>, a <span data-tip=\"The model picks from a small set of discrete scores rather than a smooth range: 78% of labels are scored 0.95.\" tabindex=\"0\">confidence score</span>, and a <span data-tip=\"Usually four to eight words written by the model, such as &quot;terrorist arrests near afghanistan border&quot;, along with boilerplate and public-affairs flags.\" tabindex=\"0\">short subject line</span>",
  "Separates <span data-tip=\"Our study's public-affairs scope includes every issue except eight non-news or non-policy categories: national cricket, sports and events, cricket administration, South Asian sports, programme filler, weather, personal lives, and kite flying.\" tabindex=\"0\"><b>public-affairs</b></span> coverage (3.39M units) from <b>eight excluded categories</b> like sports and filler (0.87M)",
  "Runs from <b>May 2024 through May 2026</b>, though eight channels end in February 2026"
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
  "unit": "story units",
  "series": [
   {
    "name": "Geo News",
    "total": 693222,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     32170,
     31598,
     36862,
     37502,
     37016,
     38084,
     37361,
     32861,
     37997,
     34811,
     36716,
     37169,
     36158,
     37492,
     36337,
     39113,
     34159,
     35824,
     35650,
     8342,
     0,
     0,
     0
    ]
   },
   {
    "name": "ARY News",
    "total": 635585,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     26126,
     31238,
     31134,
     30924,
     31009,
     33102,
     32517,
     28212,
     37439,
     30873,
     29568,
     31648,
     36093,
     34758,
     37762,
     35289,
     35262,
     37398,
     38442,
     6791,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "total": 577816,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     14222,
     26564,
     27093,
     29200,
     28821,
     28946,
     32815,
     31080,
     33208,
     34172,
     33739,
     31883,
     33445,
     32935,
     33870,
     30148,
     28895,
     31281,
     28676,
     6823,
     0,
     0,
     0
    ]
   },
   {
    "name": "Dunya News",
    "total": 544849,
    "span": "2024 to 2026",
    "counts": [
     0,
     9732,
     28730,
     25327,
     25193,
     26958,
     26709,
     28055,
     30343,
     25050,
     26511,
     28491,
     28021,
     27828,
     27328,
     25740,
     26949,
     28645,
     27941,
     30598,
     31247,
     9453,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "total": 442168,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     19988,
     24371,
     23890,
     25079,
     25687,
     23389,
     25402,
     22046,
     25061,
     25057,
     25824,
     24056,
     23119,
     19926,
     19678,
     20197,
     19839,
     21302,
     21999,
     6258,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj TV",
    "total": 369853,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     5466,
     16348,
     14773,
     16999,
     15773,
     19646,
     18227,
     16191,
     12211,
     16463,
     16677,
     18939,
     23172,
     22862,
     25517,
     24490,
     24073,
     25181,
     25363,
     11482,
     0,
     0,
     0
    ]
   },
   {
    "name": "Hum News",
    "total": 298157,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     11112,
     17044,
     14787,
     15912,
     15680,
     14601,
     15425,
     15511,
     14436,
     15693,
     14704,
     13571,
     16846,
     14100,
     12560,
     15916,
     17117,
     16379,
     20206,
     6557,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "total": 269729,
    "span": "2024 to 2026",
    "counts": [
     2311,
     11688,
     13898,
     8292,
     7705,
     5203,
     5774,
     10464,
     8437,
     8379,
     6050,
     13047,
     15930,
     15012,
     14509,
     14956,
     13018,
     12702,
     13668,
     12810,
     14604,
     11757,
     13131,
     14635,
     1749
    ]
   },
   {
    "name": "Samaa TV",
    "total": 221571,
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
     8822,
     39312,
     37123,
     35223,
     43141,
     46352,
     11323,
     0,
     0,
     275
    ]
   },
   {
    "name": "24 News HD",
    "total": 213900,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     258,
     510,
     401,
     324,
     457,
     711,
     445,
     489,
     516,
     727,
     19161,
     22285,
     21489,
     23737,
     21725,
     22994,
     24082,
     23840,
     24024,
     5725,
     0,
     0,
     0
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
   "label": "Audited against human coders",
   "value": "No",
   "tip": "We don't have a human-labelled benchmark yet. Internal checks confirm the table reproduces our study's 3,335,317 public-affairs units and 486,491 daily events.&#10;&#10;Moving the labelling server to a different GPU changed 7.60% of issue labels. On the broader domain layer, the model agreed with itself 46.6% of the time under the 14-domain codebook and 88.2% under the 11-domain version."
  },
  {
   "label": "Latest story unit",
   "value": "May 2026",
   "tip": "PTV News runs through 4 May 2026 and Samaa TV through 5 May 2026. The other eight channels stop on 9 Feb 2026. Dates are inherited from the story units."
  },
  {
   "label": "Topics & entities tagged",
   "value": "Issues only",
   "tip": "One issue label per unit; people, parties, and places aren't tagged in this table."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "No",
   "tip": "The issue labels and subject lines are built on copyrighted broadcasts collected for research, and aren't cleared for public release."
  }
 ],
 "samples": {
  "label": "Sample story units",
  "items": [
   {
    "excerpt": "The Punjab government has placed a bounty of one crore on the heads of twenty dacoits. Hezbollah and Israel are attacking each other.",
    "source": "ARY News",
    "title": "israel hezbollah conflict escalation attacks",
    "note": "25 Aug 2024 · Israel Palestine Conflict · 0.95"
   },
   {
    "excerpt": "Which party is it that is no longer part of this government that 'drowned' PIA? I want to make this clear to all my friends, it is not my responsibility to fix PIA.",
    "source": "ARY News",
    "title": "pia sale and government responsibility",
    "note": "3 Nov 2024 · Pakistani Institutions & Media · 0.95"
   },
   {
    "excerpt": "I am talking about the Sir Wajjar project. This industrial… this which is ahead… So, going to Karachi… The biggest bridge.",
    "source": "BOL News",
    "title": "industrial bridge project inauguration karachi",
    "note": "23 Dec 2025 · AI Youth & Infrastructure · 0.85"
   },
   {
    "excerpt": "We, on the 9th… We are, God willing, holding a large gathering in Swabi. Upon which, God willing, a liveable [or 'limbal'] update will be given going forward.",
    "source": "Dunya News",
    "title": "pti rally announcement swabi rights",
    "note": "2 Nov 2024 · Political Rallies & Public Protest · 0.95"
   }
  ]
 },
 "questions": [
  "How much coverage did each channel give to <b>Israel and Palestine</b> each month?",
  "Which issues get far more airtime on <b>one channel</b> than on the other nine?",
  "How did the share of <b>sports and filler</b> versus public-affairs news change across major political crises?",
  "Which news events drew coverage across <b>three or more channels</b> on the same day?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "Human coders haven't validated the issue labels at scale",
   "<b>24 News HD</b> (Jul 2024 to Apr 2025): fewer than 1,000 units a month, before jumping to about 22,000",
   "<b>Samaa TV</b>: begins 24 Aug 2025, with no labelled units in March or April 2026",
   "<b>Hardware sensitivity</b>: <span data-tip=\"Measured in a separate test. We didn't record which host or GPU ran the appended channels.\" tabindex=\"0\">switching to a different GPU changed 7.60%</span> of issue labels",
   "<b>Two domain columns</b>: <span data-tip=\"domain_pred is the model's raw guess under the 14-domain codebook. domain_derived maps each issue to our 11-domain codebook. Always aggregate using domain_derived, never domain_pred.\" tabindex=\"0\">derived from two different codebooks</span>; always use the derived column",
   "<b>Event clusters</b>: <span data-tip=\"825,157 talk-show and boilerplate units aren't grouped into events. Clustering runs one month at a time, so a story crossing a month boundary splits into two events.\" tabindex=\"0\">talk shows aren't clustered</span>, and 70% of events contain just a single unit"
  ]
 },
 "qa": [
  {
   "q": "Does every story unit have a label?",
   "a": "Every Pakistani story unit in this snapshot has exactly one issue label (4,266,850 units in all), with 4,254 (0.10%) falling into none_of_these. Keep in mind that eight channels end in February 2026 and 24 News HD is sparse before May 2025."
  },
  {
   "q": "How were the labels checked?",
   "a": "We checked the table against our own study totals rather than human coders, confirming that it reproduces our 3,335,317 public-affairs units and 486,491 daily events. No issue labels have been audited against human coders at scale."
  },
  {
   "q": "What is an event?",
   "a": "An event groups story units covering the same news story on the same day across all ten channels. We embedded each unit with BGE-M3, linked pairs with cosine similarity of 0.70 or higher, and clustered them using Leiden. That groups 3.44M units into 685,063 events; the median event is a single unit, while 48,106 events span three or more channels."
  },
  {
   "q": "Which domain column should I use?",
   "a": "Always use domain_derived. It maps cleanly from each issue under our 11-domain codebook and is safe to aggregate across time and channels. The other column, domain_pred, is the model's raw guess under the 14-domain codebook used in the prompt and shouldn't be aggregated."
  },
  {
   "q": "Can I compare Pakistan with other countries?",
   "a": "You can't compare countries issue by issue. While this dataset also includes 165,649 labels for Germany, the US, Brazil, Bangladesh, and India, we built each country's codebook separately from its own broadcasts (86 to 123 issues each). Any matching issue name across two countries is coincidental."
  },
  {
   "q": "Can this dataset be shared outside semicolon?",
   "a": "We can't share this dataset publicly yet because the labels and text come from copyrighted broadcasts, and the codebooks belong to a study we haven't published yet."
  }
 ],
 "table": {
  "label": "Table preview",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "10%"
   },
   {
    "name": "date",
    "tip": "Broadcast date of the story unit",
    "width": "11%"
   },
   {
    "name": "issue",
    "tip": "One of 70 codebook issues, or none_of_these",
    "width": "16%"
   },
   {
    "name": "domain",
    "tip": "domain_derived, from the 11-domain codebook",
    "width": "14%"
   },
   {
    "name": "conf",
    "tip": "Model's stated confidence",
    "width": "6%"
   },
   {
    "name": "subject",
    "tip": "Short subject line written by the model",
    "width": "17%"
   },
   {
    "name": "text",
    "tip": "English translation of the unit, from tv-story-units (truncated here)",
    "width": "26%"
   }
  ],
  "rows": [
   [
    "Hum News",
    "2024-11-27",
    "PTI Founder Imprisonment Proceedings",
    "pti_legal_proceedings",
    "0.95",
    "bushra bibi car incident firing reports",
    "After that, it was said about the container that the generator, it is damaged, so all the lights went off. The generator moved forward. Bushra Sahiba messaged me"
   ],
   [
    "Geo News",
    "2025-03-06",
    "Pakistan Security Situation",
    "national_security_pakistan",
    "0.95",
    "terrorist arrests near afghanistan border",
    "Security forces yesterday, in an operation in the Toba Kakri area close to the Pakistan-Afghanistan border in Balochistan, successfully arrested four major terrorists."
   ],
   [
    "24 News HD",
    "2025-09-21",
    "Personal Lives & Society",
    "social_issues_pakistan",
    "0.95",
    "remembering qawwal maqbool ahmed sabri",
    "The renowned qawwal, Maqbool Ahmed Sabri, has been gone for fourteen years. The Sabri Brothers, who gained fame throughout the world through Qawwali and the singing"
   ],
   [
    "ARY News",
    "2025-10-24",
    "Personal Lives & Society",
    "social_issues_pakistan",
    "0.90",
    "family grief, abusive videos, police response",
    "Some are hitting, some are kicking, some are cursing and shouting. They kept us roaming around all day. Around seven or eight o'clock, they brought us here to eat."
   ],
   [
    "PTV News",
    "2026-03-21",
    "Deaths and Accidents",
    "social_issues_pakistan",
    "0.95",
    "father mourns son's death in conflict",
    "Sir, my son was also martyred before this. After that, I am also standing here. And there are children, they are also standing behind the army. Shama Kashana are standing."
   ],
   [
    "Hum News",
    "2024-10-06",
    "Program Filler Content",
    "broadcast_program_content",
    "0.95",
    "unintelligible speech filling broadcast time",
    "Our tradition is... Our tradition is... that in bad times Left in the public, left in power. Now IG Sahib, after that… They have begun to break courage. Thank you."
   ]
  ],
  "notes": [
   {
    "column": "issue",
    "note": "Chosen by gemma-3-27b-it from the Pakistani 70-issue codebook. Issue names and definitions are in the codebook table (tv-agenda-codebooks)."
   },
   {
    "column": "domain",
    "note": "Mapped from the issue under our 11-domain codebook. The model's raw guess under the 14-domain codebook is kept in domain_pred and shouldn't be aggregated."
   },
   {
    "column": "confidence",
    "note": "The model's own score. It takes 18 values; 0.95 on 78% of rows and 0.85 on 12%."
   },
   {
    "column": "public affairs",
    "note": "True for every issue except eight excluded categories in our study, such as sport, weather, and programme filler (true on 3.39M of 4.27M units)."
   },
   {
    "column": "boilerplate",
    "note": "Set by the model on 115,093 units (2.7%), such as station idents and sign-offs."
   },
   {
    "column": "text",
    "note": "Not in this table. It is joined from tv-story-units on story_id, and is the English translation of Urdu speech."
   }
  ],
  "fine": "The remaining columns are IDs (story, video, document), join flags, and the event table's own fields (event_id, outlet, date, duration)."
 }
};
