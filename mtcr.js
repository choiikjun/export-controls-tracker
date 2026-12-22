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
  tsa: ["Space launch safeguards agreement with the U.S. (PDF)", "https://www.state.gov/wp-content/uploads/2026/07/63510-Australia-Nonproliferation-Technology-Transfer-10.26.2023-with-Unclassified-Arrangement_Redacted.pdf"],
  asa: ["Australian Space Agency: Technology Safeguards Agreement", "https://www.space.gov.au/technology-safeguards-agreement"],
  jsct: ["Treaties Committee report on space launches, chapter 2", "https://www.aph.gov.au/Parliamentary_Business/Committees/Joint/Treaties/AU-USSpaceLaunches/Report/Chapter_2_-_AU-US_Space_Launches"],
  launch: ["Australian Launch Permit guidelines 2026 (PDF)", "https://www.space.gov.au/sites/default/files/2026-07/2026_Guidelines_Australian%20Launch%20Permit.pdf"],
  usc: ["22 U.S.C. 2778, Arms Export Control Act § 38", "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title22-section2778&num=0&edition=prelim"],
  itar: ["U.S. final rule on the AUKUS exemption, 30 December 2025", "https://www.federalregister.gov/d/2025-23998"],
  ddtc: ["U.S. State Department licensing notice, 8 December 2026", "https://www.federalregister.gov/d/2026-24867"]
};
const MTCR = {
  short: [
    "The MTCR is a political understanding between 35 countries to limit the spread of missiles and drones that could deliver weapons of mass destruction. Australia joined in 1990.",
    "It is not a treaty and is not legally binding. It takes effect on exporters through each country's own law.",
    "In Australia it works mainly through the Defence and Strategic Goods List (DSGL), which includes the regime's items. Exporting a listed item needs a permit or an exception.",
    "The list tells you an item is controlled. It does not clearly tell you whether the regime's strictest rule applies to it. Many of the open questions below start there."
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
    { id: "timing", q: "Do the lists line up in time?",
      says: ["The current MTCR Annex dates from 2024. The DSGL 2026 starts on 23 December 2026.", "The excluded list was made in August 2024 and refers to DSGL codes."],
      open: "The DSGL 2026 explanatory statement says the list was aligned with changes in the regimes, but does not tie any change it describes to the MTCR by name. We have not compared every Annex entry with the DSGL.", src: ["annex", "dsgl", "es", "etl"] },
    { id: "us", q: "Will Australia follow the United States?",
      says: ["Since August 2025 the U.S. State Department has reviewed Category I drones in a similar way to crewed fighter aircraft.", "A U.S. House bill, H.R. 3068, would end the presumption of refusal for some allies, including Australia. A House committee has approved it."],
      open: "We found no Australian statement that adopts or rejects the U.S. approach. A U.S. approval does not replace an Australian permit where one is needed.", src: ["ddtc"], go: ["us-hr3068", "See H.R. 3068"] }
  ],
  deep: [
    { id: "drones", title: "Drones", intro: "The MTCR sorts drones by range and payload. The DSGL sorts them by military design, flight time, range and spraying equipment. So one drone can get different answers under each.",
      head: ["Type of drone", "MTCR", "DSGL 2026", "On Australia's excluded list?"],
      rows: [
        ["Military, 500 kg or more for 300 km or more", "Category I, item 1.A.2", "ML10.c.1", "Yes, by range"],
        ["Military, lighter payload, 300 km or more", "Category II, item 19.A.2", "ML10.c.1", "Yes, by range"],
        ["Not military, 300 km or more", "Category I or II, depending on payload", "9A012 if it meets the flight time test, otherwise 9A112.a", "Not named"],
        ["Under 300 km, flies itself or beyond sight, with a spraying system over 20 litres", "Category II, item 19.A.3", "9A012 if it meets the flight time test, otherwise 9A112.b", "Not named"],
        ["Under 300 km, not military, no such spraying system, flies an hour or more beyond sight", "The complete drone is not listed", "9A012", "Not named"]
      ],
      src: ["annex", "dsgl", "etl"],
      open: [
        { q: "Which range and payload count?",
          says: ["The Annex uses maximum range with full fuel in still air. It says governments will take account of the ability to trade range against payload.", "The DSGL's general definition of “missiles” needs 500 kg and 300 km. Some entries, such as 1C101, use range alone."],
          open: "A drone advertised below 500 kg could still be treated as Category I if it can carry more over a shorter distance that is still 300 km. We found no Australian guidance on how Defence works this out.", src: ["annex", "dsgl"] },
        { q: "Do farm and cloud-seeding drones count?",
          says: ["The Annex and 9A112.b both cover drones with a spraying system over 20 litres, or modified to take one. Their notes give crop dusting and cloud seeding as examples.", "The Annex leaves out model aircraft made for recreation or competition."],
          open: "They can count, even with a short range. Many exporters may not expect a farm drone to be an MTCR item. Whether a drone is “designed or modified” for a tank that large depends on the facts.", src: ["annex", "dsgl"] },
        { q: "When does a civil drone become a military one?",
          says: ["ML10 covers military drones and 9A012 covers others. The excluded list names long-range drones under ML10.c only."],
          open: "The answer decides more than the code. On our reading, a long-range drone under ML10.c loses licence-free treatment, while a similar one under 9A012 or 9A112.a may keep it.", src: ["dsgl", "etl"] }
      ] },
    { id: "space", title: "Space launch", intro: "A rocket that can launch a satellite uses much the same technology as a ballistic missile. The MTCR therefore lists space launch vehicles with missiles, even when the purpose is peaceful.",
      head: ["Item", "MTCR", "DSGL 2026", "On Australia's excluded list?"],
      rows: [
        ["Space launch vehicle", "Category I if it can carry 500 kg for 300 km. Otherwise Category II if it can reach 300 km", "9A004.a", "Not named. Only “classified” spacecraft, assemblies, payloads and technology are listed under 9A004"],
        ["Sounding rocket, 300 km or more", "Category I or II, by the same test", "9A104", "Not named"],
        ["Rocket stages and engines", "Category I or II, depending on the rocket they suit", "Several entries, including 9A005, 9A105 and 9A119", "Not named under these codes. Military ones are listed under ML4.a"],
        ["Launch support equipment", "Category II, item 12", "9A115", "Not named"],
        ["Factories for launch vehicles", "Category I for Category I vehicles", "9B116", "Not named"]
      ],
      src: ["annex", "dsgl", "etl"],
      open: [
        { q: "Does a peaceful purpose help?",
          says: ["The Guidelines say they are not designed to impede national space programs, as long as those programs could not contribute to delivering weapons of mass destruction.", "They also apply the strong presumption of refusal to Category I items whatever the purpose."],
          open: "Both statements stand side by side. We found no Australian document that says how Defence balances them for a launch company.", src: ["guide"] },
        { q: "Does the U.S. safeguards agreement settle it?",
          says: ["The agreement has been in force since 23 July 2024. It lets U.S. launch vehicles be used from Australia and sets how the technology is protected.", "The Space Agency says each launch still needs licences and permits from both governments, and that joint work on launch technology is outside the agreement.", "Under the agreement, Australia may not use money from these launches for MTCR Category I systems. The Agency told Parliament that Australia charges no launch fees, so there is no such money.", "Countries outside the MTCR may not supply significant inputs to essential launch parts unless both governments agree."],
          open: "It does not replace an export permit. One submission asked Parliament to have the government publish a guide showing which rules apply to launch companies. We have not found one.", src: ["tsa", "asa", "jsct"] },
        { q: "Is a launch permit enough?",
          says: ["The Space Agency's 2026 launch permit guidelines list defence and strategic goods exports among other rules an applicant may need to meet. They do not mention the MTCR."],
          open: "A launch permit and an export permit are separate. It is not clear when a launch from Australia, where the vehicle leaves the country, counts as an export. We could not confirm Defence's view, so ask before relying on either answer.", src: ["launch", "pe"] }
      ] },
    { id: "aukus", title: "AUKUS transfers", intro: "The MTCR has no exception for trade between partners. The licence-free arrangements between Australia, the UK and the U.S. do. Each country decides what to leave out of them.",
      head: ["Question", "Australian law", "U.S. defence trade rules (ITAR)"],
      rows: [
        ["What is left out for missiles?", "Items matching both a DSGL code and a description on the excluded list", "MTCR Category I items, and Category II items for use in rocket systems, by law"],
        ["Which wording is used?", "Mostly its own: 500 kg and 300 km in some places, 300 km alone in others. The MTCR Annex is cited for one item, on classified energetic materials", "The MTCR Annex itself"],
        ["Are dual-use missile parts left out?", "Not named. The only dual-use codes are 1C350, 1C351, 1C353, 1E001, 9A004, 9E001, 9E002 and four in Category 5", "Those on the U.S. Munitions List for use in rocket systems are left out. Other dual-use goods fall under separate Commerce Department rules, not reviewed here"],
        ["What must the exporter do?", "Check the recipient and place qualify, hold a Defence client registration number, and give Defence the details before goods or technology leave Australia", "Meet the conditions of the exemption, section 126.7"]
      ],
      src: ["dtca", "dtcr", "pe", "etl", "usc", "itar"],
      open: [
        { q: "Can MTCR dual-use items move licence-free from Australia?",
          says: ["The excluded list does not name codes such as 9A104 or 9A112.", "The Guidelines do not distinguish between exports to partners and to others."],
          open: "On our reading they can, if every other condition is met. That would sit oddly beside the presumption of refusal, because no permit decision would be made at all. We found no official explanation. Confirm with Defence first.", src: ["etl", "guide", "faq"] },
        { q: "What about factories and production equipment?",
          says: ["The Guidelines do not authorise transfers of Category I production facilities at all.", "On the excluded list, the production entries (ML18) name shoulder-fired missiles, landmines, cluster munitions and some engine and submarine items. They do not name longer-range missiles or 9B116."],
          open: "This is the widest gap we found between the MTCR and the text of the excluded list. Other rules or Defence practice may close it, but we could not confirm that. Joint missile production with the U.S. is where it could matter most.", src: ["guide", "etl", "dsgl"] },
        { q: "Can a licence-free item still need a U.S. approval?",
          says: ["The Space Agency told Parliament that U.S. limits on launch technology would still apply, and that it expected no loosening for Category I.", "In its December 2025 rule, the U.S. State Department declined to let companies decide for themselves what is “for use in rocket systems”."],
          open: "Yes. An item free to leave under Australian law may still need a U.S. licence if it contains U.S. controlled technology. The two exclusion lists are worded differently, so check both.", src: ["jsct", "itar", "usc"] }
      ] }
  ],
  not: "We looked for, and did not find, an Australian policy on the presumption of refusal, or any published figures on MTCR-related permits. Absence here does not prove there is none. Defence Export Controls can answer for a specific item through an export control assessment."
};
