/* Bài tập Buổi 13 — theo tài liệu "Lesson 13 – The Environment" (có đáp án) */
YOSE.addHomework(13, [
  {
    type: "match",
    title: "Matching – Nối từ với định nghĩa",
    intro: "Match each word (1–10) with its English definition (A–J). / Nối từ (1–10) với định nghĩa tiếng Anh (A–J).",
    options: [
      { k: "A", t: "The act of cutting down or burning the trees in an area." },
      { k: "B", t: "Made dirty or harmful by a dangerous substance." },
      { k: "C", t: "The place where a particular type of animal or plant is normally found." },
      { k: "D", t: "A long period when there is little or no rain." },
      { k: "E", t: "No longer in existence." },
      { k: "F", t: "Made to be used only once and then thrown away." },
      { k: "G", t: "To be slowly broken down by natural processes." },
      { k: "H", t: "All the living things in an area and the way they affect each other." },
      { k: "I", t: "Replaced naturally, so it can be used without using it all up." },
      { k: "J", t: "The number and variety of plants and animals in a place." }
    ],
    items: [
      { q: "habitat", a: "C" },
      { q: "extinct", a: "E" },
      { q: "renewable", a: "I" },
      { q: "decompose", a: "G" },
      { q: "deforestation", a: "A" },
      { q: "biodiversity", a: "J" },
      { q: "contaminated", a: "B" },
      { q: "drought", a: "D" },
      { q: "ecosystem", a: "H" },
      { q: "single-use", a: "F" }
    ]
  },
  {
    type: "tf",
    label: "Cause / Effect / Solution",
    labels: ["C", "E", "S"],
    title: "Classification – Cause, Effect hay Solution?",
    intro: "Choose **C** (cause), **E** (effect) or **S** (solution) for each phrase. / Chọn C (nguyên nhân), E (hậu quả) hoặc S (giải pháp).",
    items: [
      { q: "burning fossil fuels", a: "C", explain: "Nguyên nhân của global warming." },
      { q: "melting ice caps", a: "E", explain: "Hậu quả của global warming." },
      { q: "use renewable energy", a: "S", explain: "Giải pháp cho global warming." },
      { q: "illegal hunting", a: "C", explain: "Nguyên nhân làm động vật nguy cấp." },
      { q: "loss of biodiversity", a: "E", explain: "Hậu quả của deforestation." },
      { q: "treat wastewater", a: "S", explain: "Giải pháp cho water pollution." },
      { q: "exhaust fumes", a: "C", explain: "Nguyên nhân của air pollution." },
      { q: "respiratory problems", a: "E", explain: "Hậu quả của air pollution." },
      { q: "use reusable bags", a: "S", explain: "Giải pháp cho plastic pollution." },
      { q: "some species become extinct", a: "E", explain: "Hậu quả của illegal hunting và habitat destruction." }
    ]
  },
  {
    type: "mcq",
    title: "Multiple choice – Chọn đáp án đúng",
    intro: "Choose the correct answer A, B, C or D. / Chọn đáp án đúng.",
    items: [
      { q: "Many cities have air pollution ___ heavy traffic.", options: ["because", "because of", "so", "although"], a: 1, explain: "because of + N (heavy traffic)." },
      { q: "Air pollution is mainly caused ___ traffic and industrial activities.", options: ["of", "by", "from", "with"], a: 1, explain: "be caused by." },
      { q: "Water pollution often results ___ dumping waste into rivers.", options: ["in", "from", "to", "of"], a: 1, explain: "result from + nguyên nhân." },
      { q: "Global warming can lead to ___ sea levels.", options: ["rise", "rising", "risen", "rises"], a: 1, explain: "lead to + N / V-ing." },
      { q: "Climate change has a negative impact ___ agriculture.", options: ["in", "at", "on", "for"], a: 2, explain: "have a negative impact on." },
      { q: "Air pollution not only affects people’s health, ___ damages the environment.", options: ["and also", "but also", "or also", "so also"], a: 1, explain: "not only … but also." },
      { q: "The more fossil fuels we burn, ___ greenhouse gases we release.", options: ["more", "the more", "most", "the most"], a: 1, explain: "The more …, the more …" },
      { q: "Instead of ___ plastic bags, people should bring their own shopping bags.", options: ["use", "to use", "using", "used"], a: 2, explain: "Instead of + V-ing." },
      { q: "The government should consider ___ in renewable energy.", options: ["invest", "to invest", "investing", "invested"], a: 2, explain: "consider + V-ing." },
      { q: "It is essential ___ individuals to develop eco-friendly habits.", options: ["for", "to", "of", "with"], a: 0, explain: "It is essential for sb to V." },
      { q: "Plastics take millions of years to ___.", options: ["decompose", "decomposition", "decomposing", "decomposed"], a: 0, explain: "take time to + V." },
      { q: "Plastic bags can be harmful ___ sea creatures.", options: ["for", "with", "to", "at"], a: 2, explain: "be harmful to." }
    ]
  },
  {
    type: "gap",
    title: "Gap fill – Điền từ vào chỗ trống",
    intro: "Complete the sentences with the words in the box. Each word is used once. / Điền từ trong khung, mỗi từ dùng một lần.",
    bank: ["carbon emissions", "habitats", "ice caps", "aquatic", "respiratory", "soil erosion", "microplastics", "fossil fuels", "endangered", "awareness"],
    items: [
      { q: "Breathing polluted air for a long time can cause ___ problems.", a: ["respiratory"], explain: "respiratory problems." },
      { q: "Contaminated water harms ___ animals such as fish and frogs.", a: ["aquatic"], explain: "aquatic animals." },
      { q: "Burning ___ such as coal and oil releases greenhouse gases.", a: ["fossil fuels"], explain: "coal and oil = fossil fuels." },
      { q: "Rising temperatures are causing the ___ to melt.", a: ["ice caps"], explain: "melting ice caps." },
      { q: "Deforestation destroys the natural ___ of many animals.", a: ["habitats"], explain: "natural habitats." },
      { q: "Tigers and pandas are ___ species, so we must protect them.", a: ["endangered"], explain: "endangered species." },
      { q: "Using public transport helps reduce ___.", a: ["carbon emissions"], explain: "reduce carbon emissions." },
      { q: "Under high temperatures, plastics break down into tiny ___.", a: ["microplastics"], explain: "Nhựa phân rã thành vi nhựa." },
      { q: "Planting trees reduces the risk of ___.", a: ["soil erosion"], explain: "reduce the risk of soil erosion." },
      { q: "Schools should raise public ___ of environmental problems.", a: ["awareness"], explain: "raise public awareness." }
    ]
  },
  {
    type: "gap",
    title: "Word forms – Dạng đúng của từ",
    intro: "Write the correct form of the word in brackets. / Viết dạng đúng của từ trong ngoặc.",
    items: [
      { q: "Climate change is a serious ___ problem.", hint: "ENVIRONMENT", a: ["environmental"], explain: "Tính từ đứng trước “problem”." },
      { q: "Factories should stop ___ rivers with chemicals.", hint: "POLLUTION", a: ["polluting"], explain: "stop + V-ing." },
      { q: "Many species are in danger of ___.", hint: "EXTINCT", a: ["extinction"], explain: "in danger of + danh từ." },
      { q: "We should use ___ energy such as solar power.", hint: "RENEW", a: ["renewable"], explain: "renewable energy." },
      { q: "Bring ___ bags instead of plastic ones.", hint: "USE", a: ["reusable"], explain: "Tính từ đứng trước “bags”." },
      { q: "Water pollution can have serious ___ for marine life.", hint: "CONSEQUENT", a: ["consequences"], explain: "have serious consequences for." },
      { q: "The ___ of rainforests is a major environmental issue.", hint: "DESTROY", a: ["destruction"], explain: "The + danh từ + of." },
      { q: "Some animals are ___ because of illegal hunting.", hint: "DANGER", a: ["endangered"], explain: "be + tính từ: có nguy cơ tuyệt chủng." },
      { q: "Many people are not ___ of the dangers of plastic.", hint: "AWARENESS", a: ["aware"], explain: "be aware of." },
      { q: "Plastic takes a long time to ___ naturally.", hint: "DECOMPOSITION", a: ["decompose"], explain: "take time to + V." }
    ]
  },
  {
    type: "error",
    title: "Error correction – Tìm và sửa lỗi sai",
    intro: "Each sentence has ONE mistake. Find and correct it. / Mỗi câu có MỘT lỗi sai — gõ phần đã sửa hoặc cả câu đúng.",
    items: [
      { q: "Many animals are losing their homes because of people cut down trees.", a: ["because", "because people", "because people cut down trees"], show: "because of → because", fixed: "Many animals are losing their homes because people cut down trees.", explain: "Theo sau là mệnh đề “people cut down trees”." },
      { q: "Air pollution is mainly caused from traffic.", a: ["by", "caused by", "by traffic", "caused by traffic"], show: "from → by", fixed: "Air pollution is mainly caused by traffic.", explain: "be caused by." },
      { q: "Global warming can lead to rise sea levels.", a: ["rising", "to rising", "rising sea levels", "lead to rising"], show: "rise → rising", fixed: "Global warming can lead to rising sea levels.", explain: "lead to + V-ing / N." },
      { q: "Plastic pollution has a negative impact in marine life.", a: ["on", "impact on", "on marine life"], show: "in → on", fixed: "Plastic pollution has a negative impact on marine life.", explain: "have a negative impact on." },
      { q: "Instead of drive private cars, people should use public transport.", a: ["driving", "instead of driving", "driving private cars"], show: "drive → driving", fixed: "Instead of driving private cars, people should use public transport.", explain: "Instead of + V-ing." },
      { q: "The government should consider to introduce stricter laws.", a: ["introducing", "consider introducing"], show: "to introduce → introducing", fixed: "The government should consider introducing stricter laws.", explain: "consider + V-ing." },
      { q: "The more trees people cut down, more habitats animals lose.", a: ["the more habitats", "the more", "the more habitats animals lose"], show: "more habitats → the more habitats", fixed: "The more trees people cut down, the more habitats animals lose.", explain: "The more …, the more …" },
      { q: "It is essential to individuals to save electricity.", a: ["for individuals", "for", "essential for individuals"], show: "to individuals → for individuals", fixed: "It is essential for individuals to save electricity.", explain: "It is essential for sb to V." }
    ]
  },
  {
    type: "rewrite",
    title: "Sentence transformation – Viết lại câu",
    intro: "Rewrite each sentence using the word or structure in brackets. / Viết lại câu dùng cấu trúc trong ngoặc. Máy chấm theo các đáp án gợi ý; nếu câu của bạn khác nhưng vẫn đúng, hãy so với đáp án.",
    items: [
      { q: "Air pollution is getting worse because there are too many cars on the road.", hint: "because of",
        a: ["Air pollution is getting worse because of the large number of cars on the road.", "Air pollution is getting worse because of too many cars on the road.", "Air pollution is getting worse because of the high number of cars on the road.", "Air pollution is getting worse because of so many cars on the road.", "Air pollution is getting worse because of the number of cars on the road.", "Air pollution is getting worse because of heavy traffic."],
        explain: "because of + cụm danh từ." },
      { q: "Factories release harmful gases. This causes air pollution.", hint: "One of the main causes of … is …",
        a: ["One of the main causes of air pollution is factories releasing harmful gases.", "One of the main causes of air pollution is harmful gases from factories.", "One of the main causes of air pollution is the release of harmful gases from factories.", "One of the main causes of air pollution is harmful gases released by factories."],
        explain: "One of the main causes of … is + N / V-ing." },
      { q: "People cut down trees. Many animals lose their homes.", hint: "As a result",
        a: ["People cut down trees. As a result, many animals lose their homes.", "As a result, many animals lose their homes.", "People cut down trees, as a result, many animals lose their homes.", "People cut down trees; as a result, many animals lose their homes."],
        explain: "As a result, + S + V." },
      { q: "Deforestation destroys natural habitats. It also threatens endangered species.", hint: "not only … but also",
        a: ["Deforestation not only destroys natural habitats, but also threatens endangered species.", "Deforestation not only destroys natural habitats but it also threatens endangered species."],
        explain: "not only … but also." },
      { q: "If we plant more trees, we can protect natural habitats.", hint: "By + V-ing",
        a: ["By planting more trees, we can protect natural habitats."],
        explain: "By + V-ing, we can + V." },
      { q: "People should not drive private cars. They should use public transport.", hint: "Instead of",
        a: ["Instead of driving private cars, people should use public transport.", "People should use public transport instead of driving private cars."],
        explain: "Instead of + V-ing, people should + V." }
    ]
  },
  {
    type: "order",
    title: "Ordering – Sắp xếp đoạn Cause – Effect – Solution",
    intro: "Put the sentences (A–F) about plastic pollution in a logical order: cause → effect → solution. / Bấm lần lượt các câu theo trình tự nguyên nhân → hậu quả → giải pháp.",
    items: [
      { k: "A", t: "As a result, a lot of plastic waste ends up in rivers and oceans." },
      { k: "B", t: "Plastic pollution is mainly caused by the excessive use of single-use products." },
      { k: "C", t: "Greater efforts should be made to reduce plastic consumption." },
      { k: "D", t: "Sea creatures can eat plastic, which harms their digestive system." },
      { k: "E", t: "One reason is that plastic bags and bottles are cheap and convenient." },
      { k: "F", t: "For example, people should use reusable bags and recycle more." }
    ],
    a: "BEADCF",
    explain: "Cause: B (is mainly caused by…) → E (One reason is that…) • Effect: A (As a result,…) → D (harms their digestive system) • Solution: C (Greater efforts should be made to…) → F (For example, people should…)."
  },
  {
    type: "writing",
    title: "Writing – Cause – Effect – Solution",
    intro: "Choose ONE environmental problem (air pollution, water pollution, plastic pollution, global warming or deforestation). Write 120–160 words about its causes, effects and solutions. Use at least 2 structures from each group (Cause, Effect, Solution).",
    words: [120, 160],
    target: 8,
    steps: [
      "Introduction: name the problem",
      "Causes: because of… / One of the main causes of… / This is mainly due to…",
      "Effects: can lead to… / has a negative impact on… / As a result,…",
      "Solutions: One effective way… / By + V-ing… / The government should consider + V-ing…"
    ],
    criteria: [
      "Đủ 3 phần Cause – Effect – Solution",
      "Mỗi phần dùng ≥ 2 cấu trúc",
      "Dùng ≥ 8 từ vựng của bài",
      "Dùng đúng because / because of, lead to + V-ing, Instead of / By + V-ing"
    ],
    sample: {
      en: "Air pollution is one of the most serious **environmental** problems in big cities like Ho Chi Minh City. **One of the main causes of** air pollution is the large number of motorbikes and cars, which release **exhaust fumes** every day. **Another contributing factor is** smoke from factories. **As a result,** the air quality is very poor. Air pollution **not only** causes **respiratory** problems, **but also has a negative impact on** people’s skin and eyes. In the long term, it **can lead to** climate change. To solve this problem, **people should** use public transport more often. **By switching** to electric vehicles, **we can** reduce **carbon emissions**. Moreover, **the government should consider introducing** stricter laws for factories and planting more trees in the city. **Greater efforts should be made to** protect the air we breathe.",
      vi: "Bài mẫu – Air pollution. Bản dịch có ở phần Bài nói mẫu."
    }
  }
]);
