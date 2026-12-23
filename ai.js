/*
  The artificial intelligence section of the Summary tab, and the Australian bills it counts.
  ai-bills.js holds the U.S. bills. It is written by a script from the official GovInfo status files.
    AI_BILLS_AU  every counted Australian bill: number, title, how far it has got, date introduced
                 (law, both, one = passed one chamber, cmte, intro = no vote yet, dead = not proceeding)
    AI_LATEST    official developments, newest first. go = id of the entry in data.js, or url = an official page
    AI_NEWS      news about AI in general, newest first, in our own words
  Set AI_BILLS_CHECKED when both bill counts are refreshed, and AI_NEWS_UPDATED when the news is.
*/
const AI_BILLS_CHECKED = "2026-12-23";
const AI_NEWS_UPDATED = "24 December 2026, 6 am Sydney time";

const AI_BILLS_AU = { parliament: "48th", scanned: 334, rows: [
  ["r7537", "AI Kill Switch and Data Centre Control Bill 2026", "intro", "2026-09-07"],
  ["r7536", "Automated Decision-Making (Safeguards and Transparency) Bill 2026", "intro", "2026-09-07"],
  ["s1471", "Online Safety and Other Legislation Amendment (My Face, My Rights) Bill 2025", "intro", "2025-11-24"],
  ["s1461", "Electoral Legislation Amendment (Electoral Communications) Bill 2025 (No. 2)", "intro", "2025-07-30"],
  ["r7348", "Electoral Legislation Amendment (Electoral Communications) Bill 2025", "dead", "2025-07-28"],
  ["r7347", "Criminal Code Amendment (Using Technology to Generate Child Abuse Material) Bill 2025", "dead", "2025-07-28"]
] };

/* What the counts mean. Shown under each chart. */
const AI_COUNT_NOTE = {
  US: "Counts bills in the 119th Congress whose title names AI, chatbots or deepfakes. House and Senate versions count separately. Three more bills had their text enacted inside other laws. Bills still pending lapse on 3 January 2027.",
  AU: "Counts bills in the 48th Parliament whose title or official summary is about AI, deepfakes or automated decisions. The Digital Duty of Care Act also covers AI services, but its summary does not name AI, so it is not counted."
};

const AI_LATEST = [
  { d: "2026-12-21", j: "US", text: "Congress passed the Export Controls Modernization Act, which covers AI chips. It awaits the President.", go: "us-s6088" },
  { d: "2026-12-17", j: "US", text: "NIST asked how deepfakes can be detected reliably enough for court. Comments close 16 February 2027.", go: "us-deepfake" },
  { d: "2026-12-14", j: "US", text: "The House passed the CREATE AI Act, for shared research computing, and the LIFT AI Act, for AI literacy in schools.", go: "us-hr2385" },
  { d: "2026-12-11", j: "AU", text: "The Prime Minister said AI standards will be legislated in 2027 and that humans must stay in control of AI.", go: "au-ai-frontier" },
  { d: "2026-12-10", j: "AU", text: "Privacy policies must now disclose automated decisions that could significantly affect people.", go: "au-ai-privacy" },
  { d: "2026-12-10", j: "US", text: "The Senate passed the Children's AI Toy Safety Act. The House has not acted on it.", go: "us-s5171" },
  { d: "2026-12-02", j: "AU", text: "The Digital Duty of Care Act became law. It covers AI services, and the main duty starts in December 2027.", go: "au-ai-duty" },
  { d: "2026-11-27", j: "US", text: "Commerce opened a second route into its program for exporting American AI packages.", go: "us-siexp" },
  { d: "2026-11-24", j: "AU", text: "Parliament's AI inquiry made 46 recommendations, including human oversight and incident reporting.", go: "au-ai-jsc" },
  { d: "2026-11-19", j: "US", text: "A new rule controls remote access to advanced AI chips through data centres.", go: "us-remote" }
];

const AI_NEWS = [
  { d: "2026-12-23", place: "Illinois", title: "Illinois AI safety law starts on 1 January, with outside audits and 72-hour incident reports", source: "Capitol News Illinois, via NPR Illinois", url: "https://www.nprillinois.org/illinois/2026-12-23/ai-regulations-consumer-measures-among-new-2027-laws" },
  { d: "2026-12-23", place: "United States", title: "Members of both parties propose identity checks for people who share or download foreign AI models", source: "Blaze Media", url: "https://www.theblaze.com/tech/local-ai-regulation-bills" },
  { d: "2026-12-23", place: "Australia", title: "A year of rogue AI agents ends with a call for humans to stay in charge", source: "ABC News", url: "https://www.abc.net.au/news/2026-12-23/artificial-intelligence-2026-year-in-review/107526736" },
  { d: "2026-12-22", place: "New York", title: "New York will make AI developers describe their training data and label AI-made images", source: "Olean Times Herald", url: "https://www.oleantimesherald.com/2026/12/22/hochul-signs-ai-bill-vetoes-surveillance-pricing-ban/" },
  { d: "2026-12-22", place: "United States", title: "White House AI task force says existing laws can already be used against AI harms", source: "Associated Press, via Courthouse News", url: "https://www.courthousenews.com/facing-ai-fears-trump-task-force-says-in-new-memo-it-will-enforce-laws-to-protect-americans/" },
  { d: "2026-12-22", place: "United States", title: "AI companies propose their own rules, including mandatory testing, before Democrats take over the House", source: "Reuters, via WTVB", url: "https://wtvbam.com/2026/12/22/factbox-ai-giants-seek-to-shape-us-rules-ahead-of-democratic-takeover-of-congress/" }
];
