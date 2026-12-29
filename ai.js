/*
  The artificial intelligence section of the Summary tab, and the Australian bills it counts.
  ai-bills.js holds the U.S. bills. It is written by a script from the official GovInfo status files.
    AI_BILLS_AU  every counted Australian bill: number, title, how far it has got, date introduced
                 (law, both, one = passed one chamber, cmte, intro = no vote yet, dead = not proceeding)
    AI_LATEST    official developments, newest first. go = id of the entry in data.js, or url = an official page
    AI_NEWS      news about AI in general, newest first, in our own words
  Set AI_BILLS_CHECKED when both bill counts are refreshed, and AI_NEWS_UPDATED when the news is.
*/
const AI_BILLS_CHECKED = "2026-12-24";
const AI_NEWS_UPDATED = "30 December 2026, 6 am Sydney time";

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
  { d: "2026-12-22", j: "US", text: "A White House memo told agencies to enforce existing laws against harmful uses of AI. It adds no new rules.", go: "us-siforce" },
  { d: "2026-12-21", j: "US", text: "Congress passed the Export Controls Modernization Act, which covers AI chips. The President says he will let it become law unsigned.", go: "us-s6088" },
  { d: "2026-12-17", j: "US", text: "NIST asked how deepfakes can be detected reliably enough for court. Comments close 16 February 2027.", go: "us-deepfake" },
  { d: "2026-12-14", j: "US", text: "The House passed the CREATE AI Act, for shared research computing, and the LIFT AI Act, for AI literacy in schools.", go: "us-hr2385" },
  { d: "2026-12-11", j: "AU", text: "The Prime Minister said AI standards will be legislated in 2027 and that humans must stay in control of AI.", go: "au-ai-frontier" },
  { d: "2026-12-10", j: "AU", text: "Privacy policies must now disclose automated decisions that could significantly affect people.", go: "au-ai-privacy" },
  { d: "2026-12-10", j: "US", text: "The Senate passed the Children's AI Toy Safety Act. The House has not acted on it.", go: "us-s5171" },
  { d: "2026-12-02", j: "AU", text: "The Digital Duty of Care Act became law. It covers AI services, and the main duty starts in December 2027.", go: "au-ai-duty" },
  { d: "2026-11-27", j: "US", text: "Commerce opened a second route into its program for exporting American AI packages.", go: "us-siexp" },
  { d: "2026-11-24", j: "AU", text: "Parliament's AI inquiry made 46 recommendations, including human oversight and incident reporting.", go: "au-ai-jsc" }
];

const AI_NEWS = [
  { d: "2026-12-29", place: "California", title: "Campaign spends over $1 million urging California to pass two bills on safety checks for powerful AI", source: "When In Your State", url: "https://wheninyourstate.com/california/california-faces-renewed-pressure-for-stricter-ai-laws-as-1-million-campaign-targets-technology-safety-rules/" },
  { d: "2026-12-28", place: "China", title: "Lawmakers start reviewing China's first national AI law, a draft of 81 articles with special rules for critical AI", source: "PANews, citing Xinhua", url: "https://panews.io/articles/01a2ba6a-d90c-7320-89d1-133fe54c0814" },
  { d: "2026-12-27", place: "United States", title: "Californians in Congress plan to lead a push for federal AI safety rules in January", source: "Los Angeles Times, via Yahoo News", url: "https://www.yahoo.com/news/politics/articles/washington-failed-ai-safety-californians-110000358.html" },
  { d: "2026-12-25", place: "India", title: "India asks whether it needs new AI rules, with comments due by 31 January", source: "PTI, via ETV Bharat", url: "https://www.etvbharat.com/en/technology/meity-starts-consultation-on-ai-regulation-seeks-stakeholders-suggestions-by-jan-31-enn26122407713" },
  { d: "2026-12-24", place: "United States", title: "Draft bill from both parties would require safety tests and 72-hour incident reports for the most advanced AI", source: "Covington", url: "https://www.globalpolicywatch.com/2026/12/bipartisan-house-lawmakers-release-discussion-draft-of-the-safe-ai-act/" },
  { d: "2026-12-23", place: "Illinois", title: "Illinois AI safety law starts on 1 January, with outside audits and 72-hour incident reports", source: "Capitol News Illinois, via NPR Illinois", url: "https://www.nprillinois.org/illinois/2026-12-23/ai-regulations-consumer-measures-among-new-2027-laws" },
];
