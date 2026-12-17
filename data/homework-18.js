/* Bài tập Buổi 18 — theo tài liệu "Lesson 18 – Movies P2" (có đáp án) */
YOSE.addHomework(18, [
  {
    type: "match",
    title: "Matching – Nối từ với định nghĩa",
    intro: "Match each word (1–10) with its English definition (A–J). / Nối từ (1–10) với định nghĩa tiếng Anh (A–J).",
    options: [
      { k: "A", t: "Very kind and showing a lot of sympathy." },
      { k: "B", t: "Easy to understand or feel sympathy for, because you have had similar experiences." },
      { k: "C", t: "The natural features of an area, such as mountains, valleys and rivers, seen as beautiful." },
      { k: "D", t: "To become completely involved in something." },
      { k: "E", t: "Beautiful, but in a sad way, and often in a way that cannot be forgotten." },
      { k: "F", t: "Happening or done in a natural, often sudden way, without any planning." },
      { k: "G", t: "A bad person who harms other people or breaks the law; the main bad character in a story." },
      { k: "H", t: "A strong natural connection between two people, especially actors, that makes them work well together." },
      { k: "I", t: "(of a person) Behaving in a sensible way, like an adult who is well developed emotionally." },
      { k: "J", t: "To represent or describe someone or something in a film, painting, book, etc.; to act a particular character." }
    ],
    items: [
      { q: "immerse", a: "D" },
      { q: "villain", a: "G" },
      { q: "relatable", a: "B" },
      { q: "mature", a: "I" },
      { q: "spontaneous", a: "F" },
      { q: "portray", a: "J" },
      { q: "tender-hearted", a: "A" },
      { q: "haunting", a: "E" },
      { q: "chemistry", a: "H" },
      { q: "scenery", a: "C" }
    ]
  },
  {
    type: "tf",
    label: "Yếu tố",
    labels: ["C", "A", "V"],
    title: "Classification – Cụm từ thuộc yếu tố nào?",
    intro: "Choose **C** (Characters), **A** (Acting & Performance) or **V** (Visuals, Music & Atmosphere). / Phân loại các cụm từ.",
    items: [
      { q: "a well-developed character", a: "C", explain: "Characters." },
      { q: "have great chemistry", a: "A", explain: "Acting & Performance." },
      { q: "breathtaking scenery", a: "V", explain: "Visuals, Music & Atmosphere." },
      { q: "a relatable character", a: "C", explain: "Characters." },
      { q: "express different emotions effectively", a: "A", explain: "Acting & Performance." },
      { q: "set the mood", a: "V", explain: "Visuals, Music & Atmosphere." },
      { q: "a strong lead", a: "C", explain: "Characters." },
      { q: "portray a character", a: "A", explain: "Acting & Performance." },
      { q: "well-designed costumes", a: "V", explain: "Visuals, Music & Atmosphere." },
      { q: "adapt to a wide range of roles", a: "A", explain: "Acting & Performance." },
      { q: "a beautiful soundtrack", a: "V", explain: "Visuals, Music & Atmosphere." },
      { q: "learn from one’s mistakes", a: "C", explain: "Characters." }
    ]
  },
  {
    type: "mcq",
    title: "Multiple choice – Chọn đáp án đúng",
    intro: "Choose the correct answer A, B, C or D. / Chọn đáp án đúng.",
    items: [
      { q: "If a movie ___ a good message, I can immerse myself in it.", options: ["has", "will have", "having", "had had"], a: 0, explain: "If + hiện tại đơn (không dùng will)." },
      { q: "I can immerse ___ in a movie with a good story.", options: ["me", "myself", "mine", "I"], a: 1, explain: "immerse yourself in sth." },
      { q: "When there ___ famous actors in a movie, it can be marketed easily.", options: ["is", "are", "be", "has"], a: 1, explain: "There are + danh từ số nhiều." },
      { q: "A movie with famous actors can be ___ easily.", options: ["market", "marketing", "marketed", "markets"], a: 2, explain: "can be + V3 (bị động)." },
      { q: "I was ___ by the stunning visuals.", options: ["impress", "impressive", "impressed", "impressing"], a: 2, explain: "Cảm xúc của người: -ed." },
      { q: "The actress did an excellent job of ___ her character.", options: ["portray", "portrayed", "portraying", "to portray"], a: 2, explain: "do a job of + V-ing." },
      { q: "The character is easy to relate ___ because she faces school pressure.", options: ["with", "to", "for", "on"], a: 1, explain: "relate to sb." },
      { q: "The two main actors have great ___.", options: ["chemistry", "chemical", "chemist", "chemistries"], a: 0, explain: "have great chemistry (không đếm được)." },
      { q: "Phương Anh Đào plays the ___ of Mai.", options: ["part of role", "role", "act", "character role"], a: 1, explain: "play the role of." },
      { q: "The background music helps ___ the mood.", options: ["make", "do", "set", "put"], a: 2, explain: "set the mood." },
      { q: "The main character learns ___ his mistakes and becomes more mature.", options: ["about", "from", "with", "of"], a: 1, explain: "learn from one’s mistakes." },
      { q: "The music is beautiful but sad – it’s really ___.", options: ["haunted", "haunting", "haunt", "hauntingly"], a: 1, explain: "haunting = đẹp mà buồn, ám ảnh." }
    ]
  },
  {
    type: "gap",
    title: "Gap fill – Điền từ vào chỗ trống",
    intro: "Complete the sentences with the words in the box. Each word is used once. / Điền từ trong khung, mỗi từ dùng một lần.",
    bank: ["lead", "supporting", "villain", "range", "life", "connected", "atmosphere", "costumes", "special effects", "stands up"],
    items: [
      { q: "The film features a strong female ___ who never gives up.", a: ["lead"], explain: "a strong female lead." },
      { q: "The ___ characters make the story funnier.", a: ["supporting"], explain: "supporting characters." },
      { q: "The ___ in this film is cruel and dangerous.", a: ["villain"], explain: "the villain = nhân vật phản diện." },
      { q: "He can adapt to a wide ___ of roles.", a: ["range"], explain: "adapt to a wide range of roles." },
      { q: "Good actors can bring the character to ___.", a: ["life"], explain: "bring the character to life." },
      { q: "His performance makes the audience feel ___ to the character.", a: ["connected"], explain: "feel connected to." },
      { q: "The dark lighting creates a realistic ___.", a: ["atmosphere"], explain: "create a realistic atmosphere." },
      { q: "The film has well-designed ___ from the 1940s.", a: ["costumes"], explain: "well-designed costumes." },
      { q: "The film has impressive ___, especially the space scenes.", a: ["special effects"], explain: "impressive special effects." },
      { q: "She always ___ for others, even when she is in danger.", a: ["stands up"], explain: "stand up for others." }
    ]
  },
  {
    type: "gap",
    title: "Word forms – Dạng đúng của từ",
    intro: "Write the correct form of the word in brackets. / Viết dạng đúng của từ trong ngoặc.",
    items: [
      { q: "The main character becomes more ___ at the end of the film.", hint: "MATURITY", a: ["mature"], explain: "become + tính từ." },
      { q: "Teenagers love this character because she is very ___.", hint: "RELATE", a: ["relatable"], explain: "very + tính từ." },
      { q: "The film has ___ visuals.", hint: "STUN", a: ["stunning"], explain: "Tính từ đứng trước “visuals”." },
      { q: "I was ___ by the way he played the role.", hint: "IMPRESSIVE", a: ["impressed"], explain: "Cảm xúc của người: be impressed by." },
      { q: "The ___ of the character was excellent.", hint: "PORTRAY", a: ["portrayal"], explain: "The + danh từ + of." },
      { q: "Their conversations feel ___ and natural.", hint: "SPONTANEITY", a: ["spontaneous"], explain: "feel + tính từ." },
      { q: "The film shows the hero’s ___ in a dangerous situation.", hint: "BRAVE", a: ["bravery"], explain: "Sở hữu cách + danh từ." },
      { q: "The film is ___ appealing.", hint: "VISUAL", a: ["visually"], explain: "Trạng từ bổ nghĩa cho tính từ “appealing”." },
      { q: "Virtual reality gives an ___ experience.", hint: "IMMERSE", a: ["immersive"], explain: "Tính từ đứng trước “experience”." },
      { q: "The ___ scenery made me want to travel.", hint: "BREATH-TAKE", a: ["breathtaking", "breath-taking"], explain: "Tính từ ghép đứng trước “scenery”." }
    ]
  },
  {
    type: "error",
    title: "Error correction – Tìm và sửa lỗi sai",
    intro: "Each sentence has ONE mistake. Find and correct it. / Mỗi câu có MỘT lỗi sai — gõ phần đã sửa hoặc cả câu đúng.",
    items: [
      { q: "If a movie will have a good message, I can immerse myself in it.", a: ["has", "a movie has", "if a movie has"], show: "will have → has", fixed: "If a movie has a good message, I can immerse myself in it.", explain: "If + hiện tại đơn." },
      { q: "I can immerse in a movie with a good story.", a: ["immerse myself in", "myself", "immerse myself", "myself in"], show: "immerse in → immerse myself in", fixed: "I can immerse myself in a movie with a good story.", explain: "Cần đại từ phản thân." },
      { q: "A movie with famous actors can be easily marketing.", a: ["marketed", "easily marketed", "can be easily marketed", "can be marketed easily"], show: "marketing → marketed", fixed: "A movie with famous actors can be easily marketed.", explain: "can be + V3." },
      { q: "The movie has the famous actors, so many people watch it.", a: ["there are famous actors in the movie", "there are famous actors in the movie so many people watch it"], show: "The movie has the famous actors → There are famous actors in the movie", fixed: "There are famous actors in the movie, so many people watch it.", explain: "Dùng There are để nói “có”." },
      { q: "I was impressive by the beautiful costumes.", a: ["impressed", "was impressed", "impressed by"], show: "impressive → impressed", fixed: "I was impressed by the beautiful costumes.", explain: "Cảm xúc của người: -ed." },
      { q: "The actress did an excellent job of portray her character.", a: ["portraying", "of portraying", "portraying her character"], show: "portray → portraying", fixed: "The actress did an excellent job of portraying her character.", explain: "do a job of + V-ing." },
      { q: "Phương Anh Đào plays the role Mai.", a: ["the role of mai", "role of mai", "role of", "of"], show: "the role Mai → the role of Mai", fixed: "Phương Anh Đào plays the role of Mai.", explain: "play the role of + nhân vật." },
      { q: "The two actors have a great chemistry.", a: ["great chemistry", "have great chemistry"], show: "a great chemistry → great chemistry", fixed: "The two actors have great chemistry.", explain: "Danh từ không đếm được." },
      { q: "They find the comfort when working together.", a: ["feel comfortable", "feel comfortable working together", "they feel comfortable working together"], show: "find the comfort → feel comfortable", fixed: "They feel comfortable working together.", explain: "feel comfortable working together." },
      { q: "The music is haunted and beautiful.", a: ["haunting", "is haunting"], show: "haunted → haunting", fixed: "The music is haunting and beautiful.", explain: "haunted = bị ma ám." }
    ]
  },
  {
    type: "rewrite",
    title: "Sentence transformation – Viết lại câu",
    intro: "Rewrite the sentence using the structure in brackets. / Viết lại câu dùng cấu trúc trong ngoặc. Máy chấm theo các đáp án gợi ý; nếu câu của bạn khác nhưng vẫn đúng, hãy so với đáp án.",
    items: [
      { q: "The movie has a good message. I will enjoy it more.", hint: "If…",
        a: ["If the movie has a good message, I will enjoy it more.", "If a movie has a good message, I will enjoy it more.", "If the movie has a good message, I'll enjoy it more.", "If the movie has a good message, I can enjoy it more."],
        explain: "If + hiện tại đơn, S + will + V." },
      { q: "Many people relate to this character because she faces family problems.", hint: "The character is easy to relate to because…",
        a: ["The character is easy to relate to because she faces family problems.", "This character is easy to relate to because she faces family problems."],
        explain: "easy to relate to because…" },
      { q: "Leonardo played the role of Jack very well. It impressed me.", hint: "I was impressed by the way…",
        a: ["I was impressed by the way Leonardo played the role of Jack.", "I was impressed by the way Leonardo played the role of Jack very well.", "I was impressed by the way Leonardo played Jack."],
        explain: "I was impressed by the way + S + V." },
      { q: "The actor portrayed a lonely father very well.", hint: "The actor does a great job of…",
        a: ["The actor does a great job of portraying a lonely father.", "The actor did a great job of portraying a lonely father."],
        explain: "do a great job of + V-ing." },
      { q: "The film has beautiful costumes. I liked them a lot.", hint: "I was impressed by…",
        a: ["I was impressed by the beautiful costumes.", "I was impressed by the film's beautiful costumes.", "I was impressed by the beautiful costumes of the film.", "I was impressed by the beautiful costumes in the film."],
        explain: "I was impressed by + N." },
      { q: "The main character never gives up on her dreams.", hint: "The main character is someone who…",
        a: ["The main character is someone who never gives up on her dreams."],
        explain: "someone who + V(s)." }
    ]
  },
  {
    type: "order",
    title: "Ordering – Sắp xếp bài review phim",
    intro: "Put the sentences (A–F) in order: Introduce → Characters → Acting → Visuals & music → Message → Recommend. / Bấm lần lượt các câu theo đúng thứ tự.",
    items: [
      { k: "A", t: "Matthew McConaughey does a great job of portraying a loving father." },
      { k: "B", t: "I would highly recommend this movie to anyone who loves space." },
      { k: "C", t: "I watched Interstellar last year. It is a science fiction film by Christopher Nolan." },
      { k: "D", t: "The main character, Cooper, is a relatable character because he has to choose between his family and his mission." },
      { k: "E", t: "The film teaches us that love is stronger than time and distance." },
      { k: "F", t: "I was impressed by the stunning visuals, and the haunting soundtrack sets the mood perfectly." }
    ],
    a: "CDAFEB",
    explain: "Introduce: C (I watched… It is a science fiction film…) • Characters: D (… is a relatable character) • Acting: A (does a great job of portraying…) • Visuals & music: F (stunning visuals… haunting soundtrack) • Message: E (The film teaches us that…) • Recommend: B (I would highly recommend…)."
  },
  {
    type: "writing",
    title: "Speaking / Writing – Review a movie",
    intro: "Review a movie you have watched in 100–130 words. Cover the 4 elements (characters, acting, visuals & music, message) and use at least 6 collocations from this lesson. Use short B1 sentences. / Review một bộ phim bạn đã xem (100–130 từ), đủ 4 yếu tố, dùng ít nhất 6 collocation của bài, câu ngắn mức B1.",
    words: [100, 130],
    target: 6,
    steps: [
      "When & what: I watched… It is a… film.",
      "Characters: The main character is someone who…",
      "Acting: … does a great job of portraying… / have great chemistry",
      "Visuals & music: I was impressed by…",
      "Message & recommendation: The film teaches us… I would highly recommend it to…"
    ],
    criteria: [
      "Đủ 4 yếu tố (characters – acting – visuals & music – message)",
      "≥ 6 collocation của bài",
      "Có ít nhất 1 câu “I was impressed by…” và 1 câu điều kiện “If…”",
      "Câu ngắn, rõ ý"
    ],
    sample: {
      en: "I watched Interstellar last year. It is a science fiction film by Christopher Nolan. **The main character is someone who** loves his family very much. His name is Cooper. He is **a relatable character** because he has to choose between his children and his mission. Matthew McConaughey **does a great job of portraying** him. He **expresses different emotions effectively**, so I **felt connected to** the character. **I was impressed by** the **stunning visuals** of space. The **haunting soundtrack** also **sets the mood** very well. The film teaches us that love is stronger than time. **If** you like space, you **will** love this movie. I would highly recommend it.",
      vi: "Tôi xem Interstellar năm ngoái. Đây là phim khoa học viễn tưởng của Christopher Nolan. Nhân vật chính là người rất yêu gia đình, tên là Cooper. Anh là nhân vật gần gũi vì phải lựa chọn giữa con cái và nhiệm vụ. Matthew McConaughey khắc họa anh rất xuất sắc. Anh thể hiện nhiều cảm xúc rất tốt nên tôi thấy gắn bó với nhân vật. Tôi ấn tượng với hình ảnh không gian tuyệt đẹp. Nhạc phim đẹp đến ám ảnh cũng tạo không khí rất tốt. Bộ phim dạy chúng ta rằng tình yêu mạnh hơn thời gian. Nếu bạn thích vũ trụ, bạn sẽ yêu bộ phim này. Tôi rất khuyên bạn nên xem."
    }
  }
]);
