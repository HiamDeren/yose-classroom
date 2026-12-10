/* Bài tập Buổi 16 — theo tài liệu "Lesson 16 – Describing People P2" (có đáp án) */
YOSE.addHomework(16, [
  {
    type: "match",
    title: "Matching – Nối từ với định nghĩa",
    intro: "Match each word (1–10) with its English definition (A–J). / Nối từ (1–10) với định nghĩa tiếng Anh (A–J).",
    options: [
      { k: "A", t: "The fact of giving up something important or valuable to you in order to get something more important." },
      { k: "B", t: "An amount of money given to somebody by an organization to help pay for their education." },
      { k: "C", t: "Public praise and reward for somebody’s work or actions." },
      { k: "D", t: "The ability to make yourself do something, especially something difficult or unpleasant." },
      { k: "E", t: "(of a person) Not thinking that you are better than others; (of a background) low in social rank." },
      { k: "F", t: "A very important stage or event in the development of something." },
      { k: "G", t: "Something that is given to a person or an organization such as a charity, in order to help them." },
      { k: "H", t: "Something that a person leaves behind, which continues to influence people after they die or stop working." },
      { k: "I", t: "Willing to work hard and give your time and energy to something." },
      { k: "J", t: "Showing care and effort in your work or duties." }
    ],
    items: [
      { q: "recognition", a: "C" },
      { q: "milestone", a: "F" },
      { q: "legacy", a: "H" },
      { q: "sacrifice", a: "A" },
      { q: "diligent", a: "J" },
      { q: "humble", a: "E" },
      { q: "committed", a: "I" },
      { q: "scholarship", a: "B" },
      { q: "donation", a: "G" },
      { q: "self-discipline", a: "D" }
    ]
  },
  {
    type: "tf",
    label: "Phân loại",
    labels: ["A", "E", "C"],
    title: "Classification – Cụm từ thuộc nhóm nào?",
    intro: "Choose **A** (Achievements & Success), **E** (Effort & Challenges) or **C** (Contributions & Influence). / Phân loại các cụm từ.",
    items: [
      { q: "win an award", a: "A", explain: "Achievements & Success." },
      { q: "burn the midnight oil", a: "E", explain: "Effort & Challenges." },
      { q: "leave a lasting legacy", a: "C", explain: "Contributions & Influence." },
      { q: "receive a certificate", a: "A", explain: "Achievements & Success." },
      { q: "make ends meet", a: "E", explain: "Effort & Challenges." },
      { q: "make a substantial contribution to society", a: "C", explain: "Contributions & Influence." },
      { q: "face numerous challenges", a: "E", explain: "Effort & Challenges." },
      { q: "achieve a goal", a: "A", explain: "Achievements & Success." },
      { q: "set a good example", a: "C", explain: "Contributions & Influence." },
      { q: "make sacrifices for one’s future", a: "E", explain: "Effort & Challenges." },
      { q: "build a successful career", a: "A", explain: "Achievements & Success." },
      { q: "inspire future generations", a: "C", explain: "Contributions & Influence." }
    ]
  },
  {
    type: "mcq",
    title: "Multiple choice – Chọn đáp án đúng",
    intro: "Choose the correct answer A, B, C or D. / Chọn đáp án đúng.",
    items: [
      { q: "She studied hard and ___ her goal of passing the national exam.", options: ["achieved", "made", "did", "won"], a: 0, explain: "achieve a goal." },
      { q: "He ___ an award for his excellent research.", options: ["made", "won", "reached", "gained up"], a: 1, explain: "win an award." },
      { q: "As a student, he often burnt the midnight ___.", options: ["lamp", "oil", "light", "fire"], a: 1, explain: "burn the midnight oil = thức khuya." },
      { q: "His family was poor, so they could barely make ends ___.", options: ["meet", "meeting", "met", "meets"], a: 0, explain: "make ends meet (sau “make” dùng V nguyên mẫu)." },
      { q: "___ facing many challenges, she never gave up.", options: ["Although", "Despite", "Because", "However"], a: 1, explain: "Despite + V-ing." },
      { q: "___ graduating from university, he set up his own company.", options: ["After", "Since", "When he", "Before he was"], a: 0, explain: "After + V-ing, S + V." },
      { q: "Eventually, he managed ___ his dream.", options: ["achieve", "achieving", "to achieve", "achieved"], a: 2, explain: "manage to + V." },
      { q: "Since then, she ___ many young people.", options: ["inspires", "inspired", "has inspired", "is inspiring"], a: 2, explain: "Since then + hiện tại hoàn thành." },
      { q: "He has made a substantial contribution ___ society.", options: ["for", "with", "to", "on"], a: 2, explain: "make a contribution to sth." },
      { q: "She always remained committed ___ her goals.", options: ["with", "to", "for", "on"], a: 1, explain: "remain committed to sth." },
      { q: "The scientist left a lasting ___ for future generations.", options: ["legend", "legacy", "legal", "league"], a: 1, explain: "leave a lasting legacy." },
      { q: "He started ___ humble beginnings and became a leading figure in technology.", options: ["at", "from", "in", "of"], a: 1, explain: "start from humble beginnings." }
    ]
  },
  {
    type: "gap",
    title: "Gap fill – Điền từ vào chỗ trống",
    intro: "Complete the sentences with the words in the box. Each word is used once. / Điền từ trong khung, mỗi từ dùng một lần.",
    bank: ["recognition", "milestone", "sacrifices", "humble", "way up", "well-known", "difference", "certificate", "scholarship", "legacy"],
    items: [
      { q: "Small steps can make a big ___.", a: ["difference"], explain: "make a big difference." },
      { q: "She received a ___ after completing the English course.", a: ["certificate"], explain: "receive a certificate." },
      { q: "He got a full ___ to study at a university abroad.", a: ["scholarship"], explain: "get a scholarship to study…" },
      { q: "He started as a cleaner and slowly worked his ___ to become a manager.", a: ["way up"], explain: "work one’s way up." },
      { q: "Her parents made many ___ so that she could go to university.", a: ["sacrifices"], explain: "make sacrifices." },
      { q: "Even after becoming rich, he always stays ___.", a: ["humble"], explain: "stay humble." },
      { q: "Graduating from university was an important ___ in her life.", a: ["milestone"], explain: "an important milestone." },
      { q: "His inventions gained international ___.", a: ["recognition"], explain: "gain international recognition." },
      { q: "The singer became ___ after her first song went viral.", a: ["well-known"], explain: "become well-known." },
      { q: "Through his charity work, he left a lasting ___.", a: ["legacy"], explain: "leave a lasting legacy." }
    ]
  },
  {
    type: "gap",
    title: "Word forms – Dạng đúng của từ",
    intro: "Write the correct form of the word in brackets. / Viết dạng đúng của từ trong ngoặc.",
    items: [
      { q: "She is a very ___ student who always does her homework carefully.", hint: "DILIGENCE", a: ["diligent"], explain: "a very + tính từ + student." },
      { q: "He was ___ to have a better life for his family.", hint: "DETERMINATION", a: ["determined"], explain: "be determined to + V." },
      { q: "You need a lot of ___ to wake up at 5 a.m. every day.", hint: "SELF-DISCIPLINED", a: ["self-discipline"], explain: "a lot of + danh từ." },
      { q: "Her success is ___. She became a manager at 25.", hint: "REMARK", a: ["remarkable"], explain: "Sau “is” cần tính từ." },
      { q: "His work had a strong ___ on young people.", hint: "INFLUENTIAL", a: ["influence"], explain: "a strong influence on…" },
      { q: "She is an ___ to many young women.", hint: "INSPIRE", a: ["inspiration"], explain: "an + danh từ (bắt đầu bằng nguyên âm)." },
      { q: "He made a generous ___ to the hospital.", hint: "CONTRIBUTE", a: ["contribution"], explain: "a generous + danh từ." },
      { q: "The new phone gained worldwide ___.", hint: "RECOGNISE", a: ["recognition"], explain: "gain recognition (danh từ)." },
      { q: "She is ___ to helping poor children.", hint: "COMMIT", a: ["committed"], explain: "be committed to + V-ing." },
      { q: "He built a ___ career in technology.", hint: "SUCCEED", a: ["successful"], explain: "Tính từ đứng trước “career”." }
    ]
  },
  {
    type: "error",
    title: "Error correction – Tìm và sửa lỗi sai",
    intro: "Each sentence has ONE mistake. Find and correct it. / Mỗi câu có MỘT lỗi sai — gõ phần đã sửa hoặc cả câu đúng.",
    items: [
      { q: "When I studied in primary school, I won a prize in a Math competition.", a: ["was in", "i was in", "when i was in", "was in primary school", "when i was in primary school"], show: "studied in → was in", fixed: "When I was in primary school, I won a prize in a Math competition.", explain: "when I was in primary school." },
      { q: "I won a silver medal of a sports competition.", a: ["in", "medal in", "in a sports competition", "a silver medal in"], show: "of → in", fixed: "I won a silver medal in a sports competition.", explain: "win a medal in a competition." },
      { q: "He became an inspirator for younger generations.", a: ["inspiration", "an inspiration"], show: "inspirator → inspiration", fixed: "He became an inspiration for younger generations.", explain: "Không có từ “inspirator”." },
      { q: "Thanks to her, I can believe myself more than before.", a: ["believe in myself", "believe in", "in myself"], show: "believe myself → believe in myself", fixed: "Thanks to her, I can believe in myself more than before.", explain: "believe in sb = tin tưởng ai." },
      { q: "She inspires young people who love to become singers.", a: ["want to become", "want to", "who want to become", "dream of becoming"], show: "love to become → want to become", fixed: "She inspires young people who want to become singers.", explain: "Diễn đạt mong muốn, ước mơ." },
      { q: "He worked hard to earn more money to his family.", a: ["for", "for his family", "money for", "money for his family"], show: "to → for", fixed: "He worked hard to earn more money for his family.", explain: "earn money for sb." },
      { q: "He did everything with great efforts.", a: ["effort", "great effort", "with great effort"], show: "efforts → effort", fixed: "He did everything with great effort.", explain: "with great effort (không đếm được)." },
      { q: "He donated his money to the poors.", a: ["the poor", "poor", "to the poor"], show: "the poors → the poor", fixed: "He donated his money to the poor.", explain: "the + adj chỉ nhóm người, không thêm -s." },
      { q: "Despite he faced many challenges, he never gave up.", a: ["despite facing", "facing", "despite facing many challenges"], show: "Despite he faced → Despite facing", fixed: "Despite facing many challenges, he never gave up.", explain: "Despite + V-ing / N." },
      { q: "Since then, he inspired many young people.", a: ["has inspired", "he has inspired"], show: "inspired → has inspired", fixed: "Since then, he has inspired many young people.", explain: "Since then + hiện tại hoàn thành." }
    ]
  },
  {
    type: "rewrite",
    title: "Sentence transformation – Viết lại câu",
    intro: "Rewrite the sentence using the structure in brackets. / Viết lại câu dùng cấu trúc trong ngoặc. Máy chấm theo các đáp án gợi ý; nếu câu của bạn khác nhưng vẫn đúng, hãy so với đáp án.",
    items: [
      { q: "He faced many challenges, but he never gave up.", hint: "Despite…",
        a: ["Despite facing many challenges, he never gave up.", "Despite many challenges, he never gave up.", "He never gave up despite facing many challenges."],
        explain: "Despite + V-ing." },
      { q: "He graduated from university. Then he started his own business.", hint: "After…",
        a: ["After graduating from university, he started his own business.", "After graduating, he started his own business.", "After he graduated from university, he started his own business."],
        explain: "After + V-ing, S + V." },
      { q: "She moved abroad when she was 18.", hint: "At the age of…",
        a: ["At the age of 18, she moved abroad.", "At the age of eighteen, she moved abroad.", "She moved abroad at the age of 18."],
        explain: "At the age of + tuổi." },
      { q: "In the end, he achieved his dream.", hint: "Eventually, he managed…",
        a: ["Eventually, he managed to achieve his dream."],
        explain: "manage to + V." },
      { q: "He became famous in 2015. From that time until now, he has inspired young people.", hint: "Since then, …",
        a: ["Since then, he has inspired many young people.", "Since then, he has inspired young people.", "He became famous in 2015. Since then, he has inspired young people.", "He became famous in 2015. Since then, he has inspired many young people."],
        explain: "Since then + have/has + V3." },
      { q: "He was interested in football in his childhood.", hint: "When he was young, …",
        a: ["When he was young, he was interested in football.", "When he was young, he was really interested in football."],
        explain: "When + S + was young, S + V." }
    ]
  },
  {
    type: "order",
    title: "Ordering – Sắp xếp hành trình cuộc đời",
    intro: "Put the stages (A–F) of the life story in the correct order (Stage 1 → Stage 6). / Bấm lần lượt các giai đoạn theo đúng thứ tự.",
    items: [
      { k: "A", t: "Over time, she achieved many personal milestones and built a successful career as a doctor." },
      { k: "B", t: "Born into a poor family, she had to start from humble beginnings, helping her parents on the farm." },
      { k: "C", t: "Today, she sets a good example for young doctors and will leave a lasting legacy." },
      { k: "D", t: "She made many sacrifices for her future, giving up sleep and free time to study." },
      { k: "E", t: "Her research gained international recognition, and she became a leading figure in medicine." },
      { k: "F", t: "Moving to the city, she faced numerous challenges, like having no money." }
    ],
    a: "BFDAEC",
    explain: "Stage 1: B (Born into a poor family… humble beginnings) • Stage 2: F (Moving to the city… numerous challenges) • Stage 3: D (made many sacrifices for her future) • Stage 4: A (Over time… personal milestones… successful career) • Stage 5: E (international recognition… a leading figure) • Stage 6: C (sets a good example… lasting legacy)."
  },
  {
    type: "writing",
    title: "Speaking / Writing – Describe a person who has overcome difficulties to succeed",
    intro: "Write 150–180 words following LOOK → KNOW → DESCRIBE → JOURNEY → ADMIRE. Use at least 3 life-journey structures and 8 collocations from Lessons 15–16. / Viết 150–180 từ theo 5 bước, dùng ít nhất 3 cấu trúc hành trình và 8 collocation của Buổi 15–16.",
    words: [150, 180],
    target: 8,
    steps: [
      "LOOK: What does he/she look like?",
      "KNOW: How do you know him/her?",
      "DESCRIBE: What is he/she like? Give an example.",
      "JOURNEY: What difficulties has he/she faced? What has he/she achieved?",
      "ADMIRE: Why do you admire him/her? What can people learn from him/her?"
    ],
    criteria: [
      "Đủ 5 bước LOOK → ADMIRE",
      "≥ 3 cấu trúc hành trình (When… young, At the age of…, Despite facing…, After + V-ing, Eventually… managed to, Since then… has + V3)",
      "≥ 8 collocation của Buổi 15–16",
      "Dùng đúng thì quá khứ cho hành trình và hiện tại hoàn thành sau “Since then”"
    ],
    sample: {
      en: "I’d like to talk about my uncle, who owns a small furniture company in Ho Chi Minh City. He is in his fifties, with short grey hair and a **warm, genuine smile**. He usually **dresses casually** and **has a calm and relaxed manner**. He is my father’s older brother, so I have known him all my life. He is **the kind of person who** always **stays humble**. For example, he still has lunch with his workers every day, so I think he is very down-to-earth. He **started from humble beginnings**. **When he was young**, he **did manual work** on a farm, and **at the age of 20** he moved to the city with almost no money. **Despite facing numerous challenges**, he **never gave up** and often **burnt the midnight oil** to learn carpentry. **After working** for other people for ten years, he **eventually managed to set up his own company**. **Since then**, he **has created** jobs for more than fifty people. I admire him because he **sets a good example** for our family. One thing people can learn from him is that **self-discipline** and hard work can really **make a difference**.",
      vi: "Bài mẫu – người chú. Bản dịch có ở phần Bài nói mẫu."
    }
  }
]);
