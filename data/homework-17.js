/* Bài tập Buổi 17 — theo tài liệu "Lesson 17 – Movies P1" (có đáp án) */
YOSE.addHomework(17, [
  {
    type: "match",
    title: "Matching – Nối từ với định nghĩa",
    intro: "Match each word (1–10) with its English definition (A–J). / Nối từ (1–10) với định nghĩa tiếng Anh (A–J).",
    options: [
      { k: "A", t: "Pain or tiredness in the eyes caused by too much reading, looking at a screen, etc." },
      { k: "B", t: "The feeling of excitement or nervousness you have when you are waiting for something to happen and are uncertain what it will be." },
      { k: "C", t: "Using force to hurt or attack." },
      { k: "D", t: "(formal) Causing harm or damage." },
      { k: "E", t: "To behave in a similar way to someone or something else, or to copy the speech or behaviour of someone or something." },
      { k: "F", t: "In science fiction stories, a creature that is part human and part machine." },
      { k: "G", t: "To watch many episodes of a television series, one after another, in a short period of time." },
      { k: "H", t: "Too much; more than is necessary or reasonable." },
      { k: "I", t: "A bad person who harms other people or breaks the law; the main bad character in a film or story." },
      { k: "J", t: "(of a lifestyle or job) Involving a lot of sitting and not much physical activity." }
    ],
    items: [
      { q: "imitate", a: "E" },
      { q: "violent", a: "C" },
      { q: "villain", a: "I" },
      { q: "binge-watch", a: "G" },
      { q: "eyestrain", a: "A" },
      { q: "sedentary", a: "J" },
      { q: "detrimental", a: "D" },
      { q: "excessive", a: "H" },
      { q: "suspense", a: "B" },
      { q: "cyborg", a: "F" }
    ]
  },
  {
    type: "tf",
    label: "Thể loại phim",
    labels: ["C", "A", "H", "S", "N", "D"],
    title: "Classification – Collocation thuộc thể loại phim nào?",
    intro: "Choose **C** (Comedy), **A** (Action & Adventure), **H** (Horror & Thriller), **S** (Sci-fi & Fantasy), **N** (Animation) or **D** (Documentary). / Phân loại các cụm từ theo thể loại phim.",
    items: [
      { q: "perform breathtaking stunts", a: "A", explain: "Action & Adventure." },
      { q: "keep viewers in suspense", a: "H", explain: "Horror & Thriller." },
      { q: "tell a light-hearted story", a: "C", explain: "Comedy." },
      { q: "raise public awareness", a: "D", explain: "Documentary." },
      { q: "be set in the future", a: "S", explain: "Sci-fi & Fantasy." },
      { q: "bring fictional characters to life", a: "N", explain: "Animation." },
      { q: "create a scary atmosphere", a: "H", explain: "Horror & Thriller." },
      { q: "deliver hilarious performances", a: "C", explain: "Comedy." },
      { q: "provide factual information", a: "D", explain: "Documentary." },
      { q: "include magical creatures", a: "S", explain: "Sci-fi & Fantasy." },
      { q: "feature intense action sequences", a: "A", explain: "Action & Adventure." },
      { q: "use computer-generated images (CGI)", a: "N", explain: "Animation." }
    ]
  },
  {
    type: "mcq",
    title: "Multiple choice – Chọn đáp án đúng",
    intro: "Choose the correct answer A, B, C or D. / Chọn đáp án đúng.",
    items: [
      { q: "I agree ___ the idea that watching movies helps people reduce stress.", options: ["to", "on", "with", "about"], a: 2, explain: "agree with the idea that…" },
      { q: "Watching movies late at night can negatively ___ sleep quality.", options: ["effect", "affect", "effective", "affection"], a: 1, explain: "affect (v) – effect (n)." },
      { q: "Watching movies can distract students ___ studying.", options: ["of", "from", "with", "to"], a: 1, explain: "distract sb from V-ing." },
      { q: "Spending too much time watching movies can lead ___ a sedentary lifestyle.", options: ["to", "into", "for", "at"], a: 0, explain: "lead to + N." },
      { q: "Some movies have a negative ___ on young viewers.", options: ["influent", "influential", "influence", "influenced"], a: 2, explain: "have a negative influence on." },
      { q: "Children might ___ inappropriate behaviour from movie characters.", options: ["imitate", "imagine", "inspire", "invite"], a: 0, explain: "imitate = bắt chước." },
      { q: "The film keeps viewers ___ suspense until the end.", options: ["on", "at", "in", "under"], a: 2, explain: "keep sb in suspense." },
      { q: "Avatar is set ___ the future.", options: ["on", "in", "at", "to"], a: 1, explain: "be set in the future." },
      { q: "Toy Story appeals ___ a wide audience.", options: ["for", "with", "to", "at"], a: 2, explain: "appeal to sb." },
      { q: "My friends and I ___ the whole series in one weekend.", options: ["binge-watched", "binge-watching", "binge-watch", "were binge-watch"], a: 0, explain: "Quá khứ đơn: in one weekend (đã xảy ra)." },
      { q: "Action movies are unsuitable ___ young children.", options: ["to", "with", "for", "of"], a: 2, explain: "unsuitable for sb." },
      { q: "This comedy is so ___ that everyone burst into laughter.", options: ["hilarity", "hilarious", "hilariously", "hilarities"], a: 1, explain: "so + tính từ + that." }
    ]
  },
  {
    type: "gap",
    title: "Gap fill – Điền từ vào chỗ trống",
    intro: "Complete the sentences with the words in the box. Each word is used once. / Điền từ trong khung, mỗi từ dùng một lần.",
    bank: ["stress", "cultures", "life lessons", "relationships", "imagination", "waste", "sleep quality", "sedentary", "screen time", "suitable"],
    items: [
      { q: "After a long day at work, a comedy helps me reduce ___.", a: ["stress"], explain: "reduce stress." },
      { q: "Foreign films allow people to learn about different ___.", a: ["cultures"], explain: "learn about different cultures." },
      { q: "Some movies teach us valuable ___, such as never giving up.", a: ["life lessons"], explain: "teach valuable life lessons." },
      { q: "Watching movies together helps families strengthen their ___.", a: ["relationships"], explain: "strengthen relationships." },
      { q: "Fantasy films can develop children’s ___ and creativity.", a: ["imagination"], explain: "develop imagination and creativity." },
      { q: "Watching five movies a day is a ___ of time.", a: ["waste"], explain: "a waste of time." },
      { q: "Staying up late watching films can affect your ___.", a: ["sleep quality"], explain: "affect sleep quality." },
      { q: "Sitting on the sofa all day can lead to a ___ lifestyle.", a: ["sedentary"], explain: "a sedentary lifestyle." },
      { q: "Parents should manage their children’s ___.", a: ["screen time"], explain: "manage screen time." },
      { q: "We should choose ___ movies for our age.", a: ["suitable"], explain: "choose suitable movies." }
    ]
  },
  {
    type: "gap",
    title: "Word forms – Dạng đúng của từ",
    intro: "Write the correct form of the word in brackets. / Viết dạng đúng của từ trong ngoặc.",
    items: [
      { q: "Watching movies in English is very ___ for learners.", hint: "BENEFIT", a: ["beneficial"], explain: "very + tính từ." },
      { q: "Too much ___ in films can affect children.", hint: "VIOLENT", a: ["violence"], explain: "Too much + danh từ không đếm được." },
      { q: "___ screen time can cause eyestrain.", hint: "EXCESS", a: ["excessive"], explain: "Tính từ đứng trước “screen time”." },
      { q: "Children copy ___ behaviour from movie characters.", hint: "APPROPRIATE", a: ["inappropriate"], explain: "Nghĩa phủ định: hành vi không phù hợp." },
      { q: "Staying up late can be ___ to your health.", hint: "DETRIMENT", a: ["detrimental"], explain: "be detrimental to." },
      { q: "The ending was so ___ that I couldn’t breathe.", hint: "SUSPENSE", a: ["suspenseful"], explain: "so + tính từ + that." },
      { q: "The cast delivers ___ performances.", hint: "HILARITY", a: ["hilarious"], explain: "Tính từ đứng trước “performances”." },
      { q: "Some films help us ___ different lifestyles.", hint: "EXPLORATION", a: ["explore"], explain: "help sb + V." },
      { q: "Children are good at ___ adults.", hint: "IMITATION", a: ["imitating"], explain: "be good at + V-ing." },
      { q: "The story is very ___ to teenagers.", hint: "APPEAL", a: ["appealing"], explain: "be appealing to sb." }
    ]
  },
  {
    type: "error",
    title: "Error correction – Tìm và sửa lỗi sai",
    intro: "Each sentence has ONE mistake. Find and correct it. / Mỗi câu có MỘT lỗi sai — gõ phần đã sửa hoặc cả câu đúng.",
    items: [
      { q: "We agree the idea that comedy films are more enjoyable.", a: ["agree with the idea", "agree with", "with", "with the idea"], show: "agree the idea → agree with the idea", fixed: "We agree with the idea that comedy films are more enjoyable.", explain: "agree with the idea that…" },
      { q: "Action movies are unsuitable to young children.", a: ["unsuitable for", "for", "for young children"], show: "unsuitable to → unsuitable for", fixed: "Action movies are unsuitable for young children.", explain: "unsuitable for sb." },
      { q: "Children may imitate with violent actions in movies.", a: ["imitate", "imitate violent actions"], show: "imitate with → imitate", fixed: "Children may imitate violent actions in movies.", explain: "imitate + O, không có giới từ." },
      { q: "Comedy films are great because all ages can watch them.", a: ["people of all ages can watch", "people of all ages", "people of all ages can watch them"], show: "all ages can watch → people of all ages can watch", fixed: "Comedy films are great because people of all ages can watch them.", explain: "Chủ ngữ phải là người." },
      { q: "Watching movies can distract students to studying.", a: ["from", "from studying", "distract students from", "distract students from studying"], show: "to → from", fixed: "Watching movies can distract students from studying.", explain: "distract sb from V-ing." },
      { q: "Too much screen time can lead to have a sedentary lifestyle.", a: ["lead to", "lead to a sedentary lifestyle"], show: "lead to have → lead to", fixed: "Too much screen time can lead to a sedentary lifestyle.", explain: "lead to + N." },
      { q: "Some movies teach to us valuable life lessons.", a: ["teach us", "teach us valuable life lessons"], show: "teach to us → teach us", fixed: "Some movies teach us valuable life lessons.", explain: "teach sb sth." },
      { q: "Horror films keep viewers in suspense and keep them guess.", a: ["guessing", "keep them guessing"], show: "guess → guessing", fixed: "Horror films keep viewers in suspense and keep them guessing.", explain: "keep sb V-ing." },
      { q: "He spends too much time to watch movies every night.", a: ["watching", "watching movies", "time watching", "time watching movies"], show: "to watch → watching", fixed: "He spends too much time watching movies every night.", explain: "spend time V-ing." },
      { q: "My favourite film is The Lost of the Ring.", a: ["the lord of the rings", "lord of the rings"], show: "The Lost of the Ring → The Lord of the Rings", fixed: "My favourite film is The Lord of the Rings.", explain: "Tên phim đúng." }
    ]
  },
  {
    type: "order",
    title: "Ordering – Sắp xếp câu trả lời theo 4 bước",
    intro: "Put the sentences (A–D) in order: Identify → Opinion → Reason → Example. / Bấm lần lượt các câu theo 4 bước.",
    items: [
      { k: "A", t: "We think so because people sit for long periods and don’t get enough physical activity." },
      { k: "B", t: "This picture is about a man lying on a sofa and eating snacks in front of the TV." },
      { k: "C", t: "For example, my cousin watches films for five hours every evening, and now he feels low in energy." },
      { k: "D", t: "We agree with the idea that spending too much time watching movies can lead to a sedentary lifestyle." }
    ],
    a: "BDAC",
    explain: "Identify: B (This picture is about…) • Opinion: D (We agree with the idea that…) • Reason: A (We think so because…) • Example: C (For example, …)."
  },
  {
    type: "gap",
    title: "Sentence completion – Miêu tả thể loại phim",
    intro: "Complete each collocation. The first letter is given. / Hoàn thành collocation, đã cho chữ cái đầu.",
    items: [
      { q: "Mission: Impossible is ___ of adventure, and the hero performs breathtaking stunts.", hint: "f…", a: ["full"], explain: "be full of adventure." },
      { q: "A Quiet Place has unexpected twists that keep viewers ___.", hint: "g…", a: ["guessing"], explain: "keep viewers guessing." },
      { q: "Toy Story uses CGI to ___ fictional characters to life.", hint: "b…", a: ["bring"], explain: "bring fictional characters to life." },
      { q: "Our Planet sheds ___ on real-world issues.", hint: "l…", a: ["light"], explain: "shed light on." },
      { q: "Documentaries can ___ public awareness about the environment.", hint: "r…", a: ["raise"], explain: "raise public awareness." },
      { q: "Avatar pushes the ___ of imagination.", hint: "b…", a: ["boundaries"], explain: "push the boundaries of imagination." },
      { q: "Crazy Rich Asians tells a ___-hearted story.", hint: "l…", a: ["light"], explain: "a light-hearted story." },
      { q: "Animated films often ___ meaningful messages.", hint: "d…", a: ["deliver"], explain: "deliver meaningful messages." }
    ]
  },
  {
    type: "writing",
    title: "Speaking / Writing – Agree or disagree?",
    intro: "Choose ONE statement from 12–21 in the “21 nhận định” section. Write 100–130 words using the 4 steps (Identify → Opinion → Reason → Example) and at least 5 collocations from this lesson. / Chọn MỘT nhận định 12–21, viết 100–130 từ theo 4 bước, dùng ít nhất 5 collocation của bài.",
    words: [100, 130],
    target: 5,
    steps: [
      "Identify: This picture is about…",
      "Opinion: I agree / disagree with the idea that…",
      "Reason: I think so because… (2 reasons)",
      "Example: For example, …",
      "Conclusion (optional): So, I think…"
    ],
    criteria: [
      "Đủ 4 bước (Identify → Opinion → Reason → Example)",
      "≥ 5 collocation của bài",
      "Dùng đúng “agree with the idea that…”",
      "Có ví dụ cụ thể từ bản thân"
    ],
    sample: {
      en: "This picture is about a young man watching a film in English and taking notes. **I agree with the idea that** watching movies in English with subtitles is an effective way to learn. **I think so because** we can hear how native speakers really talk and read the words at the same time. This helps us **improve our English skills**, especially listening and vocabulary. Movies also help us **learn about different cultures** and lifestyles around the world. **For example**, I often watch a **light-hearted** comedy in English after work. It helps me **reduce stress**, and I write down useful phrases in my notebook. However, we should not **binge-watch** for hours, because **excessive** screen time can **cause eyestrain** and **affect sleep quality**. **So, I think** movies are **beneficial** if we **manage our screen time**.",
      vi: "Bài mẫu – Statement 18. Bản dịch có ở phần Bài nói mẫu."
    }
  }
]);
