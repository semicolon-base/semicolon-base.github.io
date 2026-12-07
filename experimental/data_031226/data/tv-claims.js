// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, the extraction run books, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-claims",
 "kind": "Derived data",
 "family": "TV",
 "title": "Factual claims from Pakistani TV news",
 "facts": [
  "<b>16.3 million claims</b> extracted from 2.81M story units across <span data-tip=\"ARY News, Geo News, Dunya News, Express News, BOL News, Aaj News, Hum News, Samaa, 24 News, and PTV News.\" tabindex=\"0\">ten Pakistani news channels</span>",
  "Extracted by <span data-tip=\"An open-weights model reading each unit's Urdu transcript and English translation together.&#10;&#10;We only ran basic automated checks verifying that quoted evidence appears in the story and parsing numeric quantities. Planned follow-up checks (entailment verification, a second attribution pass, and a recheck) weren't run.\" tabindex=\"0\"><b>Qwen3-14B</b></span>, without <b>human review</b>",
  "Stores each <b>claim</b> with its <span data-tip=\"Predicate, agent, patient, place, time, polarity, modality, and quantity, each filled in by the model.\" tabindex=\"0\"><b>structured fields</b></span>, <b>attribution</b>, and quoted evidence",
  "Summarized in <b>English</b>, with supporting quotes in both <b>Urdu</b> and English",
  "Covers broadcasts from <b>May 2024 through May 2026</b>, though eight channels end in February 2026"
 ],
 "actions": [
  {
   "label": "Explore the data",
   "tip": "Not connected yet. Search and count the claims.",
   "primary": true
  },
  {
   "label": "Request access",
   "tip": "Not connected yet. The claims are not public."
  },
  {
   "label": "See results",
   "tip": "Not connected yet. What has been found with it."
  },
  {
   "label": "Learn more",
   "tip": "Not connected yet. How it was extracted and built."
  }
 ],
 "coverage": {
  "label": "Coverage by channel",
  "firstMonth": "2024-05",
  "unit": "claims",
  "series": [
   {
    "name": "ARY News",
    "total": 2734439,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     108390,
     131923,
     130768,
     132956,
     138180,
     144050,
     141587,
     120443,
     145438,
     132291,
     126584,
     129499,
     158894,
     156341,
     159993,
     162147,
     154148,
     158690,
     173238,
     28879,
     0,
     0,
     0
    ]
   },
   {
    "name": "Geo News",
    "total": 2713380,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     121559,
     125797,
     135123,
     141078,
     144158,
     146025,
     146736,
     127449,
     141506,
     130324,
     137110,
     137806,
     144288,
     158910,
     153577,
     158470,
     135378,
     146463,
     145795,
     35828,
     0,
     0,
     0
    ]
   },
   {
    "name": "Dunya News",
    "total": 2502409,
    "span": "2024 to 2026",
    "counts": [
     0,
     38280,
     122190,
     111332,
     115690,
     121666,
     125208,
     128166,
     142290,
     113926,
     121732,
     130852,
     124893,
     124642,
     132643,
     133255,
     125785,
     134946,
     131954,
     139821,
     141535,
     41603,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "total": 2080396,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     52358,
     102036,
     101447,
     106853,
     113106,
     107052,
     119507,
     111645,
     108713,
     113123,
     113425,
     114084,
     125680,
     127153,
     126212,
     105874,
     99989,
     104623,
     103084,
     24432,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "total": 1944647,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     85072,
     104992,
     100963,
     107983,
     113122,
     100437,
     111194,
     94855,
     98325,
     105855,
     116453,
     105911,
     107180,
     94791,
     97176,
     93057,
     90642,
     93736,
     96924,
     25979,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj News",
    "total": 1420734,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     19889,
     65377,
     63526,
     67076,
     65752,
     75877,
     72704,
     64642,
     50562,
     66644,
     62512,
     68302,
     92501,
     89865,
     88431,
     86779,
     83932,
     90507,
     101120,
     44736,
     0,
     0,
     0
    ]
   },
   {
    "name": "Hum News",
    "total": 1174920,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     39900,
     66871,
     56082,
     62102,
     63306,
     58566,
     61713,
     57787,
     56020,
     63461,
     59786,
     55215,
     69137,
     61028,
     48546,
     58943,
     64603,
     66648,
     80074,
     25132,
     0,
     0,
     0
    ]
   },
   {
    "name": "Samaa",
    "total": 822939,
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
     40044,
     147883,
     136945,
     134554,
     151832,
     170295,
     40602,
     0,
     0,
     784
    ]
   },
   {
    "name": "24 News",
    "total": 684813,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1731,
     2337,
     1713,
     1453,
     1710,
     2191,
     1940,
     1539,
     1510,
     2459,
     66570,
     69693,
     65154,
     77415,
     72019,
     73090,
     70560,
     75522,
     77029,
     19178,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "total": 223306,
    "span": "2024 to 2025",
    "counts": [
     5591,
     29803,
     32093,
     22774,
     18928,
     12420,
     16642,
     28643,
     20926,
     19919,
     8059,
     7508,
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
   "label": "Audited against transcripts",
   "value": "No",
   "tip": "Human reviewers haven't checked the extracted claims or their attributions; our internal review form collected no responses."
  },
  {
   "label": "Latest claim",
   "value": "May 2026",
   "tip": "Newest claims are from 5 May 2026 (all 784 May claims come from Samaa). Eight channels end on 9 February 2026, and PTV News stops in April 2025."
  },
  {
   "label": "Topics & entities tagged",
   "value": "Yes",
   "tip": "Every claim inherits its story unit's agenda issue (71 values) and domain. Agents and places are free text and aren't linked to an entity registry."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "No",
   "tip": "Claims and quoted evidence are derived from copyrighted broadcasts collected for research, so we can't share them publicly."
  }
 ],
 "samples": {
  "label": "Sample claims",
  "items": [
   {
    "excerpt": "پارلیمان کے اندر بھی جواب نہیں دیتے",
    "source": "Dunya News",
    "title": "They don't even answer inside the parliament.",
    "note": "14 Sep 2024 · own voice"
   },
   {
    "excerpt": "پچھلے دنوں صدر آصف علی زدادی صاحب کے حوالے سے خبریں آئیں",
    "source": "ARY News",
    "title": "News has come regarding President Asif Ali Zardari in the past few days.",
    "note": "7 Aug 2025 · reported, named source"
   },
   {
    "excerpt": "کے ذریعے عدلیہ کو کنٹرول کیا گیا",
    "source": "24 News",
    "title": "The judiciary was controlled through [something].",
    "note": "11 Nov 2025 · own voice, aired twice"
   },
   {
    "excerpt": "عاصم منیر دوہزار تیس تک فوج کے سبرہ ہوں گے",
    "source": "ARY News",
    "title": "Asim Munir will be the COAS until 2023.",
    "note": "4 Dec 2025 · Urdu says 2030 · 22% flagged unsure"
   }
  ]
 },
 "questions": [
  "How often does each channel <b>attribute claims</b> to a named source?",
  "Who shows up most often as the <b>subject or actor</b> of claims on each channel?",
  "Do some channels <b>hedge or attribute</b> claims more often than they state them outright?",
  "Which claims aired across <b>several channels</b> on the same day?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "Extracted claims and attributions remain unverified by human annotators",
   "<b>Own voice</b>: <span data-tip=\"13.16M of 16.30M claims. Even a claim spoken by a guest is labelled own voice if the detector misses a quoting cue, which can reverse rankings across channels.\" tabindex=\"0\">81% of claims</span> are labelled own voice, which only means no quoting cue was detected",
   "<b>PTV News</b>: only partly processed by design; 117,600 units were never attempted and 14% of attempts failed",
   "<b>24 News</b> (before May 2025) and <b>Samaa</b> (before Aug 2025): few or no claims extracted",
   "<b>Missing agents</b>: <span data-tip=\"5.73M claims have an empty agent field, and another 1.64M use a pronoun or the word 'unknown'.\" tabindex=\"0\">empty on 35% of claims</span>, and often just a pronoun when filled",
   "<b>Polarity and numbers</b>: noisy; <span data-tip=\"Rephrasing a single sentence can flip its polarity, and the number parser merges ranges into one figure.\" tabindex=\"0\">\"eight to ten people\" gets parsed as 18</span>"
  ]
 },
 "qa": [
  {
   "q": "Does this cover every story on these channels?",
   "a": "It doesn't cover every broadcast. Our extractor ran on 3.40M story units, producing claims for 2.81M of them. Most of PTV News wasn't attempted, talk shows were skipped by design, and eight channels end on 9 February 2026."
  },
  {
   "q": "Which model extracted the claims, and what checked them?",
   "a": "We extracted the claims in three passes using Qwen3-14B, an open-weights model. Only automated consistency checks ran: the quoted English evidence matches the story text on 98.9% of claims, and the Urdu evidence matches on 97.2%. We didn't run entailment verification, a second attribution pass, or human review."
  },
  {
   "q": "Does a unit with no claims mean nothing was said?",
   "a": "A story unit without claims doesn't always mean nothing was said. Out of the units we ran, 458,438 returned zero claims and 15,443 failed during extraction, while unattempted units have no row at all. Our companion status table, tv-claims-stories, separates those three cases."
  },
  {
   "q": "Is one row one statement?",
   "a": "Each row is usually a single sentence of about 65 characters. When the same channel repeats a claim on the same day, we collapse the repeats into one row with a repeat count, reducing 18.68M raw extractions to 16.30M rows."
  },
  {
   "q": "Are the claims true?",
   "a": "These claims haven't been fact-checked. The extractor records what was said on air, not whether it's true, and many entries are routine or trivial remarks. The model itself flagged 22% of claims as uncertain."
  },
  {
   "q": "Can this dataset be shared outside semicolon?",
   "a": "We can't release this dataset outside semicolon because the claims and evidence quotes are derived from copyrighted broadcasts collected for research."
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
    "tip": "Date of the story unit",
    "width": "10%"
   },
   {
    "name": "claim",
    "tip": "The claim as the model wrote it, in English",
    "width": "24%"
   },
   {
    "name": "agent",
    "tip": "Who or what the claim is about, as the model filled it",
    "width": "11%"
   },
   {
    "name": "modality",
    "tip": "Asserted, reported, hedged, hypothetical, or denied",
    "width": "9%"
   },
   {
    "name": "attribution",
    "tip": "Own voice, named source, or undetermined",
    "width": "11%"
   },
   {
    "name": "evidence",
    "tip": "The Urdu span the claim rests on",
    "width": "24%"
   }
  ],
  "rows": [
   [
    "Samaa",
    "2025-10-28",
    "The remains returned yesterday were part of the bodies that were given previously.",
    "(empty)",
    "asserted",
    "own voice",
    "کل جو باقیات واپس کی وہ پہلے دی گئی لاشوں کا حصہ تھی"
   ],
   [
    "ARY News",
    "2025-08-22",
    "They come inside, within a safe environment, to Stout.",
    "they",
    "asserted",
    "own voice",
    "تاکہ یہ ایک سیف انوائرمنٹ کے اندر سٹوٹ کے اندر آئے"
   ],
   [
    "Geo News",
    "2024-10-23",
    "In October, at eight o'clock, Belgium's theatre play 'Party Revolution' will be performed.",
    "(empty)",
    "asserted",
    "own voice",
    "اکتوبر کو رات آٹھ بجے بیلجیم کا تھیئرٹر پلے بارٹی ریولوشن"
   ],
   [
    "ARY News",
    "2024-08-29",
    "The university also received angry, demanding emails.",
    "unknown",
    "reported",
    "named source",
    "یونیورسٹی کو غصے سے بھری مطالب ایمیلز بھی ملی"
   ],
   [
    "Geo News",
    "2025-07-07",
    "There are still fifty more buildings in Lyari that are dilapidated.",
    "(empty)",
    "asserted",
    "own voice",
    "ابھی بھی پچاس ایسی عمارتیں اور ہیں لیاری میں جو مخدوش ہیں"
   ],
   [
    "Aaj News",
    "2025-12-21",
    "Since the ceasefire, the death toll has exceeded four hundred.",
    "death toll",
    "asserted",
    "own voice",
    "جنگ بندی موہدے کے بعد سے شہدتی چار سو سے زائد ہو گئی"
   ]
  ],
  "notes": [
   {
    "column": "claim",
    "note": "One falsifiable statement, written in English by the model from the Urdu transcript and its translation. Placeholders like [something] mark words the model could not fill."
   },
   {
    "column": "agent",
    "note": "Free text from the model. Empty on 35% of claims, shown here as (empty)."
   },
   {
    "column": "attribution",
    "note": "\"Own voice\" means the cue detector found no quoting cue. It does not mean the channel itself asserted the claim."
   },
   {
    "column": "evidence",
    "note": "Spans copied by the model from the Urdu transcript and the English translation. A check flags spans that do not match the story: 1.1% of English and 2.8% of Urdu."
   },
   {
    "column": "repeat count",
    "note": "How many times the same claim aired on one channel on one day, folded into this row."
   },
   {
    "column": "flags",
    "note": "Automated warnings such as a generic agent, a disputed attribution or polarity, or a number that differs between the Urdu and English text."
   },
   {
    "column": "issue",
    "note": "The agenda issue of the story unit, from the agenda layer."
   }
  ],
  "fine": "The remaining 47 columns store the other extracted fields (predicate, patient, place, time, quantity), model confidence, IDs, event links, and pipeline metadata."
 }
};
