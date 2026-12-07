// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, and queries run on 2026-12-01.
window.SHEET = {
 "id": "tv-story-units",
 "kind": "Derived data",
 "family": "TV",
 "title": "Story units segmented from Pakistani TV news transcripts",
 "facts": [
  "<b>4.27 million story units</b> from <span data-tip=\"Geo News, ARY News, Express News, Dunya News, BOL News, Aaj News, Hum News, PTV News, Samaa, and 24 News.&#10;&#10;We also have 161K units from five outlets each in Germany, the US, Brazil, Bangladesh, and India.\" tabindex=\"0\">ten Pakistani news channels</span>, across 489K YouTube videos",
  "Segmented automatically at <b>pauses, speaker changes, and topic shifts</b> by <span data-tip=\"Each translated video is split into individual story units, such as one bulletin item or one stretch of a talk show. A unit starts either at the video's first segment (489K units) or at a candidate boundary (3.78M).&#10;&#10;We didn't log the exact model or settings that picked those boundaries.\" tabindex=\"0\"><b>our agenda pipeline</b></span>",
  "Includes the <b>channel, upload date, start and end times</b>, and <span data-tip=\"Machine-translated English from the Urdu speech, joined from our translations table.&#10;&#10;German units include German text and Indian units include Hindi text. US, Brazilian, and Bangladeshi units have no text.\" tabindex=\"0\"><b>English text</b></span> for every unit",
  "Grouped by broadcast structure into <b>bulletins</b> (57%), mixed formats (20%), <b>talk shows</b> (17%), and short clips (6%)",
  "Covers <b>May 2024 to May 2026</b>, with eight channels ending in February 2026"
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
  "unit": "units",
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
    "name": "Aaj News",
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
    "name": "Samaa",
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
    "name": "24 News",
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
   "label": "Audited by hand",
   "value": "No",
   "tip": "We haven't checked where the unit boundaries fall against human-annotated splits. Automated checks reproduce our study's unit, video, and hour counts."
  },
  {
   "label": "Latest unit",
   "value": "May 2026",
   "tip": "Newest units are from 5 May 2026 (by YouTube upload date). Only PTV News runs past 9 February 2026, along with 275 Samaa units on 4 and 5 May 2026."
  },
  {
   "label": "Topics & entities tagged",
   "value": "No",
   "tip": "Issue, frame, and claim labels link to these units from their own tables."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "No",
   "tip": "These story units include translated text from copyrighted TV broadcasts collected for research, so we can't release them publicly."
  }
 ],
 "samples": {
  "label": "Sample units",
  "items": [
   {
    "excerpt": "Prime Minister Shehbaz Sharif is undertaking a two-day official visit to Belarus. Visiting Victory Square, flowers were laid at the memorial. The Prime Minister received a grand welcome upon arriving at Mansehra.",
    "source": "Express News",
    "title": "Trump tariffs: US to charge 145% on Chinese goods | 3 AM News Headlines",
    "note": "10 Apr 2025 · bulletin · 25 s"
   },
   {
    "excerpt": "A meeting of the Supreme Judicial Council, headed by Chief Justice Yahya Fareedi, was held with Justice Mansoor Ali Shah and Justice Munib Akhtar as part of the council.",
    "source": "Express News",
    "title": "America beware! Big warning from Iranian Supreme Leader | 1 PM News Headlines",
    "note": "12 Jul 2025 · bulletin · 52 s"
   },
   {
    "excerpt": "Former captain and star batsman Babar Azam's birthday. Congratulations to the PCB staff, friends, and players, and best wishes. Fans arrived at the stadium carrying flexes with Babar Azam's picture.",
    "source": "24 News",
    "title": "Pak-Afghan Ceasefire Announced | 6am News Headlines",
    "note": "16 Oct 2025 · bulletin · 16 s"
   },
   {
    "excerpt": "Also, I haven't seen anything like this. She's a good girl, but *mashaAllah*, very… The friend is good, the Punjab government is doing good work, very excellent.",
    "source": "Hum News",
    "title": "Pakistan Tonight with Adil Nizami | 07 March 2025",
    "note": "dropped as boilerplate · 115K like this"
   }
  ]
 },
 "questions": [
  "How much airtime did each channel give to <b>bulletins versus talk shows</b> over time?",
  "Does <b>PTV News</b> run longer segments than private channels during headline bulletins?",
  "How many story units does a typical <b>talk show episode</b> break into?",
  "Which channels have the most units with <b>multiple speakers</b>?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "Human reviewers haven't checked whether the unit boundaries match natural story breaks",
   "<b>Multiple stories in one unit</b>: <span data-tip=\"The signal meant to split rapid headline roundups was empty across the entire snapshot, so we left roundups unsplit. One 56-second unit includes a cricket score, the stock exchange, a celebrity remark, and a story about a deer.\" tabindex=\"0\">fast headline roundups weren't split apart</span>",
   "<b>Broadcast format labels</b>: <span data-tip=\"Single-anchor headline programmes are classified as talk shows, and talk shows with guests as bulletins or mixed. We estimate that panel shows account for up to 13.3% of units labelled bulletin.\" tabindex=\"0\">reflect audio structure, not true programme type</span>",
   "<b>Samaa</b> (before Sep 2025) and <b>24 News</b> (before May 2025): <span data-tip=\"Samaa starts on 24 August 2025 and is only counted from 1 September 2025. 24 News has about 2% of its actual output before May 2025 due to a transcription backlog. Geo News is thin in January and February 2026.\" tabindex=\"0\">missing or sparse</span>",
   "<b>Other countries</b>: <span data-tip=\"Brazil (44,926), Bangladesh (36,995), the US (34,428), Germany (33,608), and India (11,501). Each covers four sampled weeks and was segmented and labelled with its own codebook and settings. India covers 15-minute windows rather than full videos.\" tabindex=\"0\">161K units (3.6%) from five comparison countries</span>, segmented with separate settings",
   "<b>Misfiled channels</b>: <span data-tip=\"Another 9,256 units are on suspected channel mismatches. For example, 2,153 units filed under Dunya News come from videos YouTube lists under Express News, and 60 units come from 13 videos filed under Bangladeshi channels.\" tabindex=\"0\">13,519 kept units come from videos filed under the wrong channel</span>"
  ]
 },
 "qa": [
  {
   "q": "Does this cover everything these channels aired?",
   "a": "It only covers the videos we transcribed and translated, which is about one in five of the Pakistani videos we listed. That gives us 489K videos and roughly 55,150 hours of broadcast, with eight channels ending on 9 February 2026."
  },
  {
   "q": "How do units map to videos and segments?",
   "a": "Each unit links to its video and a range of translated segments, with IDs formatted like \"sLaHA_rACog#s02\". Matching units to stance chunks requires a separate mapping table because the relationship is many-to-many: 61% of covered stance chunks cross a unit boundary, and 4.24M of the 4.27M Pakistani units overlap at least one chunk."
  },
  {
   "q": "Is one unit one news story?",
   "a": "A typical unit runs about 30 seconds and 90 words, though it doesn't always equal a single news story. Because fast headline roundups weren't split, one unit can combine several unrelated items, while 251K videos (mostly short clips) are a single unit."
  },
  {
   "q": "Which units are included in our study?",
   "a": "Our study keeps 4.08M of the 4.27M Pakistani units (95.6%), drawn from 484K videos. We exclude units flagged as boilerplate (115K), outside our study window (59K), Samaa broadcasts before September 2025 (8.6K), units with no assigned issue (4.2K), and garbled text (2.6K)."
  },
  {
   "q": "Can I rely on the dates?",
   "a": "Dates are reliable only to the day. Each date is the YouTube upload date in UTC (meaning each day starts at 05:00 Pakistan time), so it reflects when the clip was uploaded rather than when it aired."
  },
  {
   "q": "Can this dataset be shared outside semicolon?",
   "a": "We can't share the unit text outside semicolon because it comes from copyrighted broadcasts collected for research, though publishing aggregate counts and quoting short excerpts in research is fine."
  }
 ],
 "table": {
  "label": "Table preview",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel, as recorded in our analysis files",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "YouTube upload date, UTC",
    "width": "11%"
   },
   {
    "name": "video",
    "tip": "Title of the YouTube video this unit came from",
    "width": "18%"
   },
   {
    "name": "regime",
    "tip": "Estimated broadcast format based on audio structure, not programme type",
    "width": "9%"
   },
   {
    "name": "seconds",
    "tip": "Length of the unit in seconds",
    "width": "8%"
   },
   {
    "name": "kept",
    "tip": "Whether our study keeps this unit; if not, the first filter it failed",
    "width": "11%"
   },
   {
    "name": "text",
    "tip": "English translation of the unit (truncated here)",
    "width": "32%"
   }
  ],
  "rows": [
   [
    "ARY News",
    "2024-10-04",
    "ARY News 7 AM Headlines 4th Oct 2024 | Middle East conflict | iran vs",
    "talk show",
    45,
    "yes",
    "Now that the water has receded, everyone knows the country has come back on track. Therefore, a plan was made to drop the bodies. Now, after the water receded,"
   ],
   [
    "PTV News",
    "2024-06-10",
    "CAPITAL VIEW | NAHEED CHAUDHARY | PTV News | 10 JUNE 2024",
    "talk show",
    69,
    "no, date",
    "We need to take a break, and when we return after the break, we'll talk about the budget… We will also talk about it, as well as the monetary policy. It has bee"
   ],
   [
    "BOL News",
    "2025-07-21",
    "PTI Divisions: Party Members Upset | Allegations On Barrister Saif | P",
    "bulletin",
    23,
    "yes",
    "There is a matter. Now, if you open one new Pandora's box... We will definitely try to find out about this from PTI. The TI, the oath-taking that has happened,"
   ],
   [
    "PTV News",
    "2024-10-04",
    "12PM KHABRAIN  | 04 10 2024",
    "mixed",
    30,
    "yes",
    "In China, the ATP Masters Thousand, the Shanghai Masters Tennis Tournament, Switzerland’s Stan Wawrinka and Italy’s Matteo Berrettini have reached the second ro"
   ],
   [
    "Geo News",
    "2024-11-08",
    "Pakistan won the toss, elects to field in 2nd ODI against Australia",
    "mixed",
    12,
    "yes",
    "Let's understand what things Pakistan needs to especially pay attention to in today's match. In the previous match, we saw that Pakistan gave away a lot of extr"
   ],
   [
    "PTV News",
    "2026-04-26",
    "Real Pakistani | Mona Khan | PTV News | 26-04-2026",
    "talk show",
    35,
    "no, date",
    "You are from a certain environment... You come. Then you go to the public. That is a different *muhawal*. How, in this thing… You adjust yourself. It's a little"
   ]
  ],
  "notes": [
   {
    "column": "story id",
    "note": "The video ID plus the unit's position in the video (\"#s02\" is the third unit). Unique within a dataset snapshot."
   },
   {
    "column": "segment range",
    "note": "First and one-past-last translated segment of the unit, counted from zero. Stance chunks count from one and include the last segment."
   },
   {
    "column": "regime",
    "note": "Bulletin, mixed, talk show, or short clip, assigned automatically from the unit's audio and speaking structure. Use video titles if you need actual programme types."
   },
   {
    "column": "speakers",
    "note": "Number of speaker labels in the unit, from automatic diarization. 76% of units have one, and none has more than five."
   },
   {
    "column": "kept paper",
    "note": "Our study's inclusion rule. The drop reason names the first filter a unit fails: garbled text, boilerplate, no issue, outside the ten channels, outside 1 July 2024 to 9 February 2026, or Samaa before 1 September 2025."
   },
   {
    "column": "text",
    "note": "English machine translation of the Urdu speech, uncleaned. Fragments and garbled lines are common."
   }
  ],
  "fine": "The remaining 35 columns store video and segment IDs, timestamps, and international comparison fields that are empty on Pakistani rows (window, piece, live football, original text)."
 }
};
