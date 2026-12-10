/* Bài tập Buổi 15 — theo tài liệu "Lesson 15 – Describing People P1" (có đáp án) */
YOSE.addHomework(15, [
  {
    type: "match",
    title: "Matching – Nối từ với định nghĩa",
    intro: "Match each word (1–10) with its English definition (A–J). / Nối từ (1–10) với định nghĩa tiếng Anh (A–J).",
    options: [
      { k: "A", t: "A movement of your hands, head or face to show a particular meaning." },
      { k: "B", t: "Acting suddenly without thinking carefully." },
      { k: "C", t: "A small hollow place in the skin, especially in the face." },
      { k: "D", t: "To like someone and become friendly immediately." },
      { k: "E", t: "Showing or able to show your thoughts and feelings." },
      { k: "F", t: "The position in which you hold your body when standing or sitting." },
      { k: "G", t: "That can be trusted to do something well." },
      { k: "H", t: "A red or brown mark on the skin that has been there since birth." },
      { k: "I", t: "To look or behave like an older member of your family." },
      { k: "J", t: "Able to do many different things." }
    ],
    items: [
      { q: "dimple", a: "C" },
      { q: "birthmark", a: "H" },
      { q: "posture", a: "F" },
      { q: "gesture", a: "A" },
      { q: "take after", a: "I" },
      { q: "versatile", a: "J" },
      { q: "impulsive", a: "B" },
      { q: "reliable", a: "G" },
      { q: "expressive", a: "E" },
      { q: "hit it off", a: "D" }
    ]
  },
  {
    type: "tf",
    label: "Phân loại",
    labels: ["A", "F", "B", "R", "P"],
    title: "Classification – Collocation thuộc nhóm nào?",
    intro: "Choose **A** (appearance), **F** (fashion), **B** (body language), **R** (relationship) or **P** (personality). / Phân loại các cụm từ.",
    items: [
      { q: "have dimples", a: "A", explain: "Hair & face." },
      { q: "make eye contact", a: "B", explain: "Body language." },
      { q: "keep one’s promises", a: "P", explain: "Reliable & responsible." },
      { q: "have mutual friends", a: "R", explain: "Friends." },
      { q: "wear a signature accessory", a: "F", explain: "Fashion & personal style." },
      { q: "have a fringe", a: "A", explain: "Hair & face." },
      { q: "step out of one’s comfort zone", a: "P", explain: "Ambitious & independent." },
      { q: "have a confident posture", a: "B", explain: "Body language." },
      { q: "grow up together", a: "R", explain: "Family members." },
      { q: "dress casually", a: "F", explain: "Fashion & personal style." }
    ]
  },
  {
    type: "mcq",
    title: "Multiple choice – Chọn đáp án đúng",
    intro: "Choose the correct answer A, B, C or D. / Chọn đáp án đúng.",
    items: [
      { q: "She is very ___. She looks great in her new dress. (positive meaning)", options: ["skinny", "slim", "thin", "fat"], a: 1, explain: "slim mang nghĩa tích cực." },
      { q: "She has light skin. = She is ___.", options: ["light skin", "light-skinned", "light-skinning", "skin-light"], a: 1, explain: "Tính từ ghép: light-skinned." },
      { q: "She usually wears her hair ___ a ponytail.", options: ["on", "at", "in", "with"], a: 2, explain: "wear one’s hair in + kiểu tóc." },
      { q: "I ___ my father. We are both calm and patient.", options: ["take after", "take care", "take on", "take off"], a: 0, explain: "take after sb = giống bố mẹ." },
      { q: "I have a lot ___ common with my best friend.", options: ["on", "in", "at", "of"], a: 1, explain: "have sth in common." },
      { q: "We met at a party and hit it ___ immediately.", options: ["on", "up", "off", "out"], a: 2, explain: "hit it off." },
      { q: "The first thing I noticed about him ___ his warm smile.", options: ["were", "was", "is being", "are"], a: 1, explain: "Chủ ngữ “The first thing” số ít." },
      { q: "She is the kind of person ___ always helps her friends.", options: ["which", "who", "whose", "what"], a: 1, explain: "the kind of person who…" },
      { q: "He often helps his classmates, ___ shows that he is thoughtful.", options: ["that", "which", "who", "what"], a: 1, explain: "…, which shows that…" },
      { q: "It was very thoughtful ___ you to remember my birthday.", options: ["for", "to", "of", "with"], a: 2, explain: "It is thoughtful of sb to V." },
      { q: "She always tries new things and steps out of her comfort ___.", options: ["area", "zone", "place", "room"], a: 1, explain: "comfort zone." },
      { q: "Her videos have gained a lot of ___ online.", options: ["popular", "popularity", "popularly", "populate"], a: 1, explain: "gain popularity (danh từ)." }
    ]
  },
  {
    type: "gap",
    title: "Gap fill – Điền từ vào chỗ trống",
    intro: "Complete the sentences with the words in the box. Each word is used once. / Điền từ trong khung, mỗi từ dùng một lần.",
    bank: ["eye contact", "vibe", "promises", "work ethic", "sense of humour", "in touch", "mutual", "well-dressed", "facial features", "career"],
    items: [
      { q: "He has well-defined ___ and a strong jaw.", a: ["facial features"], explain: "well-defined facial features." },
      { q: "She is always ___ and pays attention to small details.", a: ["well-dressed"], explain: "be well-dressed." },
      { q: "When you talk to people, try to make ___.", a: ["eye contact"], explain: "make eye contact." },
      { q: "Overall, she gives off a friendly and positive ___.", a: ["vibe"], explain: "give off a positive vibe." },
      { q: "We met at school, and we still stay ___.", a: ["in touch"], explain: "stay in touch." },
      { q: "I met my best friend through a ___ friend.", a: ["mutual"], explain: "a mutual friend." },
      { q: "I have followed her ___ since her first song.", a: ["career"], explain: "follow someone’s career." },
      { q: "He always keeps his ___, so I think he is reliable.", a: ["promises"], explain: "keep one’s promises." },
      { q: "She has a strong ___ and often stays late to finish her tasks.", a: ["work ethic"], explain: "have a strong work ethic." },
      { q: "He has a good ___ and always makes people burst into laughter.", a: ["sense of humour", "sense of humor"], explain: "have a good sense of humour." }
    ]
  },
  {
    type: "gap",
    title: "Word forms – Dạng đúng của từ",
    intro: "Write the correct form of the word in brackets. / Viết dạng đúng của từ trong ngoặc.",
    items: [
      { q: "Winning the competition was a great ___.", hint: "ACHIEVE", a: ["achievement"], explain: "a great + danh từ." },
      { q: "She has very ___ eyes that show all her feelings.", hint: "EXPRESS", a: ["expressive"], explain: "Tính từ đứng trước “eyes”." },
      { q: "He has a very ___ voice that everyone remembers.", hint: "DISTINCT", a: ["distinctive"], explain: "Tính từ đứng trước “voice”." },
      { q: "My teacher is very ___. She motivates me to study harder.", hint: "INSPIRE", a: ["inspiring"], explain: "Tính chất của người gây cảm hứng: -ing." },
      { q: "He is a very ___ person. You can always trust him.", hint: "RELY", a: ["reliable"], explain: "a very + tính từ + person." },
      { q: "Try not to make ___ decisions when you are angry.", hint: "IMPULSE", a: ["impulsive"], explain: "Tính từ đứng trước “decisions”." },
      { q: "She always remembers my birthday. She is very ___.", hint: "THOUGHT", a: ["thoughtful"], explain: "Sau “very” cần tính từ." },
      { q: "The singer does a lot of ___ work for poor children.", hint: "CHARITABLE", a: ["charity"], explain: "charity work." },
      { q: "Her ___ has grown a lot since she joined TikTok.", hint: "POPULAR", a: ["popularity"], explain: "Sau “Her” cần danh từ." },
      { q: "He is a ___ actor who can play many different roles.", hint: "VERSATILITY", a: ["versatile"], explain: "Tính từ đứng trước “actor”." }
    ]
  },
  {
    type: "error",
    title: "Error correction – Tìm và sửa lỗi sai",
    intro: "Each sentence has ONE mistake. Find and correct it. / Mỗi câu có MỘT lỗi sai — gõ phần đã sửa hoặc cả câu đúng.",
    items: [
      { q: "She has light-skinned and long curly hair.", a: ["light skin", "has light skin", "is light-skinned", "she has light skin and long curly hair", "she is light-skinned and has long curly hair"], show: "has light-skinned → has light skin / is light-skinned", fixed: "She has light skin and long curly hair.", explain: "have + danh từ, be + tính từ." },
      { q: "I am taking after my mother in personality.", a: ["take after", "i take after", "i take after my mother", "i take after my mother in personality"], show: "am taking after → take after", fixed: "I take after my mother in personality.", explain: "take after không dùng tiếp diễn." },
      { q: "I have nothing in common to my brother.", a: ["with", "in common with", "with my brother", "i have nothing in common with my brother"], show: "to → with", fixed: "I have nothing in common with my brother.", explain: "have nothing in common with." },
      { q: "She usually wears her hair on a bun.", a: ["in", "in a bun", "hair in", "she usually wears her hair in a bun"], show: "on → in", fixed: "She usually wears her hair in a bun.", explain: "wear one’s hair in a bun." },
      { q: "He is the kind of person who always help others.", a: ["helps", "always helps", "who always helps", "helps others", "he is the kind of person who always helps others"], show: "help → helps", fixed: "He is the kind of person who always helps others.", explain: "“who” thay cho “the kind of person” số ít." },
      { q: "The first thing I noticed about her were her dimples.", a: ["was", "was her dimples", "the first thing i noticed about her was her dimples"], show: "were → was", fixed: "The first thing I noticed about her was her dimples.", explain: "Chủ ngữ “The first thing” số ít." },
      { q: "It was very thoughtful for you to send me the flowers.", a: ["of", "of you", "thoughtful of you", "it was very thoughtful of you to send me the flowers"], show: "for → of", fixed: "It was very thoughtful of you to send me the flowers.", explain: "It is thoughtful of sb to V." },
      { q: "He is very skinny and handsome. (lời khen)", a: ["slim", "very slim", "slim and handsome", "he is very slim and handsome"], show: "skinny → slim", fixed: "He is very slim and handsome.", explain: "Lời khen dùng “slim”." }
    ]
  },
  {
    type: "rewrite",
    title: "Sentence building – Viết câu về tính cách",
    intro: "Rewrite the sentence using the structure in brackets. / Viết lại câu dùng cấu trúc trong ngoặc. Máy chấm theo các đáp án gợi ý; nếu câu của bạn khác nhưng vẫn đúng, hãy so với đáp án.",
    items: [
      { q: "She always helps her classmates. She is thoughtful.", hint: "…, which shows that…",
        a: ["She often helps her classmates, which shows that she is thoughtful.", "She always helps her classmates, which shows that she is thoughtful."],
        explain: "…, which shows that + S + V." },
      { q: "He always keeps his promises. He is reliable.", hint: "For example, …, so I think…",
        a: ["For example, he always keeps his promises, so I think he is reliable.", "For example, he always keeps his promises, so I think that he is reliable."],
        explain: "For example, …, so I think…" },
      { q: "She always talks to new classmates. She is friendly.", hint: "… because …",
        a: ["She is friendly because she always talks to new classmates."],
        explain: "… because + S + V." },
      { q: "He always helps his friends.", hint: "He is the kind of person who…",
        a: ["He is the kind of person who always helps his friends."],
        explain: "the kind of person who + V." },
      { q: "I noticed her warm smile first.", hint: "The first thing I noticed about her was…",
        a: ["The first thing I noticed about her was her warm smile."],
        explain: "The first thing I noticed about sb was…" },
      { q: "My mother and I both have big eyes.", hint: "I have something in common with…",
        a: ["I have something in common with my mother. We both have big eyes.", "I have something in common with my mother: we both have big eyes.", "I have something in common with my mother, we both have big eyes.", "I have something in common with my mother because we both have big eyes.", "I have something in common with my mother - we both have big eyes.", "I have something in common with my mother – we both have big eyes."],
        explain: "have something in common with sb." }
    ]
  },
  {
    type: "order",
    title: "Ordering – Sắp xếp bài miêu tả",
    intro: "Put the sentences (A–F) in order: basic information → appearance → relationship → personality → why I admire her. / Bấm lần lượt các câu theo đúng thứ tự.",
    items: [
      { k: "A", t: "For example, she always keeps her promises, so I think she is reliable." },
      { k: "B", t: "I’d like to talk about my aunt, Lan, who is a 40-year-old nurse." },
      { k: "C", t: "I admire her because she has a strong work ethic and always goes out of her way to help her patients." },
      { k: "D", t: "The first thing I noticed about her was her warm, genuine smile and expressive eyes." },
      { k: "E", t: "She is my mother’s younger sister, and I spent most of my childhood with her." },
      { k: "F", t: "She is the kind of person who always pays attention to other people’s feelings." }
    ],
    a: "BDEFAC",
    explain: "Basic information: B (I’d like to talk about… who is a 40-year-old nurse) • Appearance: D (The first thing I noticed about her was…) • Relationship: E (She is my mother’s younger sister…) • Personality: F (She is the kind of person who…) → A (For example, …, so I think she is reliable) • Why: C (I admire her because…)."
  },
  {
    type: "writing",
    title: "Speaking / Writing – Describe a person you admire",
    intro: "Describe a person you admire in 130–170 words. Follow the 5 parts in the outline and use at least 8 collocations from this lesson (no basic words like nice, beautiful, handsome). / Tả một người bạn ngưỡng mộ (130–170 từ) theo 5 phần, dùng ít nhất 8 collocation của bài.",
    words: [130, 170],
    target: 8,
    steps: [
      "Basic information: name, age, job, career path",
      "Appearance: hair & face, build, fashion, body language",
      "Relationship: how do you know this person?",
      "Personality: 2 qualities + examples",
      "Why: achievement – why do you admire him/her?"
    ],
    criteria: [
      "Đủ 5 phần",
      "≥ 8 collocation của bài",
      "Có ít nhất 2 cấu trúc tính cách (the kind of person who…, which shows that…, For example… so I think…)",
      "Không dùng từ cơ bản nice / beautiful / handsome"
    ],
    sample: {
      en: "I’d like to talk about my older cousin, Minh, who is 32 years old and works as a software engineer at an international company. The first thing I noticed about him was his **confident posture** and **warm, genuine smile**. He is tall with an **athletic build** and **well-defined facial features**. He usually **dresses casually** and **prefers simple and comfortable outfits**, but his **signature accessory** is a black watch. He **is related to** me on my mother’s side, and we **grew up together** in the same neighbourhood. He is **the kind of person who** always **goes out of his way** to help others. For example, he always **keeps his promises**, so I think he is very **reliable**. He also **has a strong work ethic** and **stays focused on his goals**. I admire him because he **stepped out of his comfort zone**, moved abroad alone and built a successful career. Overall, he **gives off a positive vibe**, and he is a real inspiration to me.",
      vi: "Bài mẫu – anh họ Minh. Bản dịch có ở phần Bài nói mẫu."
    }
  }
]);
