// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build note, the findings page, and queries made on 2026-12-01.
window.SHEET = {
 "id": "tv-pk",
 "kind": "Raw data",
 "family": "TV news",
 "title": "TV news from all Pakistani channels",
 "facts": [
  "<b>506,000 videos</b> (55,500 hours of speech) from <span data-tip=\"Geo News, ARY News, Dunya News, BOL News, Aaj News, Express News, 24 News HD, HUM News, Samaa TV, and PTV News.&#10;&#10;2.38M YouTube uploads are catalogued in a companion videos table; these 506,000 are the ones with transcripts.\" tabindex=\"0\">ten Pakistani news channels</span>",
  "Spans <b>May 2024 to May 2026</b>, steady from July 2024 to January 2026",
  "Transcribed from <b>YouTube</b> with <span data-tip=\"Whisper large-v3 via faster-whisper, with the language set by the pipeline rather than detected per video. pyannote assigned speaker turns.&#10;&#10;Channel listings came from YouTube on 20 Oct 2026, topped up by a daily capture until YouTube blocked downloads on 24 Nov 2026.\" tabindex=\"0\"><b>Whisper large-v3</b></span>, with speaker turns from <b>pyannote</b>",
  "Each row is one <b>speech segment</b>: timestamps, <b>speaker label</b>, and <span data-tip=\"Raw Whisper output, uncleaned. 54.1M segments in all, median 3.4 seconds and 55 characters each.&#10;&#10;Titles, dates, and durations sit in a separate videos table, and 490,000 transcribed videos also have English translations in a derived table.\" tabindex=\"0\"><b>raw Urdu text</b></span>",
  "Spoken <b>Urdu</b> across all ten channels, though <b>15,000 videos</b> were decoded in Hindi script",
  "Nine of the ten account for <span data-tip=\"Share of news-channel viewing on TV sets, FY 2023-24: Geo 24.5%, ARY 15.8%, Dunya 9.6%, Samaa 7.0%, Hum News 5.5%, Express 5.4%, 24 News 2.9%, Bol 2.4%, Aaj 2.3%. PTV News is not listed separately.&#10;&#10;Medialogic panel data (urban cable and satellite homes), published by Aurora and Gallup Pakistan, May 2025.\" tabindex=\"0\"><b>75% of TV news viewing</b></span>, and their uploads total <span data-tip=\"Sum of the view counts YouTube listed on 20 Oct 2026, across the 2.34M listed videos with view counts. Geo News 11.2B, Samaa TV 8.5B, ARY News 7.0B, Dunya News 5.7B, 24 News HD 4.5B, BOL News 4.1B, Express News 2.4B, HUM News 0.9B, Aaj News 0.7B, PTV News 0.04B.&#10;&#10;The 506,000 transcribed videos account for 6.0B of these views.\" tabindex=\"0\"><b>45 billion YouTube views</b></span>"
 ],
 "actions": [
  {
   "label": "Explore the data",
   "tip": "Search the transcripts and see trends by channel.",
   "primary": true,
   "href": "explore.html"
  },
  {
   "label": "Request access",
   "tip": "Not connected yet. Raw transcripts stay internal."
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
  "label": "Transcribed videos by channel",
  "firstMonth": "2024-05",
  "unit": "transcribed videos",
  "series": [
   {
    "name": "Geo News",
    "tip": "8,289 hours of speech. Excludes 2,828 undated transcribed videos not plotted by month.",
    "total": 74143,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     3195,
     3106,
     3475,
     3799,
     3966,
     3945,
     3896,
     3621,
     3905,
     3788,
     4159,
     4218,
     4109,
     4712,
     4357,
     4687,
     3828,
     4459,
     2918,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "ARY News",
    "tip": "7,703 hours of speech across 70,884 dated videos.",
    "total": 70884,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     2310,
     2833,
     3052,
     3402,
     3365,
     3278,
     3370,
     3005,
     3293,
     3357,
     3752,
     3923,
     4404,
     4351,
     4402,
     4557,
     4188,
     4087,
     4680,
     1275,
     0,
     0,
     0
    ]
   },
   {
    "name": "Dunya News",
    "tip": "7,518 hours of speech. Excludes 171 undated videos. Roughly 1.25% of downloads grabbed YouTube's AI-dubbed audio track.",
    "total": 69948,
    "span": "2024 to 2026",
    "counts": [
     0,
     1180,
     3744,
     3648,
     2946,
     2937,
     3350,
     3553,
     3835,
     3186,
     3409,
     3559,
     3782,
     3709,
     4019,
     3712,
     3655,
     3645,
     3549,
     3715,
     3769,
     1046,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "tip": "5,637 hours of speech. Excludes 81 undated videos; 54 videos were decoded in Hindi script.",
    "total": 66162,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     3044,
     3669,
     3694,
     3920,
     3790,
     3514,
     3810,
     3250,
     3652,
     3706,
     4374,
     3664,
     3447,
     3118,
     3179,
     3083,
     2883,
     2869,
     2786,
     710,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj News",
    "tip": "4,017 hours of speech; short clips averaging 3.8 minutes.",
    "total": 63813,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1053,
     3460,
     3301,
     3531,
     3601,
     3002,
     3793,
     3305,
     2736,
     3491,
     3293,
     3096,
     3824,
     3816,
     3475,
     3699,
     3438,
     3555,
     3370,
     974,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "tip": "7,023 hours of speech. Excludes 66 undated videos.",
    "total": 62031,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1266,
     2733,
     2958,
     2897,
     2988,
     2764,
     3304,
     3278,
     3609,
     3594,
     3784,
     3701,
     3549,
     3591,
     3692,
     3499,
     3173,
     3618,
     3146,
     887,
     0,
     0,
     0
    ]
   },
   {
    "name": "24 News HD",
    "tip": "4,724 hours of speech, but 14,951 videos (43%) were decoded in Hindi script.",
    "total": 34839,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1261,
     1736,
     1624,
     1791,
     1653,
     1751,
     1777,
     1665,
     1654,
     1754,
     2178,
     1986,
     1896,
     2139,
     1956,
     1874,
     1793,
     1915,
     1916,
     520,
     0,
     0,
     0
    ]
   },
   {
    "name": "HUM News",
    "tip": "3,428 hours of speech.",
    "total": 33455,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     932,
     1573,
     1417,
     1763,
     2001,
     1973,
     1807,
     1522,
     1545,
     1884,
     2007,
     1740,
     1950,
     1628,
     1323,
     1825,
     1985,
     2009,
     2014,
     557,
     0,
     0,
     0
    ]
   },
   {
    "name": "Samaa TV",
    "tip": "2,601 hours of speech. Coverage starts late, on 24 Aug 2025.",
    "total": 18066,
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
     869,
     3384,
     3352,
     3105,
     3382,
     3117,
     857,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "tip": "4,539 hours of speech. Fewer uploads, but videos average 30 minutes each.",
    "total": 9135,
    "span": "2024 to 2026",
    "counts": [
     66,
     402,
     444,
     346,
     342,
     218,
     311,
     424,
     315,
     273,
     194,
     476,
     731,
     529,
     492,
     731,
     362,
     333,
     385,
     352,
     377,
     317,
     293,
     373,
     49
    ]
   }
  ]
 },
 "status": [
  {
   "label": "Actively updating",
   "value": "Yes, slowly",
   "tip": "Snapshot from 30 Nov 2026. New videos arrive slowly since YouTube began blocking downloads on 24 Nov 2026."
  },
  {
   "label": "Collected",
   "value": "Not recorded",
   "tip": "We didn't log when the bulk of the videos were downloaded. We do know the channel listings were pulled on 20 Oct 2026, followed by a daily capture of new uploads until YouTube blocked downloads on 24 Nov 2026."
  },
  {
   "label": "Audited against audio",
   "value": "Partly",
   "tip": "We checked 200 segments against their source transcript files and all matched, but we haven't measured Urdu transcription accuracy against the original audio."
  },
  {
   "label": "Latest transcript",
   "value": "May 2026",
   "tip": "Newest transcribed upload is dated 5 May 2026 on PTV News. The other nine channels stop in January or February 2026; 27,000 later uploads from Oct to Nov 2026 were listed but never transcribed."
  },
  {
   "label": "Cleaned and processed",
   "value": "Yes",
   "tip": "Story units, agenda topics, frames, stance, and English translations live in separate derived tables."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "Yes",
   "tip": "For research. Email hello@semicolon.pk."
  }
 ],
 "samples": {
  "label": "Sample broadcasts",
  "items": [
   {
    "picture": "img/tv-pk/aaj.jpg",
    "focus": "50% 50%",
    "excerpt": "بھارت کے خاص طور پر جو عثمانی جو ان کے مفادات ہیں ان کو بھی نشانہ بنایا جائے گا پھر معاملہ جو ہے وہ ایک ایسی ایک ایسی لارڈ سکیل وار ہوگی",
    "source": "Aaj News",
    "title": "Pakistan Warns India of Severe Consequences Ahead - Breaking - Aaj News",
    "note": "10 May 2025 · 161 s · 40 segments"
   },
   {
    "picture": "img/tv-pk/geo.jpg",
    "focus": "50% 50%",
    "excerpt": "ترجمان دفتر خارجہ کے مطابق پاکستان اور بنگلہ دیش نے دو طرفہ تعاون مزید مضبوط بنانے کے عظم کا اعادہ کیا ہے",
    "source": "Geo News",
    "title": "Phone Call Between Ishaq Dar and Bangladesh Foreign Affairs Advise - Breaking News",
    "note": "no upload date · 35 s · 4 segments"
   },
   {
    "picture": "img/tv-pk/ary.jpg",
    "focus": "50% 50%",
    "excerpt": "چین کے دورے پر معلوم ہوا ان کی سپرین کورٹ میں 367 ججز ہیں چین کی سپریم کورٹ میں کوئی مقدمہ زیر التوہ نہیں",
    "source": "ARY News",
    "title": "ARY News 7 PM Headlines || 6th May 2025 - Seven soldiers martyred in Mach IED blast: ISPR",
    "note": "6 May 2025 · 15 min · 210 segments"
   },
   {
    "picture": "img/tv-pk/n24.jpg",
    "focus": "50% 50%",
    "excerpt": "पाकिसान के अंदर जो पार्टी के हैं, उन सब को कि उन्होंने किसी तरीके से वहाँ से लोगों को इकठा करके लाना है",
    "source": "24 News HD",
    "title": "Ali Amin Gandapur Announced Strong Protest! - Breaking News - 24 News HD",
    "note": "3 Nov 2024 · decoded as Hindi · 14,951 videos like this"
   },
   {
    "picture": "img/tv-pk/bol.jpg",
    "focus": "50% 50%",
    "excerpt": "ہمارا آپریشن بنیان میں مرسو شروع ہوا ہے پانچ بج کے پندر سوہ پانچ بجے اور آپ نے کل عساق دار صاحب کی تقریر سنی ہوگی سوہ آٹھ بجے امریکی جو سیکریٹی آف سٹیٹ ہے",
    "source": "BOL News",
    "title": "Pakistan 26 Places Completely Destroyed In Just 3 Hours | Pak-India Ceasefire | Breaking News",
    "note": "16 May 2025 · 525 s · 184 segments"
   }
  ],
  "aspect": "16/9"
 },
 "questions": [
  "How often did each channel mention <b>the IMF</b>, month by month?",
  "Which channel was first on air with a <b>breaking story</b>?",
  "How many <b>speakers</b> appear in a typical clip on each channel?",
  "How much <b>airtime</b> did each channel give to specific people, parties, or institutions?",
  "Do some channels lean <b>for or against</b> particular parties or the establishment?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "We haven't measured Urdu transcription accuracy against the original audio",
   "<b>24 News HD</b>: <span data-tip=\"14,951 of 34,846 transcribed videos (1.09M segments) uploaded from July 2024 to May 2025 were decoded with Whisper set to Hindi, outputting Urdu speech in Devanagari. 54 BOL News videos share this bug.\" tabindex=\"0\">43% of transcribed videos</span> came out in Hindi script instead of Urdu",
   "<b>Catalogued videos</b>: 1.85M of 2.38M listed uploads have no transcript and no upload date, since they were never downloaded",
   "<b>Post-February 2026</b>: nine channels stop by February 2026; only PTV News continues to May, and June to September 2026 has zero videos",
   "<b>Samaa TV</b>: no transcripts before 24 Aug 2025, covering only 6.2% of its listed uploads",
   "<b>Channel labels</b>: <span data-tip=\"1,486 confirmed mismatches (906 ARY News clips filed under Aaj) plus 768 suspected. This table uses YouTube's channel metadata, so counts differ from older analysis files.\" tabindex=\"0\">2,254 transcribed videos</span> were misfiled under the wrong channel in older files"
  ]
 },
 "qa": [
  {
   "q": "Does this cover everything these channels broadcast?",
   "a": "No. We catalogued 2.38M YouTube uploads across ten channels, but only 506,000 regular videos were downloaded and transcribed; YouTube Shorts (201K) and live streams (110K) were skipped. Coverage is steady from July 2024 to January 2026, then drops off in February."
  },
  {
   "q": "Why does PTV News look so small in the chart?",
   "a": "Because the chart counts videos, not airtime. PTV News uploads full bulletins averaging 30 minutes of speech, compared with 4 to 9 minutes on other channels, so its 9,135 videos still add up to 4,539 hours of speech."
  },
  {
   "q": "Can I track a specific anchor or guest across videos?",
   "a": "No. pyannote assigns anonymous IDs (SPEAKER_00, SPEAKER_01) independently within each video, so SPEAKER_01 in two clips is not the same person. Videos have a median of two speakers and never more than five."
  },
  {
   "q": "How clean are the transcripts, and are there English translations?",
   "a": "We haven't measured transcription accuracy, and Whisper makes frequent mistakes, such as \"ٹرم\" for Trump in the preview below. Roughly 1.25% of Dunya News downloads also pulled YouTube's AI-dubbed audio track instead of the original Urdu. Nearly all transcribed videos (490,000 of 506,000) have machine-translated English versions in a separate table."
  },
  {
   "q": "Can I trust the dates as broadcast times?",
   "a": "Roughly to the day, since they are YouTube upload dates rather than exact air times. Another 3,153 transcribed videos (2,828 on Geo News) have no date at all, and dates mentioned in video titles don't always match the upload date."
  },
  {
   "q": "Can I get access to this data for research purposes?",
   "a": "Yes, email us at hello@semicolon.pk and we will be happy to share this with you!"
  }
 ],
 "table": {
  "label": "Table preview: transcript segments",
  "columns": [
   {
    "name": "channel",
    "tip": "Channel name from YouTube metadata",
    "width": "12%"
   },
   {
    "name": "date",
    "tip": "YouTube upload date",
    "width": "12%"
   },
   {
    "name": "video",
    "tip": "YouTube video ID",
    "width": "13%"
   },
   {
    "name": "start",
    "tip": "Seconds from the start of the video",
    "width": "7%"
   },
   {
    "name": "speaker",
    "tip": "Anonymous speaker label, local to one video",
    "width": "13%"
   },
   {
    "name": "decode",
    "tip": "Language Whisper was forced to decode in",
    "width": "7%"
   },
   {
    "name": "text",
    "tip": "Raw Whisper output, uncleaned",
    "width": "36%"
   }
  ],
  "rows": [
   [
    "Geo News",
    "2024-08-24",
    "v0TikwccaLg",
    554.6,
    "SPEAKER_00",
    "ur",
    "سابق ڈیموکرات صدر جان ایف کینیڈی کے بھتیجے کی جانب سے ڈانلڈ ٹرم کی توسیق سے کئی ڈیموکرات کو حیرانی"
   ],
   [
    "ARY News",
    "2025-02-03",
    "Y5GXq4bFyig",
    181.9,
    "SPEAKER_03",
    "ur",
    "اس حد تک نہ جائیں کہ تمام راستے ہی بند ہو جائیں"
   ],
   [
    "BOL News",
    "2025-03-01",
    "ExUYyZ3_oGc",
    1344,
    "SPEAKER_01",
    "ur",
    "اوپر کوئی ایف آئی آر تو نہیں ہے کوئی پینڈنگ انویسٹگیشن تو نہیں"
   ],
   [
    "Samaa TV",
    "2026-01-06",
    "mCKu7szU8-g",
    17.3,
    "SPEAKER_00",
    "ur",
    "انتہائی اہم پریس کانفرنس آج دو بجے ہوگی"
   ],
   [
    "ARY News",
    "2025-10-01",
    "oZG8s5lwcs4",
    503.5,
    "SPEAKER_01",
    "ur",
    "پاک چین دوستی اکلا زوال اور ناقابل شکست رشتہ ہے جو وقت گزرنے کے ساتھ مزید مضبوط ہوا ہے"
   ],
   [
    "24 News HD",
    "2025-07-16",
    "cyeonoy5UQc",
    201,
    "SPEAKER_04",
    "ur",
    "مزید داخلہ محسن نقوی سے بیجنگ پولس ڈپارٹمنٹ کے وفد کی ملاقات"
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "YouTube upload date at day precision. Null on 3,153 transcribed videos, mostly Geo News."
   },
   {
    "column": "start, end",
    "note": "Seconds from the start of the video. Median segment length is 3.4 seconds."
   },
   {
    "column": "speaker",
    "note": "Anonymous pyannote label (such as SPEAKER_01) that resets on every video. Missing on 5,358 segments."
   },
   {
    "column": "decode",
    "note": "Language Whisper was forced to decode in, not detected per video: Urdu on 490,425 videos, Hindi on 15,005, plus ~200 others."
   },
   {
    "column": "lang",
    "note": "Declared channel language (Urdu for all ten), not measured per video."
   },
   {
    "column": "text",
    "note": "Raw Whisper output, uncleaned. English words spoken inside Urdu sentences appear in Urdu script."
   },
   {
    "column": "segment id",
    "note": "Channel, video ID, and zero-indexed segment position in the transcript."
   }
  ],
  "fine": "Remaining columns store Whisper confidence scores (which can't distinguish wrong-language decodes from valid ones) and pipeline metadata. A companion videos table has titles, durations, and transcript flags for all 2.38M uploads."
 }
};
