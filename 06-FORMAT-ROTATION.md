# FORMAT ROTATION — প্রতিটা script আলাদা ধরনের (সবার আগে এটা)

User (২০২৬-১২-২৯): YouTube "generic or repetitive content" বলে একটা channel-এর monetization বন্ধ করেছে। ৪৩টা script ফাইল মেপে দেখা গেছে ৩১–৩২টায় একই বাক্য, একই ক্রম ("Now, the honest limit" → "So why isn't it number one?" → "Buy it for / Skip it if")।

**মানে:** শুধু শব্দ নয়, **ভিডিওটা কোন প্রশ্নের উত্তর দিচ্ছে আর কোন ক্রমে**, সেটা বদলাবে। এই ফাইল গঠনের ব্যাপারে RULES.md §৪, 02 আর 05-এর উপরে। **Compliance (দাম, rating, "Amazon"), fact-check, সোর্স আর spec cross-match আগের মতোই, সব format-এ।**

লক্ষ্য দর্শককে সত্যিই আলাদা কিছু দেওয়া। একই script-এর শব্দ ঘুরিয়ে লেখা এই নিয়ম মানা নয়।

---

## ৬টা format

| | Format | দর্শকের প্রশ্ন | Product | গঠন |
|---|---|---|---|---|
| **F1** | Ranked countdown | "সেরা কোনটা?" | ৬ | 02-SCRIPT-PROMPT.md-এর গঠন, নিচের নিষেধ মেনে |
| **F2** | Head to head | "এই দুই/তিনটার মধ্যে কোনটা?" | ২–৩ | round ধরে (কাজ, মাপ, রক্ষণাবেক্ষণ)। প্রতি round-এ সবাই একসাথে, product ধরে আলাদা block নয় |
| **F3** | Fix the problem | "আমার সমস্যাটা কীভাবে মেটাব?" | ৩–৫ | সমস্যা → আসল কারণ → বিনা খরচের সমাধান আগে → কখন কেনা দরকার → কোন অবস্থায় কোনটা |
| **F4** | Myth on trial | "এই দাবিটা কি সত্যি?" | ৩–৫ | দাবি → পক্ষে প্রমাণ → বিপক্ষে প্রমাণ → রায় → রায় অনুযায়ী পছন্দ। Product এখানে প্রমাণ, তালিকা নয় |
| **F5** | Buyer's decision guide | "আমার জন্য কোনটা?" | ৪–৬ | ৩–৪টা প্রশ্ন; প্রতিটার উত্তরে দর্শক একটা দিকে যায় আর product বেরিয়ে আসে। কোনো ranking নেই |
| **F6** | Hands-on | "ব্যবহার করলে কেমন?" | ১–৩ | user-এর নিজের test বা ফুটেজ। **User উপাদান না দিলে এই format নেওয়া যাবে না** |

**Title-ও format মেনে:** শুধু F1-এ `6 Best {Category} 2026`। বাকিতে keyword থাকবে, কিন্তু প্রশ্নটাও থাকবে। যেমন F2 `{A} vs {B}: Which {Category} Fits You?`, F3 `{Problem}? Try This Before You Buy a {Category}`, F4 `Does {Claim} Matter in a {Category}?`, F5 `How to Choose a {Category} in 2026`। Title-এর প্রতিশ্রুতি script-এ পূরণ হতে হবে।

## কোনটা বাছবেন

1. নিচের **Ledger** দেখুন। **আগের script-এর format আবার নয়। F1 প্রতি ৪টা script-এ সর্বোচ্চ ১টা।**
2. বাকিগুলোর মধ্যে রিসার্চ যেটার সাথে মেলে:
   - দুই জনপ্রিয় মডেলের কাছাকাছি স্পেক বা বিরোধী test → F2
   - মানুষ সমস্যা লিখে খোঁজে ("won't start", "keeps freezing") → F3
   - box-এর একটা সংখ্যা বা দাবি সোর্সে টেকে না → F4
   - একেক বাড়ি/কাজে একেক উত্তর → F5
   - user-এর নিজের test/ফুটেজ আছে → F6, সবার আগে
3. Dossier-এ এক লাইন: `FORMAT: F_ · কেন: … · আগেরটা: F_ · নতুন অবদান: …`
4. Topic-only বা agent mode-এও এই ক্রম চলে। Agent নিজে বাছবে, কারণ log-এ লিখবে।

## নতুন অবদান — প্রতিটা script-এ অন্তত একটা

Listing আর অন্য outlet-এর কথা জোড়া দেওয়া যথেষ্ট নয়। অন্তত একটা থাকতে হবে, আর script-এ সেটা দেখাতে হবে:

- **নিজের হিসাব**, ইনপুট আর ধাপসহ (যেমন runtime-কে "এক driveway-তে কয়টা battery"-তে বদলানো)
- **নিজের বানানো তুলনা**, যা কোনো সোর্সে তৈরি অবস্থায় নেই
- **সোর্সদের বিরোধের ব্যাখ্যা** (আলাদা test শর্ত, আলাদা মডেল), প্রমাণসহ
- **User-এর নিজের test, ছবি বা অভিজ্ঞতা** (সবচেয়ে শক্ত)

**বানানো কিছু নয়।** User উপাদান না দিলে "we tested", "I used", "in our shop", "we talked to owners" লেখা যাবে না।

## নিষিদ্ধ বাক্য (সব format)

এগুলো বা এদের সামান্য ঘোরানো রূপ আর নয়:

- `Now, the honest limit(s)` · `So why isn't it number one?` · `That's why it's number one`
- `Buy it for/if … Skip it if …` জোড়া
- `Before the top three, the promise I made` · `Now the part nobody mentions`
- `Hold that number` / `Hold that` · `Before you pay, ask one question` · `Quick recap`
- `Its place in the lineup is …`

**কাজটা থাকবে, ছাঁচ নয়:**
- **দুর্বলতা বলতেই হবে**, কিন্তু যেখানে প্রাসঙ্গিক সেখানে, নিজের ভাষায়। কখনো শুরুতেই, কখনো তুলনার ভেতরে। প্রতি product-এ একই জায়গায় নয়।
- **কার কেনা উচিত নয়**, সেটা সব product-এ আলাদা লাইনে নয়; যেখানে ভুল কেনার আসল ঝুঁকি, সেখানে।
- **Villain আর free upgrade ঐচ্ছিক।** রিসার্চে সত্যিই থাকলে নিন, জায়গা বদলান। F3-তে বিনা খরচের সমাধান শুরুতেই আসে।
- **Recap ঐচ্ছিক।** করলে format-এর প্রশ্নের উত্তর দিয়ে, product-এর তালিকা দিয়ে নয়।

## F1 নিলে বাড়তি নিয়ম

- `Number six, the …` opener চলবে, কিন্তু ছয়টা block-এর ভেতরের ক্রম এক হবে না। কমপক্ষে ৩ রকম: কোনোটা দুর্বলতা দিয়ে শুরু, কোনোটা test-এর ফল দিয়ে, কোনোটা ব্যবহারের দৃশ্য দিয়ে।
- Block-এর দৈর্ঘ্য সমান নয়: ১৪০–৩২০ শব্দ, যার বলার বেশি আছে সে বেশি পাবে। **"২৩০–২৪০ শব্দ" নিয়মটা আর নেই।**

## দৈর্ঘ্য

Hook সব format-এ ১৫০ শব্দের মধ্যে। মোট: F1 ১,৭০০–১,৯৮০; বাকি ১,৩০০–১,৯০০। বলার কথা শেষ হলে থামুন, শব্দ ভরাট নয়।

`.txt`-এর প্রথম লাইনে `<!-- FORMAT: F3 -->` লিখুন। Block marker (`##HOOK` ইত্যাদি) format অনুযায়ী: F2 `##R1 ##R2`, F3 `##CAUSE ##FREEFIX ##BUY1`, F4 `##CLAIM ##FOR ##AGAINST ##VERDICT`, F5 `##Q1 ##Q2`।
**ভিডিও এডিটের জন্য:** যে লাইনে নতুন product প্রথম আসে, সেখানে তার পুরো নাম বলুন, যাতে name card ঠিক শব্দে বসে।

## যাচাই

```bash
node tools-format-check.js script.txt     # গঠন, নিষিদ্ধ বাক্য, আগের script-এর সাথে মিল
node tools-gold-check.js script.txt       # GOLD থেকে নকল
node tools-pace.js script.txt
```

`tools-format-check.js` FAIL দিলে script দেওয়া যাবে না। শব্দ বদলে পাস করাবেন না; অংশটা নতুন করে ভাবুন।

## Delivery: ফরম্যাটের নাম

`.docx` / Google Doc-এর একদম প্রথম লাইনে, PRODUCT LINKS-এর আগে, লিখুন `FORMAT: F3` (যেটা হয়)। এটা voice-এ পড়া হবে না। ভিডিও আর intro প্রজেক্ট এই লাইন দেখে এডিটিংয়ের ধরন বাছে (`tools/pick_edit_format.py`)।

## Ledger — নতুন script-এর পর নিচে সারি যোগ করুন

| তারিখ | Script | Channel | Format | নতুন অবদান |
|---|---|---|---|---|
| ২০২৬-১২-২৭ | Tri Fuel Generators | — | F1 | (পুরনো নিয়ম) |
| ২০২৬-১২-২৮ | Drywall Banjo Taping Tools | — | F1 | (পুরনো নিয়ম) |
| ২০২৬-১২-২৮ | Cordless Work Lights | — | F1 | (পুরনো নিয়ম) |
| ২০২৬-১২-২৯ | does-accuracy-matter-in-a-wireless-meat-thermometer | — | F4 | নিজের হিসাব: ন্যূনতম গভীরতা বনাম মাংসের মাপ, ±1.8 ও ±0.5-এর ফারাক, খোলা বনাম বাধাসহ range |
