// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, and queries of 2026-12-01.
window.SHEET = {
 "id": "tv-intl",
 "kind": "Raw data",
 "family": "TV news",
 "title": "Comparison TV news transcripts from eight countries",
 "facts": [
  "<b>4,050 hours of speech</b> (2.62M segments) from <span data-tip=\"Five channels each in Bangladesh, Brazil, Egypt, Germany, India, Turkey, the UK, and the US.&#10;&#10;34 of the 40 channels have transcribed speech (26,569 videos out of 98,570 catalogued). Brazil, Bangladesh, the US, Germany, and India account for 99% of hours.\" tabindex=\"0\">40 channels across eight countries</span>",
  "Downloaded from <b>YouTube</b> and transcribed with <span data-tip=\"Whisper large-v3 via faster-whisper, with pyannote speaker labels. The pipeline forced each channel's declared language rather than detecting it.&#10;&#10;India was sampled differently: nine random 15-minute windows per channel-day.\" tabindex=\"0\"><b>Whisper large-v3</b></span> and <b>pyannote</b>",
  "Each row is one <b>speech segment</b>: <b>speaker</b>, timestamps, and <span data-tip=\"Raw Whisper output, median 4.5 seconds and 75 characters.&#10;&#10;Titles, upload dates, and durations sit in a companion videos table; 20,575 videos also have English translations in a separate table.\" tabindex=\"0\"><b>raw text</b></span>",
  "Covers <span data-tip=\"English 875 h, German 712 h, Hindi 476 h, Arabic 14 h, Turkish 10 h. Language is declared per channel, not measured per video.\" tabindex=\"0\"><b>seven languages</b></span>, led by <b>Portuguese</b> (1,041 h) and <b>Bengali</b> (923 h)",
  "Spans <b>October 2024 to November 2025</b>, across <span data-tip=\"14 to 20 Oct 2024, 24 Feb to 2 Mar 2025, 16 to 22 Jun 2025, and 24 to 30 Nov 2025. Because upload times are in UTC, a few videos spill into the next calendar day.\" tabindex=\"0\"><b>four sampled weeks</b></span> only"
 ],
 "actions": [
  {
   "label": "Explore the data",
   "tip": "Not connected yet. Search and count the transcripts.",
   "primary": true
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
  "label": "Hours of speech by country",
  "firstMonth": "2024-10",
  "unit": "hours of speech",
  "series": [
   {
    "name": "Brazil",
    "tip": "5 channels; Jovem Pan News alone accounts for 672 hours (65%).",
    "total": 1041,
    "span": "4 weeks",
    "counts": [
     261.5,
     0,
     0,
     0,
     191.2,
     61.1,
     0,
     0,
     271.3,
     0,
     0,
     0,
     0,
     255.5,
     0
    ]
   },
   {
    "name": "Bangladesh",
    "tip": "5 channels; Jamuna TV leads with 293 hours. Another 30,135 videos from 8 extra weeks are catalogued but never downloaded.",
    "total": 923,
    "span": "4 weeks",
    "counts": [
     204.6,
     0,
     0,
     0,
     176,
     61.4,
     0,
     0,
     225.4,
     0,
     0,
     0,
     0,
     253.5,
     0.7
    ]
   },
   {
    "name": "United States",
    "total": 874,
    "span": "4 weeks",
    "counts": [
     200,
     0,
     0,
     0,
     192.2,
     39.1,
     0,
     0,
     258.8,
     0,
     0,
     0,
     0,
     184.3,
     0
    ]
   },
   {
    "name": "Germany",
    "tip": "5 channels; WELT alone accounts for 536 hours (75%), and 90% of WELT segments lack speaker labels.",
    "total": 712,
    "span": "4 weeks",
    "counts": [
     140.5,
     0,
     0,
     0,
     110.7,
     53,
     0,
     0,
     176.3,
     0,
     0,
     0,
     0,
     221.3,
     9.8
    ]
   },
   {
    "name": "India",
    "total": 476,
    "span": "4 weeks",
    "counts": [
     248.9,
     0,
     0,
     0,
     53.4,
     32.5,
     0,
     0,
     71.4,
     0,
     0,
     0,
     0,
     70.2,
     0
    ]
   },
   {
    "name": "Egypt",
    "tip": "86 transcribed videos (14 h), and 82 of 85 checked were decoded in the wrong language. dmc has zero transcripts.",
    "total": 14,
    "span": "4 weeks",
    "counts": [
     9.1,
     0,
     0,
     0,
     0.03,
     0.2,
     0,
     0,
     3.4,
     0,
     0,
     0,
     0,
     1.1,
     0
    ]
   },
   {
    "name": "Turkey",
    "total": 10,
    "span": "4 weeks",
    "counts": [
     6.1,
     0,
     0,
     0,
     0,
     0.2,
     0,
     0,
     0.2,
     0,
     0,
     0,
     0,
     3.8,
     0
    ]
   },
   {
    "name": "UK",
    "tip": "Dropped from the comparison; only 1 transcribed video (0.5 h). Four of five UK channels have zero transcripts.",
    "total": 0.5,
    "span": "1 week",
    "counts": [
     0.5,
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
   "label": "Collected",
   "value": "Not recorded",
   "tip": "We didn't log when the videos were downloaded; the four weeks above are upload dates, not collection dates. We checked the channel list on 24 Aug 2026, and the download export is dated 20 Oct 2026."
  },
  {
   "label": "Audited against audio",
   "value": "No",
   "tip": "We checked 200 segments against their transcript files and all matched, though we haven't audited transcripts against the audio here. A separate test measured Bengali word error at 49.5%."
  },
  {
   "label": "Latest video",
   "value": "December 2025",
   "tip": "Newest transcribed upload is dated 1 Dec 2025 (UTC), spilling one day past the final sampled week. One catalogued Sozcu TV upload is dated July 2026."
  },
  {
   "label": "Topics & entities tagged",
   "value": "No",
   "tip": "Not in these raw tables. Separate derived tables tag story units and agenda topics for Germany, the US, Brazil, Bangladesh, and India."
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
  "label": "Sample broadcasts",
  "items": [
   {
    "picture": "img/tv-intl/ahaber.jpg",
    "focus": "50% 50%",
    "excerpt": "Benim Türkiye ile ilgili bir sorunum yok desin. Yarın Çin'den, Rusya'dan, Orta Doğu'dan, Körfez'den yüz milyarlarca dolar bu ülkeye para girer.",
    "source": "A Haber",
    "title": "İsrail, Beyrut Refik Hariri Uluslararası Havalimanı'nın çevresini vurdu!",
    "note": "20 Oct 2024 · Turkish · 23 min"
   },
   {
    "picture": "img/tv-intl/on.jpg",
    "focus": "50% 50%",
    "excerpt": "وأنا أظن دي هتبقى لجان قليلة إلا في بعض القرى اللي هي فيها مرشحين من القرى نفسها هذه نقطة بعد ذلك بيتم تجميع الحصر العددي للجان الفرعية",
    "source": "ON",
    "title": "ماذا سيحدث في الساعات القادمة بعد إغلاق صناديق الاقتراع؟",
    "note": "25 Nov 2025 · Arabic · 5 min"
   },
   {
    "picture": "img/tv-intl/welt.jpg",
    "focus": "50% 50%",
    "excerpt": "solche Pläne sofort zurückgreifen können. Sie müssen abgesegnet dann sein, also mit anderen Worten, Donald Trump muss nur noch sein Go geben.",
    "source": "WELT",
    "title": "KRIEG GEGEN IRAN: Donnerschlag! Countdown läuft! Israel erwartet Entscheidung der USA",
    "note": "20 Jun 2025 · German · 11-hour stream"
   },
   {
    "picture": "img/tv-intl/aajtak.jpg",
    "focus": "50% 50%",
    "excerpt": "Navi Mumbai Police needed local police help to catch Sharpshooter Sukha. In such a situation, Mumbai Police with the help of officials takes the help of Panipat Police.",
    "source": "Aaj Tak",
    "title": "Salman Khan Vs Lawrence Bishnoi News LIVE Updates: Mumbai Police का 'ऑपरेशन शार्प शूटर'",
    "note": "19 Oct 2024 · decoded as English · 294 videos like this"
   }
  ],
  "aspect": "16/9"
 },
 "questions": [
  "How much airtime did each country give <b>Gaza</b> during the same week?",
  "Which stories ran across <b>multiple countries</b> in the same week?",
  "How long does one <b>speaker</b> hold the floor on US versus German channels?",
  "How often do Indian channels mention <b>Pakistan</b> across the four weeks?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "Only <b>four sampled weeks</b> were transcribed; there is no coverage between them",
   "<b>Egypt, Turkey, UK</b>: effectively empty (86, 45, and 1 transcribed video out of 17,634 listed; six channels have zero speech)",
   "<b>Wrong-language decodes</b>: <span data-tip=\"The batch script inferred language from the folder each video sat in, so misfiled videos were decoded in the wrong language. Whisper still produced fluent text in that wrong language (294 videos in all).\" tabindex=\"0\">82 of 85 Egyptian and 169 of 1,973 Indian videos</span> came out in the wrong language",
   "<b>Bangladesh</b>: <span data-tip=\"Even properly decoded Bengali transcripts agree with the broadcaster's title only 14% to 21% of the time, and spelling errors are frequent. Another 30,135 Bangladeshi videos were listed from 8 extra weeks but never downloaded.\" tabindex=\"0\">49.5% word error rate</span> in our accuracy test",
   "<b>India</b>: 1,726 of 1,987 videos were transcribed only in <span data-tip=\"Nine random 15-minute windows of airtime per channel-day; the remainder of each broadcast was skipped.\" tabindex=\"0\">15-minute windows</span> rather than full broadcasts",
   "<b>Speaker labels</b>: missing on <b>90% of WELT segments</b> (19.3% overall), and <span data-tip=\"1,921 international videos are also flagged for channel metadata mismatches. Some German, Brazilian, and US downloads captured YouTube's AI-dubbed audio track (up to 6.6% on ZDFheute).\" tabindex=\"0\">capped at five speakers</span> per video"
  ]
 },
 "qa": [
  {
   "q": "Does this cover everything these channels broadcast?",
   "a": "No. We only sampled four separate weeks across 2024 and 2025, and transcribed 26,569 of 98,570 listed uploads (another 30,135 Bangladeshi rows were listed from eight extra weeks and never downloaded). Brazil, Bangladesh, the US, Germany, and India account for 99% of the speech."
  },
  {
   "q": "Why are Egypt, Turkey, and the UK nearly empty?",
   "a": "We dropped the UK from the comparison, leaving a single transcribed video. Egypt and Turkey have 9,374 and 6,232 listed videos but only 86 and 45 transcripts; we didn't record why so few were transcribed, and 82 of the Egyptian transcripts were also decoded in the wrong language."
  },
  {
   "q": "Does the decode language always match what was spoken?",
   "a": "No. Whisper was forced to use a language taken from the video's source folder rather than detecting speech automatically. On 294 videos (mostly in India and Egypt), misfiled clips were decoded into Portuguese, English, or German instead."
  },
  {
   "q": "Is the audio always the original broadcast language?",
   "a": "Mostly, with a few exceptions. Some German, Brazilian, and US downloads pulled YouTube's AI-dubbed audio track (up to 6.6% on ZDFheute), so those transcripts reflect an automatic dub rather than the original broadcast, and no column flags them."
  },
  {
   "q": "Can I track a speaker across different videos?",
   "a": "No. pyannote speaker IDs (SPEAKER_00, SPEAKER_01) reset on every video and never exceed five per clip. Almost a fifth of segments (19.3%, concentrated on Germany's WELT) have no speaker label at all."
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
    "tip": "YouTube channel from video metadata",
    "width": "13%"
   },
   {
    "name": "country",
    "tip": "Channel's country",
    "width": "10%"
   },
   {
    "name": "date",
    "tip": "YouTube upload date (UTC)",
    "width": "11%"
   },
   {
    "name": "start",
    "tip": "Timestamp in the video (h:mm:ss)",
    "width": "8%"
   },
   {
    "name": "speaker",
    "tip": "Anonymous speaker label, local to one video",
    "width": "11%"
   },
   {
    "name": "decode",
    "tip": "Language Whisper was forced to use",
    "width": "7%"
   },
   {
    "name": "text",
    "tip": "Raw Whisper output, uncleaned",
    "width": "40%"
   }
  ],
  "rows": [
   [
    "Jovem Pan News",
    "Brazil",
    "2025-06-23",
    "6:11:10",
    "null",
    "pt",
    "Isso, exatamente. A Força de Defesa Israelense mantém um canal no Twitter em persa"
   ],
   [
    "WELT",
    "Germany",
    "2025-11-30",
    "11:01:50",
    "null",
    "de",
    "Er hat die militärischen Probleme. Er hat die Probleme mit den Amerikanern, die Druck auf ihn ausüben,"
   ],
   [
    "ABC News",
    "United States",
    "2025-11-25",
    "7:20:12",
    "SPEAKER_03",
    "en",
    "pretty much with what the president wants to do but again the sequence of events is extraordinary"
   ],
   [
    "WELT",
    "Germany",
    "2024-10-17",
    "7:55:19",
    "null",
    "de",
    "Die Lösung zur Beendigung des Krieges könne nicht in einem Handel mit ukrainischem Territorium oder gar seiner Souveränität bestehen, so Zelensky."
   ],
   [
    "Jovem Pan News",
    "Brazil",
    "2024-10-17",
    "1:55:35",
    "SPEAKER_02",
    "pt",
    "Eu vou perder boa parte do que eu paguei para a incorporadora,"
   ],
   [
    "Jamuna TV",
    "Bangladesh",
    "2025-11-24",
    "0:25:29",
    "SPEAKER_04",
    "bn",
    "আমরা আসে পাসে আছি, যে কোয়েক জন্য মানস উপরে আছি"
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "YouTube upload date (UTC), repeated on every segment of a video. Missing on 945 segments (13 Bangladeshi videos pulled from Pakistani folders)."
   },
   {
    "column": "start, end",
    "note": "Seconds from the start of the video. For India's 15-minute windows, the window offset is already added."
   },
   {
    "column": "speaker",
    "note": "Anonymous pyannote label (SPEAKER_00, etc.), local to a single video, capped at five, and null on 19.3% of segments."
   },
   {
    "column": "decode language",
    "note": "Language Whisper was forced to use, not detected. Mismatches the channel's declared language on 294 videos."
   },
   {
    "column": "text",
    "note": "Raw Whisper output, uncleaned and untranslated. English translations for 20,575 videos live in a separate table."
   },
   {
    "column": "confidence",
    "note": "avg_logprob repeats across adjacent segments and cannot catch wrong-language decodes. Do not filter on it."
   }
  ],
  "fine": "Remaining 17 columns store IDs, source paths, declared channel language, panel tag, and India window IDs. Country is stored as a two-letter ISO code."
 }
};
