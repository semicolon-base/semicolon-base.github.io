// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, the profile, and queries run on 2026-12-01.
window.SHEET = {
 "id": "archives",
 "kind": "Raw data",
 "family": "Magazines and archives",
 "title": "Pakhtoon, a Pashto magazine from Peshawar",
 "facts": [
  "<b>7,344 page sides</b> across <span data-tip=\"Pakhtoon was published in Peshawar by the Khudai Khidmatgar movement (median 52 sides and 24 articles per issue). Each photographed two-page spread becomes two rows, right side first.\" tabindex=\"0\"><b>111 issues</b> of Pakhtoon</span>",
  "Extracted from <span data-tip=\"A collaborator photographed the physical spreads. An external pipeline ran Gemini vision OCR, English machine translation, article segmentation, and a translation audit (snapshot fetched 27 Aug 2026).\" tabindex=\"0\"><b>photographed spreads</b></span> via Gemini OCR and <b>machine translation</b>",
  "Each row has one page side's <b>Pashto OCR text</b> and <b>English translation</b>",
  "Bundled with <span data-tip=\"pakhtoon-articles: 3,263 machine-segmented pieces (1,749 articles, 471 poems, 345 editorials, 234 news, 72 letters) with titles, bylines, and page spans, but no text of their own.&#10;&#10;ghalib-library-catalogue: an unrelated spreadsheet of 1,051 Urdu novels (855) and translations (196) from Lahore's Ghalib Library, received 20 Aug 2026.\" tabindex=\"0\"><b>3,263 indexed articles</b> and a <b>1,051-book library catalogue</b></span>",
  "Spans <b>1928 to 1960</b>, with surviving issues in only <b>14 of those 33 years</b>"
 ],
 "actions": [
  {
   "label": "Explore the data",
   "tip": "Not connected yet. Search and count the magazine pages.",
   "primary": true
  },
  {
   "label": "Request access",
   "tip": "Not connected yet. Collection text stays internal pending consent."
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
  "label": "Pakhtoon holdings by year",
  "firstYear": 1928,
  "unit": "items",
  "series": [
   {
    "name": "Issues",
    "unit": "issues",
    "tip": "Distinct issues per year (111 total, median 52 page sides per issue).",
    "total": 111,
    "span": "1928 to 1960",
    "counts": [
     8,
     12,
     3,
     4,
     0,
     0,
     1,
     0,
     0,
     0,
     11,
     7,
     16,
     0,
     0,
     0,
     0,
     13,
     30,
     2,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     1,
     2,
     0,
     0,
     1
    ]
   },
   {
    "name": "Page sides",
    "unit": "page sides",
    "tip": "Total photographed page sides (2 rows per two-page spread).",
    "total": 7344,
    "span": "1928 to 1960",
    "counts": [
     462,
     638,
     132,
     548,
     0,
     0,
     122,
     0,
     0,
     0,
     1024,
     754,
     1466,
     0,
     0,
     0,
     0,
     360,
     1412,
     94,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     56,
     220,
     0,
     0,
     56
    ]
   },
   {
    "name": "With OCR text",
    "unit": "sides with OCR",
    "tip": "Page sides with non-empty Pashto OCR text (83% of all sides; drops to 67% in 1946 and 1947).",
    "total": 6087,
    "span": "1928 to 1960",
    "counts": [
     443,
     606,
     130,
     477,
     0,
     0,
     117,
     0,
     0,
     0,
     816,
     740,
     1106,
     0,
     0,
     0,
     0,
     341,
     939,
     63,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     49,
     205,
     0,
     0,
     55
    ]
   },
   {
    "name": "With a scan",
    "unit": "sides with scans",
    "tip": "Page sides whose photograph exists in the source repo (missing for all of 1945 and 94% of 1940).",
    "total": 5520,
    "span": "1928 to 1960",
    "counts": [
     462,
     638,
     132,
     548,
     0,
     0,
     122,
     0,
     0,
     0,
     942,
     754,
     84,
     0,
     0,
     0,
     0,
     0,
     1412,
     94,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     56,
     220,
     0,
     0,
     56
    ]
   },
   {
    "name": "Articles",
    "unit": "articles",
    "tip": "Machine-segmented pieces in pakhtoon-articles (articles, poems, editorials, news, announcements, letters).",
    "total": 3263,
    "span": "1928 to 1960",
    "counts": [
     203,
     287,
     58,
     191,
     0,
     0,
     44,
     0,
     0,
     0,
     439,
     408,
     583,
     0,
     0,
     0,
     0,
     190,
     661,
     43,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     21,
     107,
     0,
     0,
     28
    ]
   }
  ]
 },
 "status": [
  {
   "label": "Actively updating",
   "value": "No",
   "tip": "Snapshot of the external repository fetched on 27 Aug 2026. The source repository may still change."
  },
  {
   "label": "Collected",
   "value": "Aug 2026",
   "tip": "We fetched the OCR and translation files from the external repository on 27 Aug 2026, and received the library catalogue on 20 Aug 2026. We don't know when the collaborator photographed the magazine."
  },
  {
   "label": "Audited against scans",
   "value": "No"
  },
  {
   "label": "Latest issue",
   "value": "July 1960",
   "tip": "Last issue is labeled 1960-07 (month precision only). Earliest is 1 May 1928."
  },
  {
   "label": "Topics & entities tagged",
   "value": "By machine",
   "tip": "The external pipeline generated keywords, people, places, and a topic cluster for each side. None have been checked."
  },
  {
   "label": "Table built",
   "value": "30 Nov 2026"
  },
  {
   "label": "Access",
   "value": "By email",
   "tip": "Email hello@semicolon.pk to ask for the data for research."
  }
 ],
 "samples": {
  "label": "Seven pictures from the magazine, 1928 to 1956",
  "style": "covers",
  "height": 190,
  "spread": true,
  "previous": [
   {
    "picture": "img/archives/1938-05-19.jpg",
    "focus": "50% 50%",
    "excerpt": "تعصب او عصبیت له جنا سید علی حیکا شاه صاحب خا لساطووی اصول موضوعه:- (۱) د یوو کسانو ډلې ته چې د یوو «اولادوی» «خاندان» وایی، (۲) د یوو خاندانونو ډلې ت",
    "source": "Pakhtoon",
    "title": "Prejudice and Asabiyyah (tribal solidarity)",
    "note": "19 May 1938 · OCR + translation · audit flagged"
   },
   {
    "excerpt": "مرگ مري دراشي چه کلمه ده سوي دي هل په لاس کښي اوپراسي دي باه نوي دي بايد قلم وي په درب بر خند اوبل دکتاب غواري څومره چې دکښلي ځايه رومه پيښوي م",
    "source": "Pakhtoon",
    "title": "Death. Mary comes, what word has been burned",
    "note": "11 Jun 1940 · garbled translation · no scan"
   },
   {
    "picture": "img/archives/1928-07-01.jpg",
    "focus": "50% 50%",
    "excerpt": "پښتون جولای ۱۹۲۰ (رساله پښتو په کار ده) یو خورکه د صوات لیکونکی تسلم. سکرټری صاحب عمرش د اډې چه ستاسو رساله پښتون مې ملاحظه کړه الحق چه کل خوږېږي او س",
    "source": "Pakhtoon",
    "title": "(A Pashto magazine is needed) A youth from Swat",
    "note": "1 Jul 1928 · OCR + translation + scan"
   },
   {
    "picture": "img/archives/1956-05.jpg",
    "focus": "50% 20%",
    "excerpt": "اختر وا اختر کل خاورے بے بہرو نشته به منګلو نوتیمان بے آل کړی د مشر سوجا بیل دیوه کښې نشته دریزد و چور کړو ښا وځوا کې امن ځنګہ شی قائم",
    "source": "Pakhtoon",
    "title": "Eid. Oh Eid, there is no value to the soil of the year",
    "note": "May 1956 · OCR + translation + scan"
   },
   {
    "excerpt": "(empty)",
    "source": "Pakhtoon",
    "title": "No OCR text",
    "note": "21 May 1940 · no scan · 1,257 empty sides like this"
   },
   {
    "picture": "img/archives/covers/1928-05-01.jpg",
    "source": "Pakhtoon",
    "title": "May 1928",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1928-09-01.jpg",
    "source": "Pakhtoon",
    "title": "Sep 1928",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1929-03-01.jpg",
    "source": "Pakhtoon",
    "title": "Mar 1929",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1929-08-01.jpg",
    "source": "Pakhtoon",
    "title": "Aug 1929",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1930-03-01.jpg",
    "source": "Pakhtoon",
    "title": "Mar 1930",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1934-06-01.jpg",
    "source": "Pakhtoon",
    "title": "Jun 1934",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1938-06-21.jpg",
    "source": "Pakhtoon",
    "title": "21 Jun 1938",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1939-06-01.jpg",
    "source": "Pakhtoon",
    "title": "Jun 1939",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1939-11-01.jpg",
    "source": "Pakhtoon",
    "title": "Nov 1939",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1946-03-09.jpg",
    "source": "Pakhtoon",
    "title": "9 Mar 1946",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1946-04-24.jpg",
    "source": "Pakhtoon",
    "title": "24 Apr 1946",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1946-07-17.jpg",
    "source": "Pakhtoon",
    "title": "17 Jul 1946",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1946-09-17.jpg",
    "source": "Pakhtoon",
    "title": "17 Sep 1946",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1946-10-24.jpg",
    "source": "Pakhtoon",
    "title": "24 Oct 1946",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1947-04.jpg",
    "source": "Pakhtoon",
    "title": "Apr 1947",
    "note": ""
   },
   {
    "picture": "img/archives/covers/1960-07.jpg",
    "source": "Pakhtoon",
    "title": "Jul 1960",
    "note": ""
   }
  ],
  "items": [
   {
    "picture": "img/archives/show/1928-06-01.jpg",
    "source": "Pakhtoon",
    "title": "Masthead",
    "note": "June 1928"
   },
   {
    "picture": "img/archives/show/1930-02-01.jpg",
    "source": "Pakhtoon",
    "title": "Cover emblem",
    "note": "February 1930"
   },
   {
    "picture": "img/archives/show/1938-04-05.jpg",
    "source": "Pakhtoon",
    "title": "Masthead",
    "note": "5 April 1938"
   },
   {
    "picture": "img/archives/show/1946-03-17.jpg",
    "source": "Pakhtoon",
    "title": "Illustrated cover",
    "note": "17 March 1946"
   },
   {
    "picture": "img/archives/show/1946-10-09.jpg",
    "source": "Pakhtoon",
    "title": "Contents page",
    "note": "9 October 1946"
   },
   {
    "picture": "img/archives/show/1947-08.jpg",
    "source": "Pakhtoon",
    "title": "Front page",
    "note": "August 1947"
   },
   {
    "picture": "img/archives/show/1956-05.jpg",
    "source": "Pakhtoon",
    "title": "Cover",
    "note": "May 1956"
   }
  ]
 },
 "questions": [
  "How often does Pakhtoon mention <b>Kabul</b> or <b>Amanullah Khan</b> across issues?",
  "Did talk of <b>independence</b> pick up in the 1940s compared with 1928 to 1931?",
  "When and how did the magazine write about <b>Pashtun women</b>?",
  "Where and how often does the magazine report on <b>jirgas</b> and public meetings?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "We haven't checked any page against its original photograph",
   "<b>Missing years</b> (1928 to 1960): issues survive in only 14 of 33 years, with nothing from 1948 to 1955",
   "<b>Empty sides</b>: <span data-tip=\"1,077 sides also lack English translations. Losses peak in the 1940s: 360 of 1,466 sides in 1940 and 473 of 1,412 in 1946 are blank.\" tabindex=\"0\">1,257 sides have no OCR text</span>, mixing genuinely blank leaves with failed reads",
   "<b>Missing scans &amp; skipped audit</b>: <span data-tip=\"Photos are missing for all of 1945, 94% of 1940, and 8% of 1938. The external translation audit flagged 858 spreads (1,716 sides) outside the 1940s, including 92% of 1938, and never checked any of the 1,666 spreads from the 1940s.\" tabindex=\"0\">912 spreads lack scans</span>, and the translation audit skipped the 1940s entirely",
   "<b>Misread printed years</b>: <span data-tip=\"OCR frequently misreads the third Pashto digit: e.g., the 21 April 1940 masthead reads ۱۹۲۰ (1920), and the translation copies it verbatim. Always use the issue label for dates, not years in the text.\" tabindex=\"0\">1,007 sides from 1938 onward</span> print a 192x year in the OCR text",
   "<b>Article boundaries</b>: segmented automatically; <span data-tip=\"484 of 3,263 articles are flagged as bundled or split, and one single page side belongs to 13 articles, so joining articles to pages pulls in neighboring pieces.\" tabindex=\"0\">618 page sides are shared</span> across multiple articles"
  ]
 },
 "qa": [
  {
   "q": "Does this cover every issue of Pakhtoon ever published?",
   "a": "No. We have 111 issues spanning 14 of the 33 years between 1928 and 1960, with no issues from 1948 to 1955. The archive doesn't record whether missing years reflect publication bans or lost copies."
  },
  {
   "q": "How reliable are the Pashto OCR and English translations?",
   "a": "We haven't measured their accuracy, and both are visibly noisy. No page has been checked against its photo, and the English is often stiff or garbled, useful for spotting topics but not for direct quotes. The external audit flagged 858 spreads (including 92% of 1938) and skipped the 1940s completely, and we don't know whether flagged spreads were ever fixed."
  },
  {
   "q": "Can I inspect the original page photographs?",
   "a": "Yes, for 75% of page sides, where each row links directly to its scan. The other 1,824 sides (912 spreads, covering all of 1945 and 94% of 1940) have no photograph in the source repository."
  },
  {
   "q": "How does the companion articles table work?",
   "a": "It stores 3,263 machine-segmented pieces (1,749 articles, 471 poems, 345 editorials, 234 news items, 72 letters) as pointers to page sides rather than separate text. Most (72.5%) are unsigned, and the remaining 746 raw bylines haven't been standardized (even Bacha Khan appears under four different spellings)."
  },
  {
   "q": "Why is the Ghalib Library catalogue mentioned here?",
   "a": "It currently sits in the same archive family as a separate 1,051-row table: a Lahore library's spreadsheet of 855 novels and 196 translations (96% Urdu, mostly published in Karachi and Lahore). The spreadsheet is messy: it has shifted header rows, repeated accession numbers, 288 undated entries, and every novel's condition filled in as 'fine'."
  },
  {
   "q": "Can I get access to this data for research purposes?",
   "a": "Yes, email us at hello@semicolon.pk and we will be happy to share this with you!"
  }
 ],
 "table": {
  "label": "Table preview: Pakhtoon page sides",
  "columns": [
   {
    "name": "issue",
    "tip": "Issue label from the source archive",
    "width": "11%"
   },
   {
    "name": "side",
    "tip": "Right or left side of the photographed spread",
    "width": "7%"
   },
   {
    "name": "pashto",
    "tip": "Raw Pashto OCR text (truncated here)",
    "width": "29%"
   },
   {
    "name": "english",
    "tip": "Machine English translation (truncated here)",
    "width": "29%"
   },
   {
    "name": "scan",
    "tip": "Whether the source repository has the page photograph",
    "width": "7%"
   },
   {
    "name": "audit",
    "tip": "Translation audit flag from the external pipeline",
    "width": "9%"
   },
   {
    "name": "articles",
    "tip": "Number of indexed articles overlapping this side",
    "width": "8%"
   }
  ],
  "rows": [
   [
    "1940-05-01",
    "right",
    "پښتون اېقانتي ۴۲ ارمټی سنه ۱۹۲۰ د کفایت شعاری عادت، په اول عمر کښی پکار دی او د خپل ځان د پاره څه موزون سامان پېدا کړی! د بچو د پاره د بيمې پالیسۍ د اورینټېل نو",
    "Pashtun Economic 42 Armati year 1920 The habit of thrift is necessary at an early age And find some suitable equipment for yourself! Insurance policies for chil",
    "no",
    "",
    1
   ],
   [
    "1929-02-02",
    "left",
    "د قلم د خاوند خطاب په دغه ليکنه کې ما هڅه کړې چې د خپل هېواد د نننيو حالاتو په اړه د يو داسې تن په حيث خپل غږ پورته کړم چې د وطن د ازادۍ او د دين د خدمت په لاره",
    "The address of the pen's owner In this article, I have tried to raise my voice regarding the current situation of my country as a person who has committed himse",
    "yes",
    "",
    1
   ],
   [
    "1939-11-01",
    "left",
    "پښتون اتمانزی ۲۹ اگست ۱۹۳۹ کېږي. (ب) په دغه ترکیب باندې پښتون (حروف) دمشین (پر) په زرګونو په اسانه سره مائ نېسی؟ دې پښې دویمه خبره دکلنټ ده. داه حکومت فرمایې د ",
    "Pashtun Atmanzai 29 August 1939 is done. (B) On this combination, Pashtun (letters) of the machine (on) In thousands, easily takes me? This point, the second ma",
    "yes",
    "",
    2
   ],
   [
    "1940-04-21",
    "right",
    "پښتون اتمانزی ۲۶ ۲۱ اپریل ۱۹۲۰ کښې وپوښته آلا بِلا - به گردنِ مُلا۔ ما پرګل کښ اولید چې ترې نرموه کتاب کښ اے مُلا ستانیم قرآن پم واورید رِباب کښ ستا پر کړی دِ ع",
    "Pashtun Utmanzai 26 21 April 1920 Ask in Ala-Bala - on the Mullah's neck. I saw in Pargul that in a softer book O Mullah, I heard your Quran in the Rubab Your a",
    "no",
    "",
    1
   ],
   [
    "1939-08-01",
    "left",
    "۲۰ ۲۱ د اګست ۱۹۲۰ نه وه له پاره د دوی نو پر داسې حال کې چې مير عبد الله چې د شاه په لور د ايران په لور و، مګر په خپله د مير عبد الله د هغې په هغې باندې د دغه مي",
    "20 21 August 1920 was not for them, but in such a situation that Mir Abdullah, who was towards the Shah, towards Iran, but Mir Abdullah himself, his claim to Mi",
    "yes",
    "",
    1
   ],
   [
    "1956-05",
    "left",
    "(empty)",
    "(empty)",
    "yes",
    "",
    0
   ]
  ],
  "notes": [
   {
    "column": "issue",
    "note": "Source issue label: 101 exact dates, 8 month-only ('1946-01'), and 2 year-plus-letter ('1957a', '1957b'). A separate date column pairs with a precision flag."
   },
   {
    "column": "pashto",
    "note": "Unchecked Gemini OCR of the photographed spread. Blank on 1,257 sides (both blank leaves and failed reads); printed years are often misread."
   },
   {
    "column": "english",
    "note": "Machine translation of the Pashto OCR (blank on 1,077 sides). Useful for spotting topics, not reliable for direct quotes."
   },
   {
    "column": "scan",
    "note": "Whether the source repository contains the page image. False on 1,824 sides, mostly from 1938 to 1945."
   },
   {
    "column": "audit",
    "note": "'mismatch' where the external check flagged the translation (1,716 sides). Blank means either unflagged or unchecked (the entire 1940s went unchecked)."
   },
   {
    "column": "articles",
    "note": "Count of segmented articles referencing this side. 1,060 sides belong to zero articles; 618 belong to two or more (up to 13)."
   }
  ],
  "fine": "Remaining 15 columns store parsed dates and precision flags, IDs, scan paths, audit reasons, and unchecked machine-generated keywords and topic clusters."
 }
};
