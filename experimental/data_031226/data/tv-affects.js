// One data sheet. Facts from the tv-affects card, its METHODS.md, the affects pipeline source, the TV build note, the findings page, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-affects",
 "kind": "Derived data",
 "family": "TV",
 "title": "Machine affect scores on Pakistani TV news speech",
 "facts": [
  "<b>17.3 million sentences</b> across 163,503 videos from <span data-tip=\"Geo News (8.43M sentences), BOL News (5.93M), 24 News HD (2.67M), and Dunya News (0.29M).\" tabindex=\"0\"><b>four of ten</b> Pakistani channels</span>",
  "Scored in a single run on 29 June 2026 using <span data-tip=\"Sentiment: cardiffnlp/twitter-roberta-base-sentiment-latest.&#10;&#10;Emotion: j-hartmann/emotion-english-distilroberta-base.&#10;&#10;Evidence versus intuition: word-embedding similarity to two short word lists. Moral-emotional words: dictionary counts following Brady et al.&#10;&#10;We reused the exact setup from an earlier YouTube study so the scores can be compared across both datasets.\" tabindex=\"0\"><b>off-the-shelf English models</b></span> and word lists",
  "Gives each <b>sentence</b> its <span data-tip=\"Three sentiment probabilities and seven emotion probabilities (anger, disgust, fear, joy, sadness, surprise, neutral). Each set sums to 1.\" tabindex=\"0\"><b>sentiment and emotion probabilities</b></span>, plus <span data-tip=\"EMI measures a sentence's similarity to an evidence word list minus its similarity to an intuition word list, standardized within each batch of 200 videos.\" tabindex=\"0\">an evidence-minus-intuition score</span>",
  "<b>English only</b>: scored on <span data-tip=\"142,516 videos translated by Gemma 3 27B and 20,987 by Llama 3.1 70B.\" tabindex=\"0\"><b>machine translations</b></span> of Urdu broadcasts",
  "Covers videos uploaded between <b>July 2024 and February 2026</b>"
 ],
 "actions": [
  {
   "label": "Explore the data",
   "tip": "Not connected yet. Search and count the scores.",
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
   "tip": "Not connected yet. How it was scored and built."
  }
 ],
 "coverage": {
  "label": "Coverage by channel",
  "firstMonth": "2024-07",
  "unit": "sentences",
  "series": [
   {
    "name": "Geo News",
    "total": 8434596,
    "span": "2024 to 2026",
    "counts": [
     390125,
     364693,
     443086,
     454337,
     433053,
     468315,
     435016,
     400993,
     448299,
     424030,
     456591,
     451567,
     426414,
     457263,
     451716,
     495249,
     417458,
     434628,
     293440,
     288313
    ]
   },
   {
    "name": "BOL News",
    "total": 5926879,
    "span": "2024 to 2026",
    "counts": [
     252126,
     309710,
     311264,
     337077,
     326101,
     309168,
     327438,
     286525,
     314158,
     339737,
     382100,
     337352,
     303005,
     269814,
     276568,
     284155,
     274585,
     300637,
     301022,
     84337
    ]
   },
   {
    "name": "24 News HD",
    "total": 2669101,
    "span": "2024 to 2026",
    "counts": [
     3710,
     5829,
     4884,
     4140,
     6369,
     9847,
     5538,
     6431,
     6752,
     8785,
     260016,
     268562,
     256232,
     293642,
     278449,
     284967,
     292045,
     312134,
     290628,
     70141
    ]
   },
   {
    "name": "Dunya News",
    "total": 293401,
    "span": "2025 to 2026",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     5631,
     23531,
     21763,
     20393,
     24830,
     28230,
     23955,
     26548,
     27479,
     24499,
     24926,
     31839,
     9777
    ]
   },
   {
    "name": "ARY News",
    "total": 0,
    "span": "not scored",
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
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Samaa TV",
    "total": 0,
    "span": "not scored",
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
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "total": 0,
    "span": "not scored",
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
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Hum News",
    "total": 0,
    "span": "not scored",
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
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj TV",
    "total": 0,
    "span": "not scored",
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
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "total": 0,
    "span": "not scored",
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
   "label": "Audited against human labels",
   "value": "No",
   "tip": "Human reviewers haven't labelled any of these sentences, and the off-the-shelf models and word lists haven't been validated on Pakistani TV."
  },
  {
   "label": "Latest video",
   "value": "Feb 2026",
   "tip": "Newest scored videos were uploaded in February 2026; we generated the affect scores on 29 June 2026."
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
   "tip": "These sentences and scores come from copyrighted broadcasts collected for research and aren't cleared for public release."
  }
 ],
 "samples": {
  "label": "Sample scored sentences",
  "items": [
   {
    "excerpt": "Even though the players were practicing on the same ground, they didn't even bother to look at each other.",
    "source": "BOL News",
    "title": "Heavy Rainfall And Flood | Emergency Alert | BOL News Bulletin At 8 AM",
    "note": "9 Sep 2025 · disgust 0.60 · neutral 0.55"
   },
   {
    "excerpt": "Present, Trump, his people were always there.",
    "source": "BOL News",
    "title": "Field Marshal Played Important Role In Iran-Israel Ceasefire",
    "note": "24 Jun 2025 · neutral 0.91 · positive 0.58"
   },
   {
    "excerpt": "I will appear on TV today, the full plan is to watch the match together, God willing.",
    "source": "Geo News",
    "title": "Seven passengers offloaded, gunned down in Barkhan | Geo News 12 PM Bulletin",
    "note": "19 Feb 2025 · neutral 0.70 · positive 0.82"
   },
   {
    "excerpt": "I will also quote this here, my client was…",
    "source": "Geo News",
    "title": "Qasim Ali Shah EXPOSES Social Media's Dark Secret on Mental Health in Jirga",
    "note": "11 Jan 2025 · neutral 0.81 · cut mid-sentence"
   }
  ]
 },
 "questions": [
  "Does <b>Geo News</b> score angrier than <b>BOL News</b> on the same news days?",
  "Does <b>negative sentiment</b> spike in the week following a major security incident?",
  "Which channel leans more heavily on <b>evidence</b> language than on <b>intuition</b> language?",
  "How often do broadcasts use <b>moral-emotional language</b> across election and crisis periods?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "Scores haven't been checked against human judgment on Pakistani TV",
   "<b>Six missing channels</b>: ARY, Samaa, Express, Hum, Aaj, and PTV News were never scored",
   "<b>24 News HD</b> (Jul 2024 to Apr 2025): averages about 35 videos a month before jumping to <span data-tip=\"14,951 of its transcribed videos were decoded as Hindi, have no English translation, and therefore weren't scored.\" tabindex=\"0\">roughly 1,900</span>",
   "<b>Dunya News</b>: only 2,639 videos were scored, out of 70,176 translated to date",
   "<b>Sentence splitting</b>: breaks after abbreviations like Mr. and Dr., creating <span data-tip=\"Rows consisting solely of Mr., Dr., Mrs., or Ms. Another 0.85M rows are three words or fewer, like 'Okay.' and 'Yes.'\" tabindex=\"0\">13,981 rows that are just an honorific</span>",
   "<b>Translation noise</b>: because every score reads the English text, <span data-tip=\"Geo News videos were translated by two different models (Gemma and Llama).\" tabindex=\"0\">translation errors</span> flow straight into the scores"
  ]
 },
 "qa": [
  {
   "q": "Does this cover all Pakistani TV news?",
   "a": "It only covers four of our ten Pakistani channels, scored once over the translations available on 29 June 2026. Geo News and BOL News account for 83% of all rows, while Dunya News has only 2,639 videos."
  },
  {
   "q": "What is an affect label here?",
   "a": "Each label reflects a model's top probability rather than a human judgment. Every sentence receives three sentiment probabilities and seven emotion probabilities, and we take the highest score as its label. Overall, 69% of sentences come out neutral on emotion and 71% neutral on sentiment."
  },
  {
   "q": "Has anyone checked the labels?",
   "a": "Nobody has checked these scores against human ratings on Pakistani TV broadcasts. Because the models were trained on English text from other domains, quirky scores are easy to spot: \"I was about to talk to you just a little while ago\" scores 0.46 for joy."
  },
  {
   "q": "How clean is the text?",
   "a": "The text is noisy, with broadcast filler and channel promos scored alongside actual reporting. \"Okay.\" appears 10,406 times and \"Subscribe and press the bell\" appears 15,408 times, while roughly 5% of all rows are three words or fewer."
  },
  {
   "q": "Can I join it to dates and stories?",
   "a": "You can join the scores to video metadata using the video ID. The table itself has no date column, so dates come from our videos table (where 2,902 scored videos only have an approximate date), and segment numbers refer to the translation file rather than the raw transcript."
  },
  {
   "q": "Can this dataset be shared outside semicolon?",
   "a": "We can't share this dataset outside semicolon yet because the sentences are translated from copyrighted broadcasts and the scores aren't cleared for release."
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
    "tip": "Upload date, from the videos table",
    "width": "11%"
   },
   {
    "name": "sentence",
    "tip": "One sentence of the English translation",
    "width": "35%"
   },
   {
    "name": "emotion",
    "tip": "Top emotion and its probability",
    "width": "12%"
   },
   {
    "name": "sentiment",
    "tip": "Top sentiment and its probability",
    "width": "12%"
   },
   {
    "name": "emi",
    "tip": "Evidence minus intuition, z-scored per batch",
    "width": "9%"
   },
   {
    "name": "moral",
    "tip": "Count of moral-emotional words",
    "width": "10%"
   }
  ],
  "rows": [
   [
    "Geo News",
    "2025-05-12",
    "You see that, which on our off today, that is...",
    "neutral 0.82",
    "neutral 0.87",
    "-0.78",
    0
   ],
   [
    "Geo News",
    "2024-10-23",
    "Kamala Harris is losing her popularity.",
    "sadness 0.73",
    "negative 0.85",
    "-1.49",
    0
   ],
   [
    "Geo News",
    "2024-09-30",
    "so that some kind of explosion could be prepared.",
    "fear 0.69",
    "negative 0.52",
    "0.77",
    0
   ],
   [
    "BOL News",
    "2025-09-28",
    "Boys, play with energy, fight with energy, God willing, victory will be yours.",
    "neutral 0.81",
    "positive 0.87",
    "-1.19",
    1
   ],
   [
    "Geo News",
    "2025-10-22",
    "I have seen that he has been involved in so many heinous crimes, it is not possible for him",
    "disgust 0.89",
    "negative 0.88",
    "-0.10",
    0
   ],
   [
    "Geo News",
    "2025-05-04",
    "Hundreds of thousands of incidents are happening, yes, yes.",
    "neutral 0.91",
    "negative 0.56",
    "-0.57",
    0
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "Not in this table. Taken from the videos table by video id; usually the upload day."
   },
   {
    "column": "emotion",
    "note": "Seven probabilities that sum to 1: anger, disgust, fear, joy, sadness, surprise, neutral. The table keeps all seven; the preview shows the largest."
   },
   {
    "column": "sentiment",
    "note": "Three probabilities that sum to 1: negative, neutral, positive."
   },
   {
    "column": "emi",
    "note": "Similarity to an evidence word list minus similarity to an intuition word list, z-scored within batches of 200 videos. The raw, unscaled difference is kept too."
   },
   {
    "column": "moral",
    "note": "Words found in both a morality and an affect dictionary. Separate counts for moral-only, emotion-only, positive, and negative words."
   }
  ],
  "fine": "The remaining columns store evidence and intuition similarities, additional word counts, speaker labels, segment timings, and pipeline metadata (IDs, snapshot name, join flag)."
 }
};
