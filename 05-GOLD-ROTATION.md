# GOLD ROTATION — ৪টা GOLD script, ঘুরে ঘুরে, প্রতিবার আগের চেয়ে ভালো

User (২০২৬-১২-২৪): *"ei 4ta loop hisabe ashbe… shudu ei 4ta exactly ashbe na barbar, din din aro updated hobe"*।

**মানে:** প্রতিটা নতুন script-এর একটা **BASE GOLD** থাকবে, নিচের ক্রমে ঘুরে। BASE থেকে আসে **গঠন ও কৌশল**, বাক্য নয়। আর প্রতিটা script-এ BASE-এর চেয়ে অন্তত **একটা জিনিস সত্যিই ভালো** হবে।

## Loop

**G1 → G2 → G3 → G4 → আবার G1**

| | GOLD script | এখান থেকে যা নেবেন | যা এবার আরও ভালো করবেন |
|---|---|---|---|
| **G1** | [3-Plane Laser Levels](scripts/GOLD-6-best-3-plane-laser-levels-2026.md) · ১ মাসে ৮.৪k view | Hook = fine print-এর গণিত। প্রতি পিকের একটাই role, recap-এ সেই role ফিরে আসে। Limit-এর পরে আরেকটা plus। Free check = hook-এর ধাঁধার সমাধান। | পিকগুলো ছোট (~২০০ শব্দ); test-এর ফল প্রায় শুধু #1-এ; পিকে পিকে callback কম |
| **G2** | [Cordless Snow Shovel](scripts/GOLD-5-best-cordless-snow-shovel-2026.md) · ২ মাসে ১৯k view | Hook = তিন outlet, এক মেশিন, তিন উত্তর। একটা feature সব পিক জুড়ে callback। Villain-এ এক লাইনের punch। #1-এ নিজের দুর্বলতা স্বীকার। | ৫ পিক ছিল, এখন সবসময় ৬; published text-এ "current price" আছে, নেবেন না |
| **G3** | [Portable Kerosene Heaters](scripts/GOLD-6-best-portable-kerosene-heaters-2026.md) · view জানা নেই | Hook = দুই authority-র সরাসরি বিরোধ + "which do you buy?"। একই মাপ (ওজন, runtime) এক পিক থেকে আরেক পিকে টেনে তুলনা। Listing-এর গরমিল খোলাখুলি বলা। Free upgrade = নম্বর দেওয়া safety check। | বাক্য বেশি ছোট (avg ১০.৭, লক্ষ্য ১৩–১৫); "Nobody tested this exact heater" চার পিকে হুবহু; role label সাধারণ ("the entry pick") |
| **G4** | [Portable Space Heaters](scripts/GOLD-6-best-portable-space-heaters-2026.md) · view জানা নেই | Hook = একই ঘর, একই watt, দ্বিগুণ ফল। Myth #5-এ ভাঙে, #4-এ শোধ হয়। Villain = একটা test-এর দৃশ্য (উল্টে পড়েও চলছে) + নিরাপদ বিকল্প। Recap = ঘর/পরিস্থিতি → product। | প্রতি পিকে "Its place in the lineup is…" হুবহু এক; #2-এ আলাদা honest limit block নেই |

"কেন চলেছে" অংশটা script-এর গঠন দেখে অনুমান। Analytics (CTR, retention) দেখা হয়নি।

## প্রতিটা script-এ যা করবেন

1. নিচের **Ledger**-এর শেষ সারি দেখুন, তার পরেরটাই এবারের BASE। BASE script-টা পুরো পড়ুন।
2. Dossier-এ এক লাইন লিখুন: `BASE: G_ · UPGRADE: {BASE-এর কোন দুর্বলতা, এবার কীভাবে ভালো হবে}`।
3. Hook আর villain **টাইপ** আগের মতোই [03-HOOK-PLAYBOOK.md](03-HOOK-PLAYBOOK.md) ledger আর রিসার্চ ঠিক করবে। BASE-এর hook টাইপ নিষিদ্ধ থাকলে শুধু তার কৌশলটা (loop, callback, শোধ) নিন।
4. লেখার পর `node tools-gold-check.js <script.txt>` চালান। GOLD-এর সাথে মিলে যাওয়া বাক্যাংশ নতুন করে লিখুন।
5. Script শেষ হলে Ledger-এ সারি যোগ করুন। GOLD-এর গঠন topic-এর সাথে না মিললেও ক্রম ভাঙবেন না; যতটুকু মেলে ততটুকু নিন।

**RULES.md সবসময় GOLD-এর উপরে।** ৬ পিক, hook ≤১৫০, প্রতি পিক ২৩০–২৪০, villain #4-এর পরে, দাম/rating/"Amazon" শূন্য, outlet-প্রতি সর্বোচ্চ ৪–৫ বার। পুরনো GOLD-এ অন্য কিছু থাকলেও।

## হুবহু আসবে না

- **নেওয়া যাবে না:** GOLD-এর hook-এর প্রথম বাক্য, punch line, role line, myth-এর ভাষা, free upgrade-এর ভাষা, comment প্রশ্ন। আগের ৪টা script-এর গুলোও নয়।
- **একই থাকবে** (channel-এর পরিচয়): `Number n, the …` · `Now, the honest limit(s).` · `Buy it for/if … Skip it if …` · `So why isn't it number one?` · `That's why it's number one.` · links আর "prices move fast" লাইন।

## দিন দিন আপডেট

- **প্রতিটা script-এ একটা UPGRADE**, যা দেখানো যায়: আরও শক্ত test-এর সংখ্যা, নতুন ধরনের callback, পরিষ্কার role, ভালো pacing, নতুন free upgrade। "আরও ভালো লেখা" গণ্য নয়। Upgrade মানে বানানো তথ্য কখনো নয়।
- **নতুন Claude model এলে** পুরনো GOLD-এর মাপে আটকে থাকবেন না। এগুলো ন্যূনতম মান, ছাদ নয়। তবে RULES.md আর এই loop একই থাকবে।
- **প্রতি loop শেষে (৪টা script)** চারটা UPGRADE মিলিয়ে দেখুন কোনটা রাখার মতো, user-কে বলুন। User রাজি হলে উপরের টেবিল বা RULES.md-এ তুলুন।
- **নতুন GOLD শুধু user ঠিক করবে।** কোনো script ২১ দিনে ভালো view পেলে user-কে প্রস্তাব দিন: loop-এ যোগ হবে, নাকি সবচেয়ে দুর্বল GOLD-এর জায়গা নেবে।

## Ledger

| # | তারিখ | Script | BASE | UPGRADE (কী ভালো হলো) | ২১ দিনের view |
|---|---|---|---|---|---|
| 0 | ২০২৬-১২-২৪ | (loop শুরু, এখনো কোনো script নেই) | — | — | — |
| 1 | ২০২৬-১২-২৪ | [Heated Water Hoses for RVs and Livestock Waterers](scripts/6-best-heated-water-hoses-for-rvs-and-livestock-waterers-2026.txt) | G1 | প্রতি পিক ২৩০–২৪০ শব্দ (BASE ~২০০); খোলা spigot-এর callback #6 → #4 → #1; wattage-এর callback #5 → #4 → villain → #3 → #1 | — |
| 2 | ২০২৬-১২-২৪ | [Pressure Washer Foam Cannons](scripts/6-best-pressure-washer-foam-cannons-2026.txt) | G2 | hook-এর মাপা সংখ্যা (৬০% drain test) চারবার ফেরে: #5-এ myth, #3-এ কোন মডেল, #1-এ কেন জয়টা আসল; jet-size callback #6 → #4 → #3 | — |
| 3 | ২০২৬-১২-২৪ | [Radon Detectors for Home](scripts/6-best-radon-detectors-for-home-2026.txt) | G2 (foam cannon-এর সাথে একই সময়ে লেখা, তাই G2 দুইবার) | feature callback প্রতিটা পিকে: approved list-এ আছে কি নেই; ১৮ বনাম ৩০ counts #4 → #2; ৬ পিক, দামের কথা নেই | — |
| 4 | ২০২৬-১২-২৫ | [Whole House Humidifiers](scripts/6-best-whole-house-humidifiers-2026.txt) | G3 | দিনে কত গ্যালন, একই মাপ #6 → #5 → #4 → villain → #3 → #2 → #1; গড় বাক্য ১৩.০ (BASE ১০.৭); "কেউ test করেনি" ছয়বার নয়, একবার | — |
| 5 | ২০২৬-১২-২৫ | [Composting Toilets](scripts/6-best-composting-toilets-2026.txt) | G4 | প্রতি পিকে একই মাপ (খালি করার আগে কতবার) #6 → #1; প্রতিটা পিকে আলাদা honest limit; "lineup-এ এর জায়গা" লাইনটা আর নেই | — |
| 6 | ২০২৬-১২-২৫ | [Water Filter Systems for Home](scripts/6-best-water-filter-systems-for-home-2026.txt) | G4 (composting toilets-এর সাথে একই সময়ে লেখা, তাই G4 দুইবার) | প্রতি পিকে আলাদা role line; #2-এ আলাদা honest limit block; hook-এর ধাঁধা free upgrade-এ শোধ; arsenic-এর callback #6 → #4 → villain → #2 → #1 | — |
| 7 | ২০২৬-১২-২৫ | [Shower Filters](scripts/6-best-shower-filters-2026.txt) | G1 | গ্যালনের হিসাব ১০ মিনিটের গোসলে বদলানো, callback #6 → #4 → villain → #2 → #1; চারটা পিকে বাইরের lab-এর ফল (BASE-এ প্রায় শুধু #1-এ) | — |
| 8 | ২০২৬-১২-২৬ | [Wood Stove Fans](scripts/6-best-wood-stove-fans-2026.txt) | G2 | একটাই মাপ (fan চালু হতে stove top কত গরম লাগে) ছয় পিক আর villain-এ ফেরে, তারপর free test আর comment প্রশ্ন হয়; ৬ পিক, দামের কথা নেই | — |
| 9 | ২০২৬-১২-২৭ | [Tri Fuel Generators](scripts/6-best-tri-fuel-generators-for-home-backup-2026.txt) | G3 | প্রতি পিকে natural gas running watt, গড় বাক্য 14.1 (BASE 10.7), প্রতিটা পিকের আলাদা role line, "কেউ test করেনি" লাইন বারবার নেই | — |
| 10 | ২০২৬-১২-২৮ | [Drywall Banjo Taping Tools](scripts/6-best-drywall-banjo-taping-tools-2026.txt) | G4 | প্রতি পিকে একই তিন ভাগের রায় (cut · corners · cleanup), একই ক্রমে hook থেকে tail পর্যন্ত; role line আলাদা আর recap-এ হুবহু ফেরে; #2-এ আলাদা honest limit block; "lineup-এ এর জায়গা" লাইন নেই | — |
| 11 | ২০২৬-১২-২৮ | [Cordless Work Lights](scripts/6-best-cordless-work-lights-for-garage-and-jobsite-2026.txt) | G1 | প্রতি পিকে একই দুই সংখ্যার হিসাব (big number · long number), hook থেকে free habit পর্যন্ত; পিক ২৩০–২৪০ শব্দ (BASE ~২০০); পিকে পিকে বেশি callback | — |

**পরেরটা: G2**
