/* Buổi 17 — Movies P1
   **chữ đậm** = từ/cụm được nhấn mạnh trên lớp */
YOSE.addLesson({
  id: 17,
  title: "Movies P1",
  titleVi: "Phim ảnh: nêu quan điểm, lợi ích – tác hại và thể loại phim",
  topic: "Phim ảnh",
  summary:
    "Cách nêu và bảo vệ quan điểm theo 4 bước (Identify → Opinion → Reason → Example), lợi ích và tác hại của việc xem phim, 21 nhận định để luyện nói và các collocation miêu tả 6 thể loại phim. Cuối trang có bài tập tự chấm.",

  groups: [
    { id: "proscons", name: "Lợi ích & tác hại của việc xem phim" },
    { id: "genres", name: "Thể loại phim" }
  ],

  vocab: [
    // ---- Lợi ích & tác hại ----
    { w: "imitate", ipa: "/ˈɪm.ɪ.teɪt/", pos: "verb", group: "proscons", vi: "bắt chước (= copy)",
      def: "To behave in a similar way to someone or something else, or to copy the speech or behaviour of someone or something.",
      forms: { adj: "imitative", n: "imitation", v: "imitate", adv: null },
      note: "imitate + O – không có giới từ (không nói “imitate with”).",
      ex: "Young children often **imitate** what they see in films.", exVi: "Trẻ nhỏ thường bắt chước những gì chúng thấy trong phim." },
    { w: "violent", ipa: "/ˈvaɪə.lənt/", pos: "adj", group: "proscons", vi: "bạo lực",
      def: "Using force to hurt or attack.",
      forms: { adj: "violent", n: "violence", v: "violate", adv: "violently" },
      ex: "Some movies can make children more **violent**.", exVi: "Một số bộ phim có thể khiến trẻ em trở nên bạo lực hơn." },
    { w: "villain", ipa: "/ˈvɪl.ən/", pos: "noun", group: "proscons", vi: "nhân vật phản diện, kẻ xấu (≠ hero)",
      def: "A bad person who harms other people or breaks the law; the main bad character in a film or story.",
      forms: { adj: "villainous", n: "villain", v: null, adv: null },
      ex: "The **villain** in this film is scarier than the monster.", exVi: "Nhân vật phản diện trong phim này còn đáng sợ hơn con quái vật." },
    { w: "binge-watch", ipa: "/ˈbɪndʒ.wɒtʃ/", pos: "verb", group: "proscons", vi: "xem liền một mạch nhiều tập phim",
      def: "To watch many episodes of a television series, one after another, in a short period of time.",
      forms: { adj: null, n: "binge-watching", v: "binge-watch", adv: null },
      ex: "We **binge-watched** the whole series over the weekend.", exVi: "Chúng tôi cày hết cả bộ phim trong cuối tuần." },
    { w: "eyestrain", ipa: "/ˈaɪ.streɪn/", pos: "noun", group: "proscons", vi: "chứng mỏi mắt",
      def: "Pain or tiredness in the eyes caused by too much reading, looking at a screen, etc.",
      forms: { adj: null, n: "eyestrain", v: "strain (your eyes)", adv: null },
      ex: "Looking at a screen for hours can **cause eyestrain**.", exVi: "Nhìn màn hình hàng giờ có thể gây mỏi mắt." },
    { w: "sedentary", ipa: "/ˈsed.ən.tər.i/", pos: "adj", group: "proscons", vi: "ít vận động",
      def: "(of a lifestyle or job) Involving a lot of sitting and not much physical activity.",
      forms: { adj: "sedentary", n: null, v: null, adv: null },
      ex: "Watching too many films can **lead to a sedentary lifestyle**.", exVi: "Xem quá nhiều phim có thể dẫn đến lối sống ít vận động." },
    { w: "inappropriate", ipa: "/ˌɪn.əˈprəʊ.pri.ət/", pos: "adj", group: "proscons", vi: "không phù hợp (≠ appropriate)",
      def: "Unsuitable for a particular situation or person.",
      forms: { adj: "inappropriate", n: "inappropriateness", v: null, adv: "inappropriately" },
      ex: "Children might copy **inappropriate** behaviour from movie characters.", exVi: "Trẻ em có thể bắt chước hành vi không phù hợp của nhân vật trong phim." },
    { w: "detrimental", ipa: "/ˌdet.rɪˈmen.təl/", pos: "adj", group: "proscons", vi: "có hại (trang trọng, = harmful)",
      def: "(formal) Causing harm or damage.",
      forms: { adj: "detrimental", n: "detriment", v: null, adv: "detrimentally" },
      ex: "Watching movies late at night can be **detrimental to** your health.", exVi: "Xem phim khuya có thể gây hại cho sức khỏe." },
    { w: "beneficial", ipa: "/ˌben.ɪˈfɪʃ.əl/", pos: "adj", group: "proscons", vi: "có lợi (≠ detrimental)",
      def: "Having a good or useful effect.",
      forms: { adj: "beneficial", n: "benefit", v: "benefit (from)", adv: "beneficially" },
      ex: "Watching movies in English is **beneficial** for learners.", exVi: "Xem phim tiếng Anh có lợi cho người học." },
    { w: "excessive", ipa: "/ekˈses.ɪv/", pos: "adj", group: "proscons", vi: "quá mức",
      def: "Too much; more than is necessary or reasonable.",
      forms: { adj: "excessive", n: "excess", v: "exceed", adv: "excessively" },
      ex: "**Excessive** screen time can affect your sleep.", exVi: "Thời gian dùng màn hình quá mức có thể ảnh hưởng đến giấc ngủ." },

    // ---- Thể loại phim ----
    { w: "hilarious", ipa: "/hɪˈleə.ri.əs/", pos: "adj", group: "genres", vi: "cực kỳ hài hước (= very funny)",
      def: "Extremely funny and causing a lot of laughter.",
      forms: { adj: "hilarious", n: "hilarity", v: null, adv: "hilariously" },
      ex: "The cast **delivers hilarious performances** that make everyone laugh.", exVi: "Dàn diễn viên có màn diễn cực kỳ hài hước khiến ai cũng bật cười." },
    { w: "light-hearted", ipa: "/ˌlaɪtˈhɑː.tɪd/", pos: "adj", group: "genres", vi: "nhẹ nhàng, vui vẻ (≠ serious)",
      def: "Happy and not serious.",
      forms: { adj: "light-hearted", n: "light-heartedness", v: null, adv: "light-heartedly" },
      ex: "It was a fairly **light-hearted** discussion.", exVi: "Đó là một cuộc thảo luận khá vui vẻ, nhẹ nhàng." },
    { w: "stunt", ipa: "/stʌnt/", pos: "noun", group: "genres", vi: "pha nguy hiểm, pha mạo hiểm (trong phim)",
      def: "An exciting action in a film that is dangerous or appears dangerous and usually needs to be done by someone skilled.",
      forms: { adj: null, n: "stunt · stuntman", v: null, adv: null },
      ex: "Tom Cruise **has performed his own stunts** for Mission: Impossible.", exVi: "Tom Cruise đã tự thực hiện các pha mạo hiểm trong Mission: Impossible." },
    { w: "suspense", ipa: "/səˈspens/", pos: "noun", group: "genres", vi: "sự hồi hộp",
      def: "The feeling of excitement or nervousness you have when you are waiting for something to happen and are uncertain what it will be.",
      forms: { adj: "suspenseful", n: "suspense", v: "suspend", adv: null },
      ex: "The film **keeps viewers in suspense** until the very end.", exVi: "Bộ phim khiến người xem hồi hộp đến tận phút cuối." },
    { w: "haunted", ipa: "/ˈhɔːn.tɪd/", pos: "adj", group: "genres", vi: "bị ma ám",
      def: "(of a place) Where ghosts often appear.",
      forms: { adj: "haunted", n: "haunt", v: "haunt", adv: null },
      ex: "Would you spend the night in a **haunted house**?", exVi: "Bạn có dám qua đêm trong một ngôi nhà ma ám không?" },
    { w: "cyborg", ipa: "/ˈsaɪ.bɔːɡ/", pos: "noun", group: "genres", vi: "người máy lai người",
      def: "In science fiction stories, a creature that is part human and part machine.",
      forms: { adj: null, n: "cyborg", v: null, adv: null },
      ex: "The main character is a **cyborg** who is part human and part machine.", exVi: "Nhân vật chính là một cyborg nửa người nửa máy." },
    { w: "appeal", ipa: "/əˈpiːl/", pos: "verb", group: "genres", vi: "(v) thu hút; (n) lời kêu gọi",
      def: "(verb) appeal to sb: to attract or interest somebody. (noun) a request to the public for money, information or help.",
      forms: { adj: "appealing", n: "appeal", v: "appeal (to)", adv: "appealingly" },
      ex: "Toy Story **appeals to a wide audience**.", exVi: "Toy Story thu hút nhiều đối tượng khán giả." },
    { w: "explore", ipa: "/ɪkˈsplɔː(r)/", pos: "verb", group: "genres", vi: "khám phá, tìm hiểu",
      def: "To search and discover about something; to think about or discuss something in detail.",
      forms: { adj: "exploratory", n: "exploration · explorer", v: "explore", adv: null },
      ex: "Movies help us **explore** different lifestyles around the world.", exVi: "Phim giúp chúng ta khám phá những lối sống khác nhau trên thế giới." }
  ],

  sections: [
    {
      id: "opinion", nav: "4 bước nêu quan điểm", type: "table",
      title: "Cách trình bày quan điểm (4 bước)",
      cols: ["Bước", "Mẫu câu", "Ví dụ"],
      rows: [
        ["**1. Identify the picture**", "This picture is about…", "This picture is about a man watching a comedy at home."],
        ["**2. Give your opinion**", "We agree / disagree with the idea that…", "We agree with the idea that watching movies helps people reduce stress."],
        ["**3. Explain your reason**", "We think so because…", "We think so because people can relax and forget about their problems for a while."],
        ["**4. Give an example**", "For example, …", "For example, after a long day at work, I often watch a light-hearted comedy to feel relaxed."]
      ],
      note: "**Lưu ý:** “agree / disagree **with the idea that** + S + V” – không nói “agree the idea”. Khi nói một mình, đổi “We” thành “I”."
    },
    {
      id: "proscons", nav: "Pros & cons", type: "phrasebank",
      title: "Pros and cons of watching movies",
      intro: "**Benefits = advantages = positive sides = pros** • **Drawbacks = disadvantages = negative sides = cons**",
      categories: [
        { title: "Pros", vi: "Lợi ích", subs: [ { phrases: [
          { en: "reduce stress", vi: "giảm căng thẳng", def: "To make yourself feel less worried and more relaxed." },
          { en: "improve one’s English skills", vi: "cải thiện kỹ năng tiếng Anh", def: "To make your English better, e.g. by learning new vocabulary and practising listening." },
          { en: "learn about different cultures", vi: "tìm hiểu các nền văn hóa khác nhau", def: "To discover the lifestyles and traditions of people around the world." },
          { en: "teach sb valuable life lessons", vi: "dạy ai những bài học cuộc sống quý giá", def: "To help someone understand important things about life, e.g. friendship or never giving up." },
          { en: "strengthen relationships with family and friends", vi: "thắt chặt quan hệ với gia đình, bạn bè", def: "To make your relationships closer by spending quality time together." },
          { en: "develop people’s imagination and creativity", vi: "phát triển trí tưởng tượng và sự sáng tạo", def: "To help people think of new ideas and imagine new worlds." },
          { en: "spend quality time together", vi: "dành thời gian chất lượng bên nhau", def: "To spend time together in a way that is meaningful and enjoyable." },
          { en: "get / stay updated with the latest news", vi: "cập nhật tin tức mới nhất", def: "To keep learning about what is happening now." } ] } ] },
        { title: "Cons", vi: "Tác hại", subs: [ { phrases: [
          { en: "waste time", vi: "lãng phí thời gian", def: "To use time on something that is not useful." },
          { en: "negatively affect sleep quality", vi: "ảnh hưởng xấu đến chất lượng giấc ngủ", def: "To make your sleep worse, e.g. by staying up late watching films." },
          { en: "distract students from studying", vi: "làm học sinh xao nhãng việc học", def: "To take students’ attention away from their homework and lessons." },
          { en: "lead to a sedentary lifestyle", vi: "dẫn đến lối sống ít vận động", def: "To cause a way of life with a lot of sitting and little physical activity." },
          { en: "have a negative influence on young viewers", vi: "ảnh hưởng tiêu cực đến khán giả nhỏ tuổi", def: "To have a bad effect on how children think or behave." },
          { en: "copy / imitate inappropriate behaviour", vi: "bắt chước hành vi không phù hợp", def: "To behave in the same bad way as characters in a film." },
          { en: "spend too much screen time", vi: "dành quá nhiều thời gian trước màn hình", def: "To look at TVs, phones or computers for too long." },
          { en: "cause eyestrain", vi: "gây mỏi mắt", def: "To make your eyes tired or painful." } ] } ] }
      ],
      note: "**Kết luận gợi ý:** Watching movies is enjoyable and **beneficial**, but we should **manage our screen time** and **choose suitable movies**."
    },
    {
      id: "classnotes", nav: "Thảo luận trên lớp", type: "table",
      title: "Ghi chú thảo luận trên lớp (đã sửa)",
      cols: ["Statement", "Ý tưởng của lớp", "Câu hoàn chỉnh gợi ý"],
      rows: [
        ["**7. Watching too many movies is a waste of time.**\n→ AGREE", "sedentary lifestyle; eat a lot of fast food; low in energy and lazy\nbad for mental health\nnot have enough time to study or work\nspend too much screen time → affect relationships", "People who watch too many movies often sit for hours and eat fast food, so they feel low in energy and lazy."],
        ["**12. Comedy films are more enjoyable than horror films.**\n→ AGREE", "comedy: people laugh and have fun, feel relaxed\nhorror: people feel scared; jump scares\npeople of all ages can watch comedies", "Comedies are more enjoyable because they are hilarious and people of all ages can watch them, while horror films with jump scares can make people scared."],
        ["**11. Some movies have a negative influence on young viewers.**\n→ AGREE", "children may imitate actions in action movies\nit can be dangerous\nthey may admire the villain\nit can make them more violent", "Action movies are unsuitable for children because they may imitate dangerous actions and become more violent."],
        ["**Thêm:** pros", "get / stay updated with the latest news\nfeel relaxed (-ed đọc /t/: /rɪˈlækst/)", "Watching the news helps me stay updated with what is happening in the world."]
      ]
    },
    {
      id: "statements", nav: "21 nhận định", type: "table",
      title: "Opinion statements – Agree or disagree?",
      intro: "21 nhận định dùng để luyện 4 bước ở trên. Mỗi nhận định có sẵn một ý gợi ý cho cả hai phía.",
      cols: ["Statement", "Ý gợi ý"],
      rows: [
        ["1. Watching movies helps people reduce stress.", "relax and forget about problems for a while"],
        ["2. Watching movies is a good way to improve English skills.", "learn new vocabulary, practise listening"],
        ["3. Watching movies allows people to learn about different cultures.", "explore lifestyles and traditions around the world"],
        ["4. Watching movies can teach people valuable life lessons.", "friendship, family, never giving up"],
        ["5. Watching movies helps people strengthen relationships with family and friends.", "spend quality time together, share feelings"],
        ["6. Watching movies can develop people’s imagination and creativity.", "sci-fi & fantasy transport viewers to imaginary worlds"],
        ["7. Watching too many movies is a waste of time.", "less time to study or work; sedentary lifestyle"],
        ["8. Watching movies late at night can negatively affect sleep quality.", "stay up late, feel tired the next day"],
        ["9. Watching movies can distract students from studying.", "less time for homework and reviewing lessons"],
        ["10. Spending too much time watching movies can lead to a sedentary lifestyle.", "sit for long periods, not enough physical activity"],
        ["11. Some movies have a negative influence on young viewers.", "imitate violent or inappropriate behaviour"],
        ["12. Comedy films are more enjoyable than horror films.", "Agree: hilarious, all ages\nDisagree: horror films keep viewers in suspense"],
        ["13. Watching movies at home is better than going to the cinema.", "Agree: comfortable, cheaper\nDisagree: big screen, great sound"],
        ["14. Watching movies with friends is more enjoyable than watching them alone.", "Agree: share feelings\nDisagree: focus better alone"],
        ["15. A good storyline is more important than famous actors.", "Agree: story keeps viewers interested\nDisagree: famous actors attract audiences"],
        ["16. Movies based on true stories are more interesting than fictional films.", "Agree: learn real lessons\nDisagree: fiction pushes the boundaries of imagination"],
        ["17. People should watch movies in their free time.", "Agree: relax after work\nDisagree: do exercise instead"],
        ["18. Watching movies in English with subtitles is an effective way to learn.", "Agree: hear real English and read at the same time"],
        ["19. Children should spend less time watching movies.", "Agree: play outside, read books"],
        ["20. People should choose movies based on their age.", "Agree: age ratings (All ages, PG-13, 18+) protect children"],
        ["21. Watching one movie every day is a good habit.", "Disagree: excessive screen time, eyestrain"]
      ]
    },
    {
      id: "genres", nav: "Thể loại phim", type: "phrasebank",
      title: "Film genres & their characteristics",
      intro: "Mỗi thể loại có các collocation miêu tả đặc điểm. Câu ví dụ trên lớp cho từng thể loại nằm ở mục ngay bên dưới.",
      categories: [
        { title: "Comedy", vi: "Phim hài", subs: [ { phrases: [
          { en: "make people laugh", vi: "làm mọi người cười", def: "To cause people to laugh." },
          { en: "have funny situations", vi: "có những tình huống hài hước", def: "To include events that are amusing." },
          { en: "tell a light-hearted story", vi: "kể một câu chuyện nhẹ nhàng, vui vẻ", def: "To tell a happy story that is not serious." },
          { en: "involve romantic relationships", vi: "xoay quanh các mối quan hệ lãng mạn", def: "To include love stories between characters." },
          { en: "deliver hilarious performances", vi: "có màn diễn xuất cực kỳ hài hước", def: "To act in a way that is extremely funny." } ] } ],
          note: "Từ thêm: **stand-up comedian** (diễn viên hài độc thoại) • When you feel stuck, a comedy can **bring laughter**." },
        { title: "Action & Adventure", vi: "Phim hành động & phiêu lưu", subs: [ { phrases: [
          { en: "feature exciting action scenes", vi: "có những cảnh hành động hấp dẫn", def: "To include thrilling scenes with fights, chases, etc." },
          { en: "involve dangerous situations", vi: "có những tình huống nguy hiểm", def: "To include events where characters could get hurt." },
          { en: "be full of adventure", vi: "đầy phiêu lưu", def: "To have many exciting and unusual experiences." },
          { en: "perform breathtaking stunts", vi: "thực hiện những pha mạo hiểm ngoạn mục", def: "To do very exciting and dangerous actions." },
          { en: "feature intense action sequences", vi: "có những chuỗi cảnh hành động dồn dập", def: "To include strong, fast and exciting series of action scenes." } ] } ],
          note: "**intense** = rất mạnh, dồn dập. Ví dụ khác trên lớp: The Lord of the Rings (ghi chú viết “The lost of the ring”)." },
        { title: "Horror & Thriller", vi: "Phim kinh dị & giật gân", subs: [ { phrases: [
          { en: "create a scary atmosphere", vi: "tạo bầu không khí đáng sợ", def: "To make the feeling in a film frightening." },
          { en: "have unexpected twists", vi: "có những cú twist bất ngờ", def: "To include sudden changes in the story that nobody expects." },
          { en: "keep viewers guessing", vi: "khiến người xem phải đoán mãi", def: "To make the audience unsure about what will happen next." },
          { en: "create a sense of fear and tension", vi: "tạo cảm giác sợ hãi và căng thẳng", def: "To make viewers feel afraid and nervous." },
          { en: "keep viewers in suspense", vi: "giữ người xem trong trạng thái hồi hộp", def: "To make the audience excited and nervous while waiting to see what happens." } ] } ],
          note: "Từ thêm: **crow** (con quạ) • **haunted house** (nhà ma ám) • **ghost** (con ma) • **jump scare** (cảnh hù dọa bất ngờ)." },
        { title: "Science Fiction & Fantasy", vi: "Phim khoa học viễn tưởng & giả tưởng", subs: [ { phrases: [
          { en: "be set in the future", vi: "lấy bối cảnh tương lai", def: "To have a story that happens in the future." },
          { en: "involve advanced technology", vi: "có công nghệ tiên tiến", def: "To include very modern machines and inventions." },
          { en: "feature imaginary worlds", vi: "có những thế giới tưởng tượng", def: "To show worlds that do not exist in real life." },
          { en: "include magical creatures", vi: "có các sinh vật huyền bí", def: "To show animals or beings with magic powers." },
          { en: "explore futuristic concepts", vi: "khám phá những ý tưởng về tương lai", def: "To look at ideas about how life could be in the future." },
          { en: "push the boundaries of imagination", vi: "mở rộng giới hạn của trí tưởng tượng", def: "To go further than what people usually imagine." },
          { en: "transport viewers to an imaginary world", vi: "đưa người xem đến một thế giới tưởng tượng", def: "To make the audience feel as if they are in another world." } ] } ],
          note: "Từ thêm: **mysterious** (bí ẩn) • **magic** (phép thuật) • **cyborg** (người máy lai người) • **humanoid robots** (robot hình người)." },
        { title: "Animation", vi: "Phim hoạt hình", subs: [ { phrases: [
          { en: "feature animated characters", vi: "có các nhân vật hoạt hình", def: "To include characters that are drawn or made by computer." },
          { en: "use computer-generated images (CGI)", vi: "sử dụng kỹ xảo đồ họa máy tính", def: "To use images created by computers." },
          { en: "deliver meaningful messages", vi: "truyền tải thông điệp ý nghĩa", def: "To give the audience important ideas about life." },
          { en: "bring fictional characters to life", vi: "thổi hồn vào nhân vật hư cấu", def: "To make imaginary characters seem real." },
          { en: "appeal to a wide audience", vi: "thu hút nhiều đối tượng khán giả", def: "To attract or interest many different kinds of people." } ] } ],
          note: "**Lưu ý:** trong “**appeal to** a wide audience”, appeal là **động từ** = thu hút; còn nghĩa danh từ trong handout là “lời kêu gọi” (an appeal to raise money)." },
        { title: "Documentary", vi: "Phim tài liệu", subs: [ { phrases: [
          { en: "be based on real events", vi: "dựa trên sự kiện có thật", def: "To tell a story about things that really happened." },
          { en: "provide factual information", vi: "cung cấp thông tin thực tế", def: "To give true facts." },
          { en: "explore real-life issues", vi: "khám phá các vấn đề đời thực", def: "To look at problems that exist in real life." },
          { en: "shed light on real-world issues", vi: "làm sáng tỏ các vấn đề thực tế", def: "To help people understand real problems better." },
          { en: "raise public awareness", vi: "nâng cao nhận thức cộng đồng", def: "To help more people know about an important problem." } ] } ] }
      ]
    },
    {
      id: "genre-examples", nav: "Ví dụ 6 bộ phim", type: "story",
      title: "Ví dụ trên lớp: miêu tả 6 bộ phim",
      intro: "Theo thứ tự: Comedy → Action & Adventure → Horror & Thriller → Sci-fi & Fantasy → Animation → Documentary.",
      lines: [
        { en: "Crazy Rich Asians **tells a light-hearted story that involves** romantic relationships and **has funny situations**, where the cast **delivers hilarious performances** that **make people laugh**.",
          vi: "Crazy Rich Asians kể một câu chuyện nhẹ nhàng xoay quanh chuyện tình cảm, có nhiều tình huống hài hước, và dàn diễn viên diễn cực kỳ duyên khiến khán giả bật cười." },
        { en: "Mission: Impossible **is full of adventure** and **involves dangerous situations**, **featuring** exciting action scenes and **intense action sequences** where the hero **performs breathtaking stunts**.",
          vi: "Mission: Impossible đầy phiêu lưu, có nhiều tình huống nguy hiểm, với các cảnh hành động hấp dẫn và dồn dập, nơi nhân vật chính thực hiện những pha mạo hiểm ngoạn mục." },
        { en: "A Quiet Place **creates a scary atmosphere** and **a sense of fear and tension**, while **having unexpected twists** that **keep viewers guessing** and **keep viewers in suspense**.",
          vi: "A Quiet Place tạo bầu không khí đáng sợ, cảm giác sợ hãi và căng thẳng, cùng những cú twist bất ngờ khiến người xem phải đoán mãi và luôn hồi hộp." },
        { en: "Avatar **is set in the future**, **involves advanced technology**, and **explores futuristic concepts**, while **featuring imaginary worlds** with **magical creatures** that **push the boundaries of imagination** and **transport viewers to an imaginary world**.",
          vi: "Avatar lấy bối cảnh tương lai, có công nghệ tiên tiến và khám phá những ý tưởng tương lai, với thế giới tưởng tượng và sinh vật huyền bí mở rộng giới hạn trí tưởng tượng, đưa người xem đến một thế giới khác." },
        { en: "Toy Story **features animated characters** and **uses computer-generated images (CGI)** to **bring fictional characters to life**, **delivering meaningful messages** that **appeal to a wide audience**.",
          vi: "Toy Story có các nhân vật hoạt hình và dùng kỹ xảo máy tính để thổi hồn vào nhân vật hư cấu, truyền tải thông điệp ý nghĩa thu hút nhiều đối tượng khán giả." },
        { en: "Our Planet **is based on real events** and **provides factual information** to **explore real-life issues** and **shed light on** real-world problems.",
          vi: "Our Planet dựa trên sự kiện có thật, cung cấp thông tin thực tế để khám phá các vấn đề đời thực và làm sáng tỏ những vấn đề của thế giới." }
      ]
    }
  ],

  structuresIntro: "Mẫu câu 4 bước nêu quan điểm và các cấu trúc hay dùng khi nói về phim.",
  structures: [
    // ---- 4 bước ----
    { group: "Nêu quan điểm theo 4 bước", en: "This picture is about…", usage: "Bước 1 – Giới thiệu bức tranh: Bức tranh nói về…",
      ex: "This picture is about a man watching a comedy at home.", exs: ["This picture is about a young man watching a film in English and taking notes."] },
    { group: "Nêu quan điểm theo 4 bước", en: "I / We agree / disagree with the idea that + S + V", usage: "Bước 2 – Nêu quan điểm: Tôi / chúng tôi đồng ý / không đồng ý rằng…",
      ex: "We agree with the idea that watching movies helps people reduce stress.", exs: ["I agree with the idea that watching movies in English with subtitles is an effective way to learn."] },
    { group: "Nêu quan điểm theo 4 bước", en: "I / We think so because + S + V", usage: "Bước 3 – Giải thích lý do: Tôi / chúng tôi nghĩ vậy vì…",
      ex: "We think so because people can relax and forget about their problems for a while.", exs: ["We think so because people sit for long periods and don’t get enough physical activity."] },
    { group: "Nêu quan điểm theo 4 bước", en: "For example, + S + V", usage: "Bước 4 – Đưa ví dụ: Ví dụ,…",
      ex: "For example, after a long day at work, I often watch a light-hearted comedy to feel relaxed." },
    { group: "Nêu quan điểm theo 4 bước", en: "So, I think…", usage: "Kết luận (không bắt buộc): Vì vậy, tôi nghĩ…",
      ex: "So, I think movies are beneficial if we manage our screen time." },

    // ---- Cấu trúc hay dùng ----
    { group: "Cấu trúc hay dùng khi nói về phim", en: "distract sb from + V-ing / N", usage: "làm ai xao nhãng khỏi…",
      ex: "Watching movies can distract students from studying." },
    { group: "Cấu trúc hay dùng khi nói về phim", en: "spend (too much) time + V-ing", usage: "dành (quá nhiều) thời gian làm gì",
      ex: "He spends too much time watching movies every night.", exs: ["Some people spend hours watching films."] },
    { group: "Cấu trúc hay dùng khi nói về phim", en: "keep + viewers + V-ing / in suspense", usage: "khiến người xem cứ… / luôn hồi hộp",
      ex: "A Quiet Place has unexpected twists that keep viewers guessing.", exs: ["The film keeps viewers in suspense until the very end."] },
    { group: "Cấu trúc hay dùng khi nói về phim", en: "be set in + time / place", usage: "lấy bối cảnh ở…",
      ex: "The story is set in the future." },
    { group: "Cấu trúc hay dùng khi nói về phim", en: "be unsuitable for + sb", usage: "không phù hợp với ai",
      ex: "Action movies are unsuitable for young children." },
    { group: "Cấu trúc hay dùng khi nói về phim", en: "appeal to + sb", usage: "thu hút ai",
      ex: "Toy Story appeals to a wide audience." }
  ],

  grammar: [
    {
      title: "Giới từ và dạng động từ hay sai khi nói về phim",
      subtitle: "agree with · distract from · lead to + N · spend time V-ing · keep sb V-ing",
      uses: [
        "agree / disagree with the idea that + S + V; agree with sb.",
        "distract sb from + V-ing / N; be unsuitable for sb; appeal to sb.",
        "lead to + N (không dùng “lead to + V”); teach sb sth (không cần “to”); imitate + O (không có giới từ).",
        "spend time + V-ing; keep sb + V-ing (keep viewers guessing)."
      ],
      examples: [
        { en: "We agree with the idea that comedy films are more enjoyable.", vi: "Chúng tôi đồng ý rằng phim hài thú vị hơn." },
        { en: "Watching movies can distract students from studying.", vi: "Xem phim có thể làm học sinh xao nhãng việc học." },
        { en: "Too much screen time can lead to a sedentary lifestyle.", vi: "Quá nhiều thời gian trước màn hình có thể dẫn đến lối sống ít vận động." },
        { en: "He spends too much time watching movies every night.", vi: "Anh ấy dành quá nhiều thời gian xem phim mỗi tối." }
      ],
      mistakes: [
        { wrong: "We agree the idea that comedy films are more enjoyable.", right: "We agree with the idea that comedy films are more enjoyable.", why: "agree with the idea that…" },
        { wrong: "Children may imitate with violent actions in movies.", right: "Children may imitate violent actions in movies.", why: "imitate + O, không có giới từ." },
        { wrong: "Too much screen time can lead to have a sedentary lifestyle.", right: "Too much screen time can lead to a sedentary lifestyle.", why: "lead to + N." },
        { wrong: "He spends too much time to watch movies every night.", right: "He spends too much time watching movies every night.", why: "spend time V-ing." }
      ]
    }
  ],
  grammarTip: "Trả lời 4 bước: This picture is about… → I agree / disagree with the idea that… → I think so because… → For example, … (→ So, I think…).",

  samples: [
    {
      title: "Bài mẫu – Statement 18: Watching movies in English with subtitles is an effective way to learn.",
      en: "[Identify] This picture is about a young man watching a film in English and taking notes. [Opinion] **I agree with the idea that** watching movies in English with subtitles is an effective way to learn. [Reason] **I think so because** we can hear how native speakers really talk and read the words at the same time. This helps us **improve our English skills**, especially listening and vocabulary. Movies also help us **learn about different cultures** and lifestyles around the world. [Example] **For example**, I often watch a **light-hearted** comedy in English after work. It helps me **reduce stress**, and I write down useful phrases in my notebook. However, we should not **binge-watch** for hours, because **excessive** screen time can **cause eyestrain** and **affect sleep quality**. [Conclusion] **So, I think** movies are **beneficial** if we **manage our screen time**.",
      vi: "Bức tranh là cảnh một chàng trai xem phim tiếng Anh và ghi chép. Tôi đồng ý rằng xem phim tiếng Anh có phụ đề là cách học hiệu quả. Tôi nghĩ vậy vì ta nghe được cách người bản xứ nói thật sự và đọc chữ cùng lúc, giúp cải thiện tiếng Anh, nhất là nghe và từ vựng. Phim còn giúp ta tìm hiểu các nền văn hóa và lối sống trên thế giới. Ví dụ, tôi thường xem một bộ phim hài nhẹ nhàng bằng tiếng Anh sau giờ làm. Nó giúp tôi giảm căng thẳng, và tôi ghi lại các cụm từ hay vào sổ. Tuy nhiên, không nên cày phim hàng giờ vì dùng màn hình quá mức có thể gây mỏi mắt và ảnh hưởng giấc ngủ. Vì vậy, tôi nghĩ phim có lợi nếu ta biết kiểm soát thời gian xem."
    }
  ],

  practice: [
    { label: "Identify", text: "This picture is about ___." },
    { label: "Opinion", text: "I agree / disagree with the idea that ___." },
    { label: "Reason", text: "I think so because ___. Also, ___." },
    { label: "Example", text: "For example, ___." },
    { label: "Conclusion", text: "So, I think ___." }
  ],

  notes: [
    "“**agree / disagree with** the idea that…”; “**agree with** sb”. Không nói “agree the idea”.",
    "“**teach** sb sth”: Movies teach **us** valuable life lessons (không cần “to us”).",
    "“**distract** sb **from** V-ing / N”: distract students from studying.",
    "“**lead to** + N”: lead to a sedentary lifestyle (không dùng “lead to + V”).",
    "“**have a negative influence on** sb” = “**have a detrimental effect on** sb” (trang trọng hơn).",
    "“**imitate** sth” – không có giới từ: imitate actions in movies (không nói “imitate with”).",
    "“**unsuitable for** sb” (không dùng “unsuitable to”): Action movies are unsuitable for young children.",
    "“**dangerous**” (tính từ) – “cause dangers” không tự nhiên; nói “can be dangerous” / “put them in danger”.",
    "“**people of all ages** can watch it” – không nói “all ages can watch”.",
    "“**spend too much screen time**” / “**spend** time **V-ing**”: spend hours watching films.",
    "“**be / become obsessed with** sth” = bị ám ảnh, nghiện cái gì.",
    "“relax**ed**” đọc /rɪˈlækst/: -ed sau âm /s/, /k/, /p/, /f/, /ʃ/, /tʃ/ đọc /t/.",
    "“**keep** viewers **in suspense**” / “keep viewers **guessing**” (keep + O + V-ing).",
    "“**be set in** + thời gian / nơi chốn”: The story is set in the future.",
    "“**appeal to** sb” (v) = thu hút; “**appealing**” (adj) = hấp dẫn.",
    "Tên phim trên lớp: “The lost of the ring” → **The Lord of the Rings**."
  ]
});
