// One data sheet. Every fact here comes from the dataset card, its METHODS.md, the build note, the findings page, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-translations",
 "kind": "Derived data",
 "family": "TV",
 "title": "English translations of Pakistani and foreign TV news",
 "facts": [
  "<b>54.3 million translated segments</b> from <span data-tip=\"510,315 translation files, one per video. 651 are empty, leaving 509,664 videos with translated rows.&#10;&#10;Covers ten Pakistani channels plus 21 channels across Brazil, Germany, Bangladesh, the United States, India, Britain, and Turkey.\" tabindex=\"0\">510,315 TV transcripts</span>",
  "Translated mostly by <b>Gemma 3 27B</b>, with <span data-tip=\"Llama 3.1 70B translated 21,000 Geo News videos (2.01M rows), and Gemma 4 31B translated 14,565 Bangladeshi videos.&#10;&#10;Neither human reviewers nor a second model have audited the English output; we only verified that file and model counts match our logs.\" tabindex=\"0\">two other models</span> used on Geo News and Bangladesh",
  "Pairs the <b>original transcript</b> with its <b>English translation</b>, start time, and any <span data-tip=\"Short remarks added by the model on 27% of Pakistani rows, usually flagging a sentence that trails off, a misheard word, or English spoken inside Urdu.\" tabindex=\"0\"><b>translator's note</b></span>",
  "Covers <b>Pakistani channels</b> (52.8M rows) alongside <span data-tip=\"Brazil (787,014), Germany (478,443), Bangladesh (236,919), the United States (13,856), India (6,448), Britain (500), and Turkey (70). Source languages are Portuguese, German, Bengali, English, Hindi, and Turkish.\" tabindex=\"0\"><b>seven comparison countries</b></span> (1.52M)",
  "Covers broadcasts from <b>May 2024 to May 2026</b>, with nine Pakistani channels ending in February 2026"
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
  "label": "Coverage by country",
  "firstMonth": "2024-05",
  "unit": "segments",
  "series": [
   {
    "name": "Pakistan",
    "total": 52801364,
    "span": "2024 to 2026",
    "counts": [42301, 368422, 1945984, 2247659, 2287009, 2312156, 2258465, 2432876, 2446101, 2183282, 2324647, 2487267, 2829944, 2779513, 2733616, 2861426, 3331241, 3326531, 3187292, 3381845, 3362548, 943134, 185851, 207344, 29247]
   },
   {
    "name": "Brazil",
    "total": 787014,
    "span": "2024 to 2025",
    "counts": [0, 0, 0, 0, 0, 206194, 0, 0, 0, 148001, 53296, 0, 0, 194433, 0, 0, 0, 0, 185090, 0, 0, 0, 0, 0, 0]
   },
   {
    "name": "Germany",
    "total": 478443,
    "span": "2024 to 2025",
    "counts": [0, 0, 0, 0, 0, 91647, 0, 0, 0, 73848, 36246, 0, 0, 116243, 0, 0, 0, 0, 153166, 7293, 0, 0, 0, 0, 0]
   },
   {
    "name": "Bangladesh",
    "total": 236919,
    "span": "2024 to 2025",
    "counts": [0, 0, 0, 0, 0, 54126, 0, 0, 0, 44095, 16064, 0, 0, 57228, 0, 0, 0, 0, 64248, 213, 0, 0, 0, 0, 0]
   },
   {
    "name": "United States",
    "total": 13856,
    "span": "2024 to 2025",
    "counts": [0, 0, 0, 0, 0, 5181, 0, 0, 0, 3384, 0, 0, 0, 4923, 0, 0, 0, 0, 368, 0, 0, 0, 0, 0, 0]
   },
   {
    "name": "India",
    "total": 6448,
    "span": "2024 to 2025",
    "counts": [0, 0, 0, 0, 0, 5436, 0, 0, 0, 699, 160, 0, 0, 74, 0, 0, 0, 0, 79, 0, 0, 0, 0, 0, 0]
   },
   {
    "name": "Britain",
    "total": 500,
    "span": "Oct 2024",
    "counts": [0, 0, 0, 0, 0, 500, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
   },
   {
    "name": "Turkey",
    "total": 70,
    "span": "Nov 2025",
    "counts": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 70, 0, 0, 0, 0, 0, 0]
   }
  ]
 },
 "status": [
  {
   "label": "Actively updating",
   "value": "No",
   "tip": "Snapshot of all translation files available on 30 Nov 2026; files added later aren't included."
  },
  {
   "label": "Audited against human translations",
   "value": "No",
   "tip": "We haven't evaluated translation quality against human translations. Spot checks confirmed that 199,852 of 199,999 sampled rows match the source text in the current transcript."
  },
  {
   "label": "Latest video",
   "value": "May 2026",
   "tip": "Newest translated video is from PTV News on 5 May 2026 (by upload date). The other nine Pakistani channels end by 9 Feb 2026."
  },
  {
   "label": "Topics & entities tagged",
   "value": "No"
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "No",
   "tip": "These translations come from copyrighted TV broadcasts collected for research and aren't cleared for public release."
  }
 ],
 "samples": {
  "label": "Sample translated segments",
  "items": [
   {
    "excerpt": "اسلام علیکم خوش آمدی صبح خیر دنیا بول ہے کے ساتھ میں ہوں سید فیصل کریم",
    "source": "BOL News",
    "title": "Assalamu alaikum, welcome. Good morning, Dunia Bol is with me, Syed Faisal Karim.",
    "note": "16 Jan 2026 · Gemma 3"
   },
   {
    "excerpt": "تک تو آپ کو سٹیبلیٹی اور کنسسٹنسی نظر آ رہی ہے پاکستان کی",
    "source": "Geo News",
    "title": "So far, you see stability and consistency in Pakistan's",
    "note": "4 Dec 2025 · Llama 3.1"
   },
   {
    "excerpt": "নেত্রকনায় দোলিতো সম্প্রদায়ের ঘার বারে উছেদের অভিজো কোঠেছে স্থানিয় প্রভাপ শালেদের বিরোথে",
    "source": "Channel 24",
    "title": "An eviction campaign has been launched against the homes of the Dalit community in Netrakona",
    "note": "16 Jun 2025 · Gemma 4"
   },
   {
    "excerpt": "Jogo parado, a falta na ponta esquerda, bem próximo ali da lateral do gramado e na cobrança com ele.",
    "source": "Jovem Pan News",
    "title": "Jogo parado, a falta na ponta esquerda, bem próximo ali da lateral do gramado",
    "note": "28 Feb 2025 · left in Portuguese · 111,090 Brazilian rows like this"
   }
  ]
 },
 "questions": [
  "How do Pakistani channels compare with <b>Brazilian and German news</b> on shared global stories during the sampled weeks?",
  "Which <b>political terms and slogans</b> appear most often across Pakistani channels during major news cycles?",
  "Which <b>English words</b> do Urdu anchors and guests switch into most often on air?",
  "How quickly do <b>breaking stories</b> spread from one Pakistani channel to the others?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "Translation accuracy hasn't been audited by bilingual reviewers",
   "<b>Geo News</b> (Jul 2025 to Jan 2026): <span data-tip=\"Llama 3.1 translated 21,000 of 76,971 Geo News videos (2.01M rows), while every other Pakistani channel used Gemma 3 throughout. Keep this model split in mind when comparing Geo News against other channels.\" tabindex=\"0\">21,000 videos</span> were translated by Llama 3.1 instead of Gemma 3",
   "<b>Brazil and Germany</b>: <span data-tip=\"Because the prompt assumed Urdu input, the English column copies the source text word for word on 111,090 Brazilian and 23,413 German rows. All 15 sampled rows were untranslated Portuguese or German.\" tabindex=\"0\">14% and 5% of rows</span> were left untranslated",
   "<b>24 News HD</b>: <span data-tip=\"14,951 videos were transcribed as Hindi in Devanagari script and never translated; in total, 16,561 24 News videos lack translations.\" tabindex=\"0\">16,561 videos</span> were never translated",
   "<b>Proper names</b>: often mangled in transcription and translation (such as \"Yameen Gardeh Poor\" for Ali Amin Gandapur), so always join on video ID rather than names",
   "<b>132 re-transcribed videos</b> (88 on PTV News): translated before their transcripts were redone, so 44,712 rows may not align cleanly"
  ]
 },
 "qa": [
  {
   "q": "Does this cover every transcript?",
   "a": "It includes every translation file we had on 30 Nov 2026, not every video we transcribed. 24 News HD alone has 16,561 untranslated videos, and translations stored only on another compute cluster aren't included here."
  },
  {
   "q": "Which model translated, and what checked it?",
   "a": "Gemma 3 27B translated 96% of all rows (52.1M), while Llama 3.1 70B handled 21,000 Geo News videos and Gemma 4 31B handled 14,565 Bangladeshi videos. We haven't audited the English translations themselves; we only verified that file counts, model counts, and source texts match our transcripts and logs."
  },
  {
   "q": "What are the translator's notes?",
   "a": "They are brief remarks the model added on 27% of Pakistani rows, usually flagging a trailing sentence, a misheard word, or English spoken inside Urdu. Gemma 4 added a note to 99.7% of Bangladeshi rows, mostly pointing out that the source text is Bengali rather than Urdu."
  },
  {
   "q": "Why is Bengali or German text in a field called original_urdu?",
   "a": "Older translation files stored every source transcript in a column named original_urdu regardless of language, including all 236,919 Bangladeshi rows. Newer international files use original_text instead (1.05M rows)."
  },
  {
   "q": "Can I rely on the dates?",
   "a": "Dates are generally reliable to the day and come from each video's upload date, though 305,663 Pakistani rows (3,153 videos, mostly Geo News) have no date. Note that the timestamp column records when we ran the translation (June to September 2026), not when the video was uploaded."
  },
  {
   "q": "Can this dataset be shared outside semicolon?",
   "a": "We can't release the raw translated text publicly because it is derived from copyrighted broadcasts collected for research."
  }
 ],
 "table": {
  "label": "Table preview",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel, from the video table",
    "width": "10%"
   },
   {
    "name": "date",
    "tip": "Upload date of the video",
    "width": "11%"
   },
   {
    "name": "model",
    "tip": "Model that wrote the translation file",
    "width": "9%"
   },
   {
    "name": "start",
    "tip": "Seconds from the start of the video",
    "width": "7%"
   },
   {
    "name": "source",
    "tip": "Transcript text the model translated",
    "width": "22%"
   },
   {
    "name": "english",
    "tip": "English translation",
    "width": "22%"
   },
   {
    "name": "notes",
    "tip": "The translator's own remark, often empty",
    "width": "19%"
   }
  ],
  "rows": [
   [
    "PTV News",
    "2025-01-19",
    "Gemma 3",
    1825.45,
    "کہ وہ گورنمنٹ کے ساتھ سپورٹ کریں",
    "that they support the government.",
    ""
   ],
   [
    "PTV News",
    "2025-12-22",
    "Gemma 3",
    901.11,
    "جو ہماری حکومت تھی ان کی پالیسیز یہ تھی کہ ہم نے اپنی فارن پالیسی",
    "The policies of our government were that we had a foreign policy…",
    ""
   ],
   [
    "ARY News",
    "2026-01-04",
    "Gemma 3",
    657.44,
    "ایر انڈیا کی پرواز نشے میں دھت پائلٹ کی وجہ سے کینیڈا کے ہوای اڈے پر روکی گئی",
    "Air India's flight was stopped at a Canadian airport due to a pilot who was intoxicated.",
    ""
   ],
   [
    "ARY News",
    "2024-08-09",
    "Gemma 3",
    200.12,
    "کیونکہ یہ موقع ڈونڈ رہے تھے I used to say hope is a bad strategy لیکن امید کر رہے ہیں",
    "Because they were looking for an opportunity. I used to say hope is a bad strategy, but we are still hoping.",
    ""
   ],
   [
    "BOL News",
    "2024-10-07",
    "Gemma 3",
    231.83,
    "کو عرش کیا جاتا کون سا اسمان ٹوٹنا تھا آپ کو وہی دلیری سے سارے",
    "Someone was saying, what sky was going to fall? You, with the same courage, [addressed] everyone.",
    "The beginning of the segment is slightly garbled. …"
   ],
   [
    "Geo News",
    "2025-04-29",
    "Gemma 3",
    17.53,
    "میڈیا سے گفتگو میں فیصل چودری نے کہا ہے کہ بانی پی ٹی آئی نے کہا ہے کہ ہم بھارت کے خلاف متحد ہیں",
    "During a conversation with the media, Faisal Chaudhry said that the founder of PTI said that we are united against India.",
    ""
   ]
  ],
  "notes": [
   {
    "column": "source",
    "note": "Stored in original_urdu in older files and original_text in newer international ones, regardless of language. Matches the current transcript on 99.9% of sampled rows."
   },
   {
    "column": "english",
    "note": "Machine output, unedited. Empty on 1,815 rows. On some foreign rows it repeats the source text untranslated."
   },
   {
    "column": "notes",
    "note": "Written by the translating model. Gemma 3 adds one to 29% of its rows, Llama 3.1 to 4%, Gemma 4 to almost all."
   },
   {
    "column": "corrected urdu",
    "note": "A cleaned Urdu text, present only in the Llama files (2.01M rows)."
   },
   {
    "column": "start matches segment",
    "note": "True when the start time agrees with the current transcript to within 0.011 s. False on 44,712 rows."
   },
   {
    "column": "timestamp",
    "note": "When the translation was made, not when the video was uploaded."
   }
  ],
  "fine": "The remaining 22 columns are self-explanatory (end time, speaker, video id) or pipeline metadata (source folder, file name, join flags)."
 }
};
