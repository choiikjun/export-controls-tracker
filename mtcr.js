/* The Missile Technology Control Regime (MTCR) section on the Australia tab.
   "says" holds what a source states. "open" holds the open question or this site's own reading. Keep the two apart. */
const MTCR_CHECKED = "2026-12-22";
const MTCR_SRC = {
  guide: ["MTCR Guidelines", "https://www.mtcr.info/en/mtcr-guidelines/guidelines-for-transfer"],
  annex: ["MTCR Annex, the control list", "https://www.mtcr.info/en/mtcr-annex"],
  faq: ["MTCR questions and answers", "https://www.mtcr.info/en/faq"],
  dfat: ["DFAT: Missiles", "https://www.dfat.gov.au/international-relations/security/non-proliferation-disarmament-arms-control/missiles"],
  regimes: ["Defence: International obligations", "https://www.defence.gov.au/business-industry/exporting/export-controls-framework/international-obligations"],
  codes: ["Defence: The DSGL, what's new (April 2026, PDF)", "https://www.defence.gov.au/sites/default/files/2026-04/Defence-Export-Controls-DSGL-Whats-New.pdf"],
  dsgl: ["Defence and Strategic Goods List 2026", "https://www.legislation.gov.au/F2026L01789/latest/text"],
  es: ["DSGL 2026 explanatory statement", "https://www.legislation.gov.au/F2026L01789/asmade/text/explanatory-statement"],
  pe: ["Customs (Prohibited Exports) Regulations 1958", "https://www.legislation.gov.au/F1996B03403/latest/text"],
  dtca: ["Defence Trade Controls Act 2012", "https://www.legislation.gov.au/C2012A00153/latest/text"],
  dtcr: ["Defence Trade Controls Regulation 2013", "https://www.legislation.gov.au/F2013L00902/latest/text"],
  etl: ["Excluded DSGL goods and technology determination 2024", "https://www.legislation.gov.au/F2024L01100/latest/text"],
  fcl: ["Foreign Country List 2024", "https://www.legislation.gov.au/F2024L01019/latest/text"],
  wmd: ["Weapons of Mass Destruction Act 1995", "https://www.legislation.gov.au/C2004A04891/latest/text"],
  usc: ["22 U.S.C. 2778, Arms Export Control Act § 38", "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title22-section2778&num=0&edition=prelim"],
  itar: ["U.S. final rule on the AUKUS exemption, 30 December 2025", "https://www.federalregister.gov/d/2025-23998"],
  ddtc: ["U.S. State Department licensing notice, 8 December 2026", "https://www.federalregister.gov/d/2026-24867"]
};
const MTCR = {
  short: [
    "The MTCR is a political understanding between 35 countries to limit the spread of missiles and drones that could deliver weapons of mass destruction. Australia joined in 1990.",
    "It is not a treaty and is not legally binding. It takes effect on exporters through each country's own law.",
    "In Australia it works mainly through the Defence and Strategic Goods List (DSGL), which includes the regime's items. Exporting a listed item needs a permit or an exception.",
    "The list tells you an item is controlled. It does not clearly tell you whether the regime's strictest rule applies to it. Most of the open questions below start there."
  ],
  cats: [
    ["Category I", "Complete rockets and drones able to carry at least 500 kg for at least 300 km, including space launch vehicles. Also their main subsystems, such as rocket stages, engines and guidance sets, and the factories that make them.", "Strong presumption of refusal, whatever the purpose. Exporting production facilities is not authorised at all."],
    ["Category II", "Other complete rockets and drones with a range of at least 300 km, whatever they carry. Also dual-use materials, parts, test equipment, software and technology.", "Case by case. Strong presumption of refusal if the government judges the item is intended to deliver weapons of mass destruction."]
  ],
  law: [
    ["Control list", "The DSGL 2026 replaces the 2024 list on 23 December 2026. Defence explains that dual-use codes whose third character from the end is 1, such as 9A104, come from the MTCR. Notes on 21 entries say certain items “may be subject to” the MTCR Guidelines.", ["dsgl", "codes"]],
    ["Permits for goods", "Regulation 13E prohibits exporting DSGL goods without permission, with exceptions. The decision maker weighs 12 criteria. They include use contrary to Australia's international obligations or commitments, and the risk to countries developing weapons of mass destruction or the means of delivering them.", ["pe"]],
    ["Permits for technology and services", "The Defence Trade Controls Act covers supplying DSGL technology, providing services and brokering. Its regulation sets similar criteria, with fewer for some permits.", ["dtca", "dtcr"]],
    ["Items not on the list", "The Weapons of Mass Destruction Act prohibits supplies and exports that will or may assist a program for these weapons, or for missiles capable of delivering them. This is Australia's version of the catch-all control that the MTCR asks its partners to have.", ["wmd", "faq"]],
    ["Licence-free trade with the UK and U.S.", "Under section 5C, many DSGL items can move between approved parties in the three countries without a permit. A separate determination removes some items, including rockets, missiles and drones defined by the 300 km range.", ["dtca", "etl"]],
    ["Foreign Country List", "Section 15(4AA), with its definitions, is the only place where the Acts themselves name the MTCR. A country can be listed only if it belongs to all four export control regimes, or if the Minister is satisfied that listing it is in Australia's interests.", ["dtca", "fcl"]]
  ],
  open: [
    { id: "weight", q: "How much weight do the MTCR Guidelines carry in a permit decision?",
      says: ["The Guidelines set a strong presumption of refusal for Category I items, and leave the decision to each government.", "The 12 permit criteria do not mention the MTCR or any presumption of refusal. Criterion 2 refers to “international obligations or commitments”."],
      open: "The word “commitments” may be wide enough to cover a political commitment, which is how DFAT describes the MTCR. That is our reading. We found no published Australian document that says how Defence applies the presumption.", src: ["guide", "pe", "dfat"] },
    { id: "category", q: "Is my item Category I or Category II?",
      says: ["DSGL notes say “certain items” in an entry may be subject to the MTCR Guidelines.", "They do not say which items, and the list does not mark Category I or II."],
      open: "An exporter has to compare the item with the MTCR Annex. We could not confirm whether Defence tells applicants which category it has applied.", src: ["dsgl", "annex"] },
    { id: "missile", q: "What counts as a missile?",
      says: ["The DSGL's general definition of “missiles” needs both a 500 kg payload and a 300 km range.", "Some entries, such as 1C101, use their own definition: a range over 300 km, with no payload test.", "Drones are controlled under 9A012 by flight time, starting at 30 minutes in some cases, with no range test."],
      open: "A drone can be on the Australian list and still fall well below the MTCR thresholds. Being controlled and being an MTCR item are different questions, so check the definition used in each entry.", src: ["dsgl", "annex"] },
    { id: "aukus", q: "Does the MTCR limit AUKUS licence-free trade?",
      says: ["The Guidelines make no exception for trade between partners.", "Australia's excluded list uses the 500 kg and 300 km test in some places and 300 km alone in others. The only dual-use codes it names are 1C350, 1C351, 1C353, 9A004, 9E001, 9E002 and four in Category 5.", "The U.S. exemption for Australia and the UK excludes Category I items, and Category II items for use in rocket systems, by law."],
      open: "The two countries' exclusions do not appear to match. On our reading, many MTCR dual-use items, those numbered like 9A104, are not on Australia's excluded list, so they could move licence-free under Australian law if every other condition is met. The U.S. side may still need a licence. Confirm with Defence before relying on this.", src: ["guide", "etl", "dtca", "usc", "itar"] },
    { id: "space", q: "How are space launch vehicles treated?",
      says: ["The Guidelines say they are not designed to impede national space programs, but a large enough launch vehicle is a Category I item.", "The DSGL controls space launch vehicles under 9A004.a. Australia's excluded list covers only “classified” spacecraft, assemblies, payloads and technology under that code."],
      open: "It is not clear how Defence weighs a peaceful space purpose against the presumption of refusal. It is also unclear whether a civil launch vehicle could be sent licence-free to the UK or U.S. The text we read does not plainly exclude it.", src: ["guide", "dsgl", "etl"] },
    { id: "timing", q: "Do the lists line up in time?",
      says: ["The current MTCR Annex dates from 2024. The DSGL 2026 starts on 23 December 2026.", "The excluded list was made in August 2024 and refers to DSGL codes."],
      open: "The DSGL 2026 explanatory statement says the list was aligned with changes in the regimes, but does not tie any change it describes to the MTCR by name. We have not compared every Annex entry with the DSGL.", src: ["annex", "dsgl", "es", "etl"] },
    { id: "us", q: "Will Australia follow the United States?",
      says: ["Since August 2025 the U.S. State Department has reviewed Category I drones in a similar way to crewed fighter aircraft.", "A U.S. House bill, H.R. 3068, would end the presumption of refusal for some allies, including Australia. A House committee has approved it."],
      open: "We found no Australian statement that adopts or rejects the U.S. approach. A U.S. approval does not replace an Australian permit where one is needed.", src: ["ddtc"], go: ["us-hr3068", "See H.R. 3068"] }
  ],
  not: "We looked for, and did not find, an Australian policy on the presumption of refusal, or any published figures on MTCR-related permits. Absence here does not prove there is none. Defence Export Controls can answer for a specific item through an export control assessment."
};
