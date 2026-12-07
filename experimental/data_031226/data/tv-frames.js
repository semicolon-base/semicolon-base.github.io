// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build note, the findings page, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-frames",
 "kind": "Derived data",
 "family": "TV",
 "title": "Frame labels for Pakistani TV news story units",
 "facts": [
  "<b>4.27 million story units</b> across <span data-tip=\"Geo News, ARY News, Express News, Dunya News, BOL News, Aaj TV, Hum News, PTV News, Samaa TV, and 24 News HD.\" tabindex=\"0\">ten Pakistani TV news channels</span>, with one frame label per unit",
  "Labelled by <span data-tip=\"Qwen3-32B (at temperature 0) read each unit's English transcript using codebook v2.0.&#10;&#10;We combined several labelling runs into one table, with a run column recording which pass produced each row.\" tabindex=\"0\"><b>a language model</b></span> using a <span data-tip=\"14 core frames (political, economic, security and defense, and others) plus eight Pakistan-specific frames (such as cricket nationalism and India as an enemy), and a 'none' category.\" tabindex=\"0\"><b>22-frame codebook</b></span>",
  "Records a <b>primary frame</b>, up to three <b>secondary frames</b>, a runner-up, and a model confidence score",
  "<span data-tip=\"89.3% covers all 4.15M kept, labelled units. Across the 3.33M labelled public-affairs units in our study sample, the share is 95.2%. Our study's &quot;89% framed&quot; figure refers to the first number.\" tabindex=\"0\"><b>89.3% of kept units</b></span> receive a frame; the rest are marked <b>none</b>",
  "Covers <b>25 months</b> from May 2024 to May 2026, with eight channels stopping in February 2026"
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
   "label": "Audited by hand",
   "value": "No",
   "tip": "Human reviewers haven't labelled a reference set yet. Against a 1,000-unit reference labelled by Claude Opus (from August 2025), our labels agree at kappa 0.618 (64.9% exact match)."
  },
  {
   "label": "Latest unit",
   "value": "May 2026",
   "tip": "Newest units are from 5 May 2026, on PTV News and Samaa TV. The other eight channels end on 9 Feb 2026. Dates come from the broadcast video's upload date."
  },
  {
   "label": "Topics & entities tagged",
   "value": "Issues only",
   "tip": "Each unit includes its agenda issue and a short subject line from our issue labels, with no named entities tagged."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "No",
   "tip": "These frame labels are derived from copyrighted broadcasts collected for research, so we can't release the dataset publicly."
  }
 ],
 "samples": {
  "label": "Sample story units",
  "items": [
   {
    "excerpt": "The sentences of nineteen convicts in the Nowshera incident have been commuted. The due process of law has been completed. The accused were sentenced to two years...",
    "source": "Express News",
    "title": "Commuted sentences, May 9th incident convicts",
    "note": "2 Jan 2025 · legality_jurisprudence"
   },
   {
    "excerpt": "The Deputy Prime Minister and Foreign Minister Ishaq Dar said that there are neither negotiations with PTI happening, nor is there any possibility of them. Let the case of...",
    "source": "Geo News",
    "title": "PTI negotiations, Swat law, Oxford election",
    "note": "8 Sep 2024 · political"
   },
   {
    "excerpt": "Ahsan reduced his socializing and meeting with his friend due to a demand for a refund. Upon which Abdullah's annoyance and anger were increasing. One day, Abdullah called Ahsan.",
    "source": "Express News",
    "title": "Dispute over money and friendship",
    "note": "29 Dec 2024 · none"
   },
   {
    "excerpt": "Three courts have given verdicts, a total of ninety-six. The verdict for the three cases on 9th May has been announced. One hundred sixty-six people have been Punishments...",
    "source": "Geo News",
    "title": "May 9th verdicts and sentences given",
    "note": "31 Jul 2025 · none · flagged not readable"
   }
  ]
 },
 "questions": [
  "How does the share of <b>security and defense</b> framing shift from month to month?",
  "Which frames show up in <b>talk shows</b> far more often than in news bulletins?",
  "Which <b>secondary frames</b> most often appear alongside political framing?",
  "How do channels frame stories about the <b>cost of living</b> week by week?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "We haven't yet benchmarked accuracy against a <b>human-labelled reference</b>",
   "<b>Confidence filtering</b>: <span data-tip=\"Keeping only rows with confidence 4 or 5 drops 48.4% of labelled units. In our checks, that drops 'none' from 11.83% to 4.87% and pushes the India frame from 3.00% to 4.96%.\" tabindex=\"0\">filtering by confidence skews the frame mix</span>, so report frames unfiltered",
   "<b>Geo News, PTV News, and Samaa TV</b>: account for <span data-tip=\"6,214 units have no usable label: 3,462 hit the model's output length limit, 2,613 returned no result, and 139 failed for other reasons.\" tabindex=\"0\">5,139 of the 6,214 units</span> without a usable label",
   "<b>24 News HD</b> (July 2024 to April 2025): drops below 1,000 units a month",
   "<b>Samaa TV</b>: begins in August 2025, with zero units in March and April 2026",
   "<b>Programme filler</b>: <span data-tip=\"Units tagged as programme filler in the agenda layer. Out of 310,977 with a usable label, 95,396 were assigned a frame other than none.\" tabindex=\"0\">95,396 filler units</span> still get assigned a frame"
  ]
 },
 "qa": [
  {
   "q": "Does this cover every story unit?",
   "a": "Every Pakistani story unit has a row here, totalling 4,266,850 units. Only 6,214 of them (0.15%) lack a usable label, mostly on Geo News, PTV News, and Samaa TV. Eight channels stop in February 2026, leaving only PTV News and Samaa TV in the final three months."
  },
  {
   "q": "Which framed share should I cite?",
   "a": "It depends on the denominator. Across all kept, labelled units, 89.3% have a frame other than none; across the 3.33M labelled public-affairs units in our study, the share is 95.2%. Our study's \"89% framed\" figure uses the broader base, even though the surrounding text refers to public-affairs segments."
  },
  {
   "q": "How accurate are the labels?",
   "a": "We don't have a human accuracy benchmark yet. Against a 1,000-unit reference labelled by Claude Opus (from August 2025), our production labels reach a kappa of 0.618, and repeating the same setup twice disagrees on 13.3% of units. Both the 1,000-unit reference set and the 500 Claude-labelled gold units are documented on our TV evaluation and reference sheet."
  },
  {
   "q": "Can I filter on confidence?",
   "a": "We advise against filtering on confidence. Keeping only confidence scores of 4 or 5 drops nearly half the units and distorts the frame distribution, inflating the India frame by about 65% relative to the full dataset. Report frames unfiltered."
  },
  {
   "q": "What are the 22 frames?",
   "a": "The codebook defines 14 core frames (such as political, economic, and security and defense) and eight local frames (such as cricket nationalism and honour). Every local frame rolls up to a core parent in the core_frame column. Codebook v2.0 is written in prose only, without a machine-readable lookup list."
  },
  {
   "q": "Can this dataset be shared outside semicolon?",
   "a": "We can't share this dataset publicly because the labels are built directly on copyrighted broadcasts collected for research and aren't cleared for release."
  }
 ],
 "table": {
  "label": "Table preview",
  "columns": [
   {
    "name": "channel",
    "tip": "TV news channel",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "Date of the broadcast video",
    "width": "11%"
   },
   {
    "name": "format",
    "tip": "Bulletin, talk show, mixed, or short clip",
    "width": "9%"
   },
   {
    "name": "subject",
    "tip": "Short subject line from the agenda labels",
    "width": "22%"
   },
   {
    "name": "frame",
    "tip": "Primary frame, or none",
    "width": "17%"
   },
   {
    "name": "secondary",
    "tip": "Up to three secondary frames",
    "width": "15%"
   },
   {
    "name": "runner-up",
    "tip": "The frame that came second",
    "width": "15%"
   }
  ],
  "rows": [
   [
    "BOL News",
    "2025-05-10",
    "bulletin",
    "pakistan military response to attacks",
    "india_enemy_sovereignty_threat",
    "null",
    "security_defense"
   ],
   [
    "Hum News",
    "2025-11-02",
    "bulletin",
    "pakistan wins t20 series south africa",
    "none",
    "null",
    "cricket_nationalism_honour"
   ],
   [
    "Geo News",
    "2025-10-21",
    "bulletin",
    "border ceasefire violation and lahore smog",
    "security_defense",
    "health_safety",
    "health_safety"
   ],
   [
    "Geo News",
    "2025-05-01",
    "mixed",
    "cricket bowling performance and player changes",
    "cricket_nationalism_honour",
    "null",
    "cultural_identity"
   ],
   [
    "24 News HD",
    "2025-07-01",
    "bulletin",
    "rising sugar prices in lahore stores",
    "economic",
    "null",
    "null"
   ],
   [
    "Samaa TV",
    "2026-01-25",
    "bulletin",
    "pakistan world cup cricket squad",
    "cricket_nationalism_honour",
    "null",
    "none"
   ]
  ],
  "notes": [
   {
    "column": "format",
    "note": "Broadcast format assigned in the story-units table: bulletin (2.45M), mixed (842K), talk show (734K), and short clip (242K)."
   },
   {
    "column": "frame",
    "note": "One of 22 frames, or none when the unit has no frame. Null when labelling failed (6,214 units)."
   },
   {
    "column": "secondary",
    "note": "Up to three further frames, separated by |. Often repeats the runner-up, so counting both double counts."
   },
   {
    "column": "runner-up",
    "note": "The frame the model ranked second. It also appears in secondary on 1.73M rows."
   },
   {
    "column": "core frame",
    "note": "The primary frame with each local frame rolled up to its core parent, for example cricket_nationalism_honour to cultural_identity."
   },
   {
    "column": "confidence",
    "note": "The model's own 1 to 5 rating. Not a quality score; do not filter on it."
   },
   {
    "column": "kept, ok",
    "note": "kept flags the 4.15M units kept in the story-units table; ok flags rows with a usable label. Framed shares are calculated over kept and ok rows."
   }
  ],
  "fine": "The remaining columns store IDs and join keys (story, video, event, document), the agenda issue and domain, readable and is_framed flags, the labelling run name, finish reason, and unit duration."
 }
};
