// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-eval-and-reference",
 "kind": "Evaluation data",
 "family": "TV",
 "title": "Evaluation sets and reference lists for TV news",
 "facts": [
  "<b>Ten small tables</b> totalling 5,562 rows: <span data-tip=\"Evaluation sets:&#10;Frames reference set: 1,000&#10;Frames gold pool: 2,000&#10;Frames gold labels: 500&#10;Speech recognition benchmark: 20&#10;Spoken-language check: 9&#10;Stance alias answers: 134&#10;&#10;Reference lists:&#10;Channels: 50&#10;Agenda codebooks: 623&#10;Frames codebook: 9&#10;Stance entity registry: 1,217\" tabindex=\"0\">six evaluation sets and four reference lists</span>",
  "Frame labels come from <span data-tip=\"The reference frame is a single unreviewed pass of Claude Opus. Qwen3-32B is our production labeller, and DeepSeek is kept as a diagnostic only.&#10;&#10;The 500 gold labels also come from a single Claude pass.\" tabindex=\"0\"><b>Claude Opus and Qwen3-32B</b></span>; only <b>134 alias checks</b> were done by hand",
  "Covers benchmarks for <b>framing</b>, <b>speech recognition</b>, and <b>language detection</b>",
  "Reference lists define every <b>channel, issue, frame</b>, and <b>stance target</b> used across our TV tables",
  "All frame evaluation units come from <b>four Pakistani channels</b> in <b>August 2025</b>"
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
 "status": [
  {
   "label": "Actively updating",
   "value": "No"
  },
  {
   "label": "Audited against human labels",
   "value": "No",
   "tip": "Only the 134 stance alias checks were done by a human reviewer. The 100-unit subset reserved for human review in the reference set hasn't been labelled yet."
  },
  {
   "label": "Latest set",
   "value": "August 2026",
   "tip": "The speech benchmark and language check were run on 25 Aug 2026; the frame evaluation units all come from August 2025."
  },
  {
   "label": "Topics & entities tagged",
   "value": "Frames only",
   "tip": "Only the three frame sets include topic or frame labels; we don't have evaluation sets for agenda issues, claims, or stance yet."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Publicly shareable",
   "value": "No",
   "tip": "Nine of the ten tables contain model outputs on copyrighted broadcasts or codebooks for an unpublished study. The channel list contains only public names and IDs and can be released once our team signs off."
  }
 ],
 "samples": {
  "label": "Sample rows",
  "items": [
   {
    "excerpt": "Independence Day observances at home and in missions abroad with community participation, a collective national occasion carrying the item.",
    "source": "Frames gold labels",
    "title": "cultural_identity",
    "note": "Geo News · 14 Aug 2025 · Claude label, confidence 3"
   },
   {
    "excerpt": "مجید برگیٹ",
    "source": "Stance alias answers",
    "title": "Urdu alias for BLA / Baloch armed groups: yes",
    "note": "16 Aug 2026 · one of 121 yes, 13 no"
   },
   {
    "excerpt": "This issue covers the movement of professional football (soccer) players between clubs, including signings, speculation, and debut appearances; not general sports news outside of player movement.",
    "source": "Agenda codebooks",
    "title": "Football Player Transfers",
    "note": "Brazil · Sports · one of 91 issues"
   },
   {
    "excerpt": "Prevention of Electronic Crimes Act",
    "source": "Stance entity registry",
    "title": "PECA and the fake-news offence",
    "note": "issue · English alias · one of 1,217"
   }
  ]
 },
 "questions": [
  "On which <b>frames</b> does our production labeller disagree most often with Claude Opus?",
  "Do the two models disagree more on <b>talk shows</b> than on news bulletins?",
  "Does frame agreement drop noticeably on any <b>specific channel</b>?",
  "How often does Qwen assign a frame to a unit that Opus marks as <b>none</b>?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "None of the frame labels in these test sets have been verified by hand",
   "<b>Narrow frame sample</b> (August 2025 only): <span data-tip=\"Reference set breakdown: Geo News (409), 24 News HD (303), BOL News (263), and Dunya News (25). The other six Pakistani channels aren't included.\" tabindex=\"0\">covers only four channels</span>, so agreement in other months is unmeasured",
   "<b>Gold pool</b>: deliberately oversamples rare frames, so it isn't a representative test set",
   "<b>Speech benchmark</b>: tests read speech from FLEURS rather than broadcast news, and leaves out <b>Urdu</b>",
   "<b>Agenda codebooks</b>: <span data-tip=\"Pakistan's production labels used the 14-domain codebook, while derived domains use the 11-domain version. Each country's codebook was built separately from its own broadcasts, so matching issue IDs across countries don't mean the same thing.\" tabindex=\"0\">Pakistan's 70 issues appear twice</span>, and country codebooks don't align",
   "<b>Held-out frame splits</b>: separate sealed splits are kept back for final testing and aren't included here"
  ]
 },
 "qa": [
  {
   "q": "Does this cover every check the TV labels need?",
   "a": "These tables don't cover every TV label yet. We have test sets for framing, speech recognition, and language detection, but none for agenda issues, claims, or stance. The only human annotations across all ten tables are 134 yes-or-no checks on stance entity aliases."
  },
  {
   "q": "Can I report frame accuracy against the reference set?",
   "a": "You can report agreement with Claude Opus, not true human accuracy. The reference set is a single unreviewed Opus pass, and Qwen3-32B matches it exactly on 649 of 1,000 units. Because two of those units were quoted as examples in the labelling instructions, report agreement both with and without them."
  },
  {
   "q": "Which frame set should I test on?",
   "a": "Use the 1,000-unit reference set for evaluation; it's a uniform random sample that must never be used for training or prompt tuning. The 2,000-unit gold pool and its 500 Claude-labelled units intentionally oversample rare frames and should be used for development checks only."
  },
  {
   "q": "How good is the speech recognition?",
   "a": "Whisper large-v3 performs reasonably well on read speech in most tested languages (3.6% to 16.2% word error rate across 150 FLEURS clips in six languages), but struggles in Bengali at 49.5%. Neither Urdu nor real broadcast news audio was included in the benchmark."
  },
  {
   "q": "Why is the recognizer's language set per channel?",
   "a": "Automatic language detection isn't reliable on Pakistani broadcasts. Out of 60 sampled Pakistani videos, the recognizer detected 48 as Urdu and 10 as Hindi, so we force the language setting per channel."
  },
  {
   "q": "Can these tables be shared outside semicolon?",
   "a": "Only the channel list can be shared outside semicolon, once the team approves it. The other nine tables contain model outputs on copyrighted broadcasts or codebooks for an unpublished study."
  }
 ],
 "table": {
  "label": "Table preview: frames reference set",
  "columns": [
   {
    "name": "channel",
    "tip": "Pakistani TV channel",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "Broadcast date of the video",
    "width": "11%"
   },
   {
    "name": "format",
    "tip": "Bulletin, talk show, short clip, or mixed",
    "width": "10%"
   },
   {
    "name": "text",
    "tip": "Machine translation of the story unit (truncated here)",
    "width": "32%"
   },
   {
    "name": "opus frame",
    "tip": "Reference frame from one Claude Opus pass",
    "width": "13%"
   },
   {
    "name": "qwen frame",
    "tip": "Frame from Qwen3-32B, the production labeller",
    "width": "13%"
   },
   {
    "name": "agreement",
    "tip": "Opus against Qwen: exact, same boundary, or disjoint",
    "width": "10%"
   }
  ],
  "rows": [
   [
    "24 News HD",
    "2025-08-16",
    "talk_show",
    "Please tell us, Mughal Sahib, whether the Prime Minister Sahib has also made contact. CM Sahib, Punjab CM Maryam Nawaz Sahib has also contacted him. Nawaz Shari",
    "capacity_resources",
    "political",
    "same_boundary"
   ],
   [
    "BOL News",
    "2025-08-02",
    "bulletin",
    "The issue is that… There isn't a consistent approach. We leave the attacks in the middle. After Operation Azb, the post-conflict phase is the most critical. incl",
    "security_defense",
    "security_defense",
    "exact"
   ],
   [
    "Geo News",
    "2025-08-16",
    "short_clip",
    "Why do people take *jumahi*? A surprising reason has been revealed. Taking a deep breath is a common, natural process. We do this before sleeping and after waki",
    "none",
    "none",
    "exact"
   ],
   [
    "BOL News",
    "2025-08-06",
    "short_clip",
    "We will talk about Independence Day and then we will turn to Faisalabad, where preparations have begun to celebrate Independence Day with great fanfare. Flags a",
    "cultural_identity",
    "cultural_identity",
    "exact"
   ],
   [
    "Geo News",
    "2025-08-18",
    "bulletin",
    "The Pakistan Army's flood relief operation is underway in Swat, Shangla, and Bajaur. Pakistan Army helicopters are delivering rations and other essential items ",
    "capacity_resources",
    "capacity_resources",
    "exact"
   ],
   [
    "BOL News",
    "2025-08-18",
    "bulletin",
    "There is also an unusual situation, not just for the morning, but there as well. Many thanks also to the other institutions that are working. Amjad Khan Sahib a",
    "health_safety",
    "health_safety",
    "exact"
   ]
  ],
  "notes": [
   {
    "column": "text",
    "note": "English machine translation of the Urdu transcript, as the labellers saw it, garble included. The Urdu text is kept in its own column."
   },
   {
    "column": "opus frame",
    "note": "One of 22 frames, or none (13.1% of units), from a single unreviewed Opus pass using frames codebook v2.0."
   },
   {
    "column": "agreement",
    "note": "649 exact, 283 same boundary, and 68 disjoint, of 1,000 units."
   },
   {
    "column": "human subset",
    "note": "Marks 100 units set aside for human labelling. None has a human label yet."
   },
   {
    "column": "brief leak",
    "note": "Marks the two units quoted in the labeller's instructions."
   }
  ],
  "fine": "The remaining 31 columns store IDs, Urdu text, confidence scores, runner-up frames, the DeepSeek diagnostic label, and sampling metadata. All ten tables are listed in the first fact above."
 }
};
