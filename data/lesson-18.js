/* Buổi 18 — Movies P2: Review a movie
   **chữ đậm** = từ/cụm được nhấn mạnh trên lớp */
YOSE.addLesson({
  id: 18,
  title: "Movies P2",
  titleVi: "Phim ảnh (phần 2): review một bộ phim",
  topic: "Phim ảnh",
  summary:
    "Nối tiếp Buổi 17: từ nêu quan điểm về phim chuyển sang review một bộ phim theo 4 yếu tố: nhân vật, diễn xuất, hình ảnh – âm nhạc – bầu không khí, và thông điệp. Có câu điều kiện loại 1, các collocation miêu tả nhân vật, diễn xuất, hình ảnh và khung câu review. Cuối trang có bài tập tự chấm.",

  groups: [
    { id: "success", name: "Yếu tố làm nên bộ phim thành công" },
    { id: "acting", name: "Nhân vật & diễn xuất" },
    { id: "visuals", name: "Hình ảnh, âm nhạc & bầu không khí" }
  ],

  vocab: [
    // ---- 1. What makes a movie successful? ----
    { w: "immerse", ipa: "/ɪˈmɜːs/", pos: "verb", group: "success", vi: "đắm chìm, nhập tâm (immerse yourself in sth)",
      def: "To become completely involved in something.",
      forms: { adj: "immersive", n: "immersion", v: "immerse", adv: null },
      note: "Luôn có đại từ phản thân: immerse **myself / yourself** in sth.",
      ex: "If a movie has a good story, I can **immerse myself in** it.", exVi: "Nếu phim có cốt truyện hay, tôi có thể đắm chìm vào nó." },
    { w: "villain", ipa: "/ˈvɪl.ən/", pos: "noun", group: "success", vi: "kẻ xấu, nhân vật phản diện (≠ hero)",
      def: "A bad person who harms other people or breaks the law; the main bad character in a story.",
      forms: { adj: "villainous", n: "villain", v: null, adv: null },
      ex: "He’s either a hero or a **villain**, depending on your point of view.", exVi: "Anh ta là anh hùng hay kẻ xấu tùy vào góc nhìn của bạn." },
    { w: "supporting character", ipa: "/səˈpɔː.tɪŋ ˈkær.ək.tər/", pos: "nphrase", group: "success", vi: "nhân vật phụ (= side character)",
      def: "A character in a film who is not the main character but is important to the story.",
      forms: { adj: "supporting", n: "support · character", v: "support", adv: null },
      note: "“side character” dùng được trong văn nói; bài review nên dùng “supporting character”.",
      ex: "The **supporting characters** make the story more interesting.", exVi: "Các nhân vật phụ làm câu chuyện thú vị hơn." },

    // ---- 2. Characters & acting ----
    { w: "well-developed", ipa: "/ˌwel dɪˈvel.əpt/", pos: "adj", group: "acting", vi: "(nhân vật) được xây dựng kỹ, có chiều sâu",
      def: "(of a character) Described in detail, so that they seem real and change in a believable way.",
      forms: { adj: "well-developed", n: "development", v: "develop", adv: null },
      ex: "The main character is **well-developed** and changes a lot during the film.", exVi: "Nhân vật chính được xây dựng kỹ và thay đổi nhiều trong phim." },
    { w: "mature", ipa: "/məˈtʃʊə(r)/", pos: "adj", group: "acting", vi: "trưởng thành, chín chắn (≠ immature)",
      def: "(of a person) Behaving in a sensible way, like an adult who is well developed emotionally.",
      forms: { adj: "mature", n: "maturity", v: "mature", adv: "maturely" },
      ex: "He’s very **mature** for his age.", exVi: "Cậu ấy rất chín chắn so với tuổi." },
    { w: "relatable", ipa: "/rɪˈleɪ.tə.bəl/", pos: "adj", group: "acting", vi: "dễ đồng cảm, gần gũi",
      def: "Easy to understand or feel sympathy for, because you have had similar experiences.",
      forms: { adj: "relatable", n: "relation", v: "relate (to)", adv: null },
      note: "“easy to relate to” – giữ giới từ “to” ở cuối.",
      ex: "One of the reasons for her success is that her characters are **relatable**.", exVi: "Một lý do giúp cô ấy thành công là các nhân vật của cô rất gần gũi." },
    { w: "brave", ipa: "/breɪv/", pos: "adj", group: "acting", vi: "dũng cảm (= courageous)",
      def: "Showing no fear of dangerous or difficult things.",
      forms: { adj: "brave", n: "bravery", v: "brave", adv: "bravely" },
      ex: "The film features a **brave** and independent female lead.", exVi: "Bộ phim có một nữ chính dũng cảm và độc lập." },
    { w: "chemistry", ipa: "/ˈkem.ɪ.stri/", pos: "noun", group: "acting", vi: "sự ăn ý (giữa diễn viên)",
      def: "A strong natural connection between two people, especially actors, that makes them work well together.",
      forms: { adj: "chemical", n: "chemistry", v: null, adv: null },
      note: "Không đếm được: have great chemistry (không nói “a chemistry” / “chemistries”).",
      ex: "The two main actors **have great chemistry**.", exVi: "Hai diễn viên chính rất ăn ý." },
    { w: "spontaneous", ipa: "/spɒnˈteɪ.ni.əs/", pos: "adj", group: "acting", vi: "tự nhiên, ngẫu hứng",
      def: "Happening or done in a natural, often sudden way, without any planning.",
      forms: { adj: "spontaneous", n: "spontaneity", v: null, adv: "spontaneously" },
      ex: "Their conversations feel **spontaneous** and natural.", exVi: "Các đoạn hội thoại của họ rất tự nhiên, ngẫu hứng." },
    { w: "portray", ipa: "/pɔːˈtreɪ/", pos: "verb", group: "acting", vi: "khắc họa, thể hiện (vai)",
      def: "To represent or describe someone or something in a film, painting, book, etc.; to act a particular character.",
      forms: { adj: null, n: "portrayal · portrait", v: "portray", adv: null },
      note: "portray + nhân vật (không có giới từ); do a great job of portray**ing**.",
      ex: "The actress did an excellent job of **portraying** her character.", exVi: "Nữ diễn viên đã khắc họa nhân vật rất xuất sắc." },
    { w: "tender-hearted", ipa: "/ˌten.dəˈhɑː.tɪd/", pos: "adj", group: "acting", vi: "nhân hậu, giàu lòng trắc ẩn",
      def: "Very kind and showing a lot of sympathy.",
      forms: { adj: "tender-hearted", n: "tenderness", v: null, adv: "tenderly" },
      ex: "Mai is a **tender-hearted** woman who always thinks of others.", exVi: "Mai là người phụ nữ nhân hậu, luôn nghĩ cho người khác." },

    // ---- 3. Visuals, music & atmosphere ----
    { w: "haunting", ipa: "/ˈhɔːn.tɪŋ/", pos: "adj", group: "visuals", vi: "đẹp mà buồn, ám ảnh khó quên",
      def: "Beautiful, but in a sad way, and often in a way that cannot be forgotten.",
      forms: { adj: "haunting", n: "haunt", v: "haunt", adv: "hauntingly" },
      note: "haunting (đẹp mà buồn, ám ảnh) ≠ haunted (bị ma ám – Buổi 17).",
      ex: "The film has a **haunting** melody.", exVi: "Bộ phim có giai điệu đẹp đến ám ảnh." },
    { w: "gritty", ipa: "/ˈɡrɪt.i/", pos: "adj", group: "visuals", vi: "chân thực, thô ráp (không tô vẽ)",
      def: "Showing unpleasant things in a realistic way; rough and real.",
      forms: { adj: "gritty", n: "grit", v: null, adv: null },
      ex: "The film shows a **gritty** picture of life in space.", exVi: "Bộ phim cho thấy hình ảnh chân thực về cuộc sống ngoài không gian." },
    { w: "stunning", ipa: "/ˈstʌn.ɪŋ/", pos: "adj", group: "visuals", vi: "tuyệt đẹp, choáng ngợp",
      def: "Extremely beautiful or attractive.",
      forms: { adj: "stunning · stunned", n: null, v: "stun", adv: "stunningly" },
      ex: "The film has **stunning visuals**.", exVi: "Bộ phim có hình ảnh tuyệt đẹp." },
    { w: "scenery", ipa: "/ˈsiː.nər.i/", pos: "noun", group: "visuals", vi: "phong cảnh",
      def: "The natural features of an area, such as mountains, valleys and rivers, seen as beautiful.",
      forms: { adj: "scenic", n: "scenery · scene", v: null, adv: null },
      ex: "The **breathtaking scenery** made me want to visit New Zealand.", exVi: "Phong cảnh ngoạn mục khiến tôi muốn đến New Zealand." },
    { w: "costume", ipa: "/ˈkɒs.tʃuːm/", pos: "noun", group: "visuals", vi: "trang phục (biểu diễn)",
      def: "The clothes worn by actors in a film or play.",
      forms: { adj: null, n: "costume", v: null, adv: null },
      ex: "The film won an award for its **well-designed costumes**.", exVi: "Bộ phim giành giải nhờ phần trang phục được thiết kế công phu." }
  ],

  sections: [
    {
      id: "success", nav: "4 yếu tố của phim hay", type: "table",
      title: "What makes a movie successful?",
      cols: ["Yếu tố", "Câu hỏi khi review"],
      rows: [
        ["**Characters**", "Who is the main character? Is he/she well-developed or relatable? Who is the villain?"],
        ["**Acting & Performance**", "Do the actors express emotions well? Do they have great chemistry?"],
        ["**Visuals, Music & Atmosphere**", "Are the visuals stunning? Does the soundtrack set the mood?"],
        ["**Message**", "What life lesson does the movie deliver?"]
      ],
      note: "**Câu hỏi thảo luận:** Which one is the most important to make a movie successful?\n→ I think it’s the **message**. A good movie has to have a good message.\n→ My experience: **If** a movie **has** a good message, I **can immerse myself in** it more easily.\n→ **When there are** famous actors in a movie, it **can be marketed easily**.\n→ **Music:** A good song **can help me boost my emotions**.\n**Đã sửa từ ghi chú:** “If we can watch a movie with a good message, I can immerse myself…” (chủ ngữ “we/I” không khớp) • “When the movie have the famous actor, movie can be easily marketing” → “When there are famous actors in a movie, it can be marketed easily.”"
    },
    {
      id: "roles", nav: "Các vai trong phim", type: "table",
      title: "Các vai trong phim",
      cols: ["Từ", "Nghĩa tiếng Việt", "Definition in English"],
      rows: [
        ["**lead character / main character**", "nhân vật chính", "The most important character in a film."],
        ["**supporting character**\n(side character)", "nhân vật phụ", "A character who is not the main character but is important to the story."],
        ["**villain**", "nhân vật phản diện", "The main bad character in a film."],
        ["**sound effects**", "hiệu ứng âm thanh", "Sounds added to a film, e.g. explosions or footsteps (ghi chú “music effect”)."]
      ]
    },
    {
      id: "characters", nav: "Collocation nhân vật & diễn xuất", type: "table",
      title: "Describing characters & acting skills",
      cols: ["Collocation", "Từ khóa", "Câu mẫu trên lớp"],
      rows: [
        ["**a well-developed character**", "personal growth\nlearning from mistakes\nmaturity", "The main character is well-developed because he **learns from his mistakes** and **becomes more mature** throughout the film."],
        ["**a relatable character**", "everyday struggles\nschool & family life\nreal experience", "She is a relatable character because she **faces school pressure** and family problems, which are common experiences among teenagers."],
        ["**a strong lead**", "brave\nindependent\ndetermined\nnever give up", "The film features a strong female lead who is brave and independent. She always **stands up for others** and **never gives up**, even when she faces serious challenges."],
        ["**a talented actor / actress**", "emotional range\nbody language\nnatural facial expressions", "Leonardo is a talented actor because he can **express different emotions effectively** and **adapt to a wide range of roles**. His performances often make the audience **feel connected to** his characters."],
        ["**have great chemistry**", "natural conversation\nmutual support\nspontaneous connection", "The two main actors have great chemistry because their conversations feel natural and they always support each other. Their funny interactions also make their friendship look realistic."],
        ["**portray a character**", "inner struggles\nnatural expression\nreality", "The actress **did an excellent job of portraying** her character. She showed her personality through natural expressions and body language, and **expressed** the character’s **inner struggles** effectively."]
      ]
    },
    {
      id: "acting-phrases", nav: "Cụm từ diễn xuất", type: "phrasebank",
      title: "Useful phrases – Characters & acting",
      categories: [
        { title: "Characters", vi: "Nhân vật", subs: [ { phrases: [
          { en: "learn from one’s mistakes", vi: "rút kinh nghiệm từ sai lầm", def: "To understand what you did wrong and not do it again." },
          { en: "become more mature", vi: "trở nên trưởng thành hơn", def: "To start behaving in a more sensible, adult way." },
          { en: "face school pressure / family problems", vi: "đối mặt áp lực học tập / chuyện gia đình", def: "To have to deal with stress from school or problems at home." },
          { en: "stand up for others", vi: "đứng ra bảo vệ người khác", def: "To support or defend other people." } ] } ] },
        { title: "Acting & Performance", vi: "Diễn xuất", subs: [ { phrases: [
          { en: "express different emotions effectively", vi: "thể hiện nhiều cảm xúc một cách hiệu quả", def: "To show many kinds of feelings clearly and well." },
          { en: "adapt to a wide range of roles", vi: "thích nghi với nhiều kiểu vai", def: "To be able to play many different kinds of characters." },
          { en: "play different roles", vi: "đóng nhiều vai khác nhau", def: "To act as many different characters." },
          { en: "bring the character to life", vi: "thổi hồn vào nhân vật", def: "To make a character seem real." },
          { en: "make the audience feel connected to sb", vi: "khiến khán giả thấy gắn bó với ai", def: "To make viewers feel close to a character." },
          { en: "feel comfortable working together", vi: "thấy thoải mái khi làm việc cùng nhau", def: "To feel relaxed when acting with someone.", note: "ghi chú gốc: “find the comfort when working together”" },
          { en: "make the relationship look realistic", vi: "làm mối quan hệ trông chân thật", def: "To make viewers believe the relationship is real." },
          { en: "do an excellent job of portraying sb", vi: "khắc họa ai rất xuất sắc", def: "To act a character extremely well." },
          { en: "express the character’s inner struggles", vi: "thể hiện những giằng xé nội tâm", def: "To show the hidden difficulties a character feels inside." } ] } ] }
      ]
    },
    {
      id: "role-examples", nav: "Ví dụ: vai diễn", type: "story",
      title: "Ví dụ trên lớp: … plays the role of … (đã sửa)",
      lines: [
        { en: "In the film Mai, the actress Phương Anh Đào **plays the role of** Mai. She **makes sacrifices for** her love.",
          vi: "Trong phim Mai, nữ diễn viên Phương Anh Đào đóng vai Mai. Cô ấy hy sinh vì tình yêu." },
        { en: "… **plays the role of** … He is warm and friendly to other people.",
          vi: "… đóng vai … Anh ấy ấm áp và thân thiện với mọi người." },
        { en: "… **plays the role of** Sato Hideo. He is very intelligent.",
          vi: "… đóng vai Sato Hideo. Anh ấy rất thông minh." }
      ],
      note: "**Lưu ý:** “She sacrifices for her love” → tự nhiên hơn: “She **makes sacrifices for** her love” hoặc “She **sacrifices a lot for** her love”."
    },
    {
      id: "visuals", nav: "Hình ảnh & âm nhạc", type: "phrasebank",
      title: "Describing visuals, music & atmosphere",
      categories: [
        { title: "Visuals", vi: "Hình ảnh", subs: [ { phrases: [
          { en: "stunning visuals", vi: "hình ảnh tuyệt đẹp", def: "Images in a film that are extremely beautiful." },
          { en: "impressive special effects", vi: "kỹ xảo ấn tượng", def: "Computer or camera effects that are very good." },
          { en: "breathtaking scenery", vi: "phong cảnh ngoạn mục", def: "Natural views that are extremely beautiful." },
          { en: "visually appealing", vi: "bắt mắt, đẹp mắt", def: "Pleasant and attractive to look at." },
          { en: "well-designed costumes", vi: "trang phục được thiết kế công phu", def: "Clothes for actors that are made carefully and look good." } ] } ] },
        { title: "Music & Atmosphere", vi: "Âm nhạc & bầu không khí", subs: [ { phrases: [
          { en: "a beautiful soundtrack", vi: "nhạc phim hay", def: "The music of a film that is very nice to listen to." },
          { en: "background music", vi: "nhạc nền", def: "Music played quietly behind the action or dialogue." },
          { en: "create a realistic atmosphere", vi: "tạo bầu không khí chân thực", def: "To make the feeling of a place or time seem real." },
          { en: "set the mood", vi: "tạo không khí, cảm xúc", def: "To create a particular feeling for the audience." } ] } ] }
      ]
    },
    {
      id: "visual-examples", nav: "Ví dụ: I was impressed by", type: "story",
      title: "Ví dụ trên lớp: When → What → I was impressed by (đã sửa)",
      lines: [
        { en: "I watched **Interstellar** last year. **I was impressed by** the vast, gritty images of space, and the music is **haunting**.",
          vi: "Tôi xem Interstellar năm ngoái. Tôi ấn tượng với những hình ảnh không gian bao la, chân thực, và âm nhạc đẹp đến ám ảnh." },
        { en: "I watched **The Godfather** last year. **I was impressed by** the **well-designed costumes**, especially the beautiful suits.",
          vi: "Tôi xem Bố Già năm ngoái. Tôi ấn tượng với phần trang phục được thiết kế công phu, nhất là những bộ vest đẹp." }
      ],
      note: "**Ghi chú gốc:** “This film is Interstellar – I was impressed by the vast space and gritty…” • “I was impressed by the suit which is very beautiful.”"
    }
  ],

  structuresIntro: "Câu điều kiện loại 1, mẫu câu miêu tả nhân vật – diễn xuất và khung câu để review một bộ phim.",
  structures: [
    // ---- Câu điều kiện loại 1 ----
    { group: "Câu điều kiện loại 1 & bị động", en: "If + S + V (hiện tại), S + will / can + V", usage: "Câu điều kiện loại 1: nếu… thì sẽ / có thể…",
      ex: "If a movie has a good message, I can immerse myself in it more easily.", exs: ["If you like space, you will love this movie."] },
    { group: "Câu điều kiện loại 1 & bị động", en: "There is / There are + N", usage: "Có… (dùng để nói “có” thay vì “The movie has…”)",
      ex: "There are many famous actors in this movie." },
    { group: "Câu điều kiện loại 1 & bị động", en: "S + can be + V3 (bị động)", usage: "có thể được…",
      ex: "A movie with famous actors can be marketed easily." },

    // ---- Nhân vật & diễn xuất ----
    { group: "Miêu tả nhân vật & diễn xuất", en: "The main character is someone who…", usage: "Nhân vật chính là người…",
      ex: "The main character is someone who never gives up on her dreams." },
    { group: "Miêu tả nhân vật & diễn xuất", en: "The character is easy to relate to because…", usage: "Nhân vật dễ đồng cảm vì…",
      ex: "The character is easy to relate to because he faces the same problems as many young people." },
    { group: "Miêu tả nhân vật & diễn xuất", en: "The actor does a great job of portraying…", usage: "Diễn viên khắc họa … rất tốt",
      ex: "The actor does a great job of portraying a lonely father." },
    { group: "Miêu tả nhân vật & diễn xuất", en: "I was impressed by the way … played the role of…", usage: "Tôi ấn tượng với cách … đóng vai…",
      ex: "I was impressed by the way Phương Anh Đào played the role of Mai." },
    { group: "Miêu tả nhân vật & diễn xuất", en: "… plays the role of … – He/She is + adj", usage: "… đóng vai … – Anh ấy / Cô ấy…",
      ex: "Phương Anh Đào plays the role of Mai. She is tender-hearted and sacrifices a lot for her love." },

    // ---- Khung câu review ----
    { group: "Khung câu review", en: "When: I watched this film + time.", usage: "Khi nào: Tôi xem phim này…",
      ex: "I watched this film last year." },
    { group: "Khung câu review", en: "What: The film is + tên phim.", usage: "Phim gì: Bộ phim là…",
      ex: "The film is Interstellar." },
    { group: "Khung câu review", en: "I was impressed by + N / the way + S + V", usage: "Tôi ấn tượng với…",
      ex: "I was impressed by the stunning visuals of space." },
    { group: "Khung câu review", en: "The film teaches us that + S + V", usage: "Thông điệp: Bộ phim dạy chúng ta rằng…",
      ex: "The film teaches us that love is stronger than time and distance." },
    { group: "Khung câu review", en: "I would highly recommend it to + sb", usage: "Lời khuyên: Tôi rất khuyên … nên xem",
      ex: "I would highly recommend this movie to anyone who loves space." }
  ],

  grammar: [
    {
      title: "Câu điều kiện loại 1, There is / There are và bị động với can",
      subtitle: "If + hiện tại đơn, S + will / can + V · There are + N · can be + V3",
      uses: [
        "Câu điều kiện loại 1: If + S + V (hiện tại đơn), S + will / can + V – không dùng “will” trong mệnh đề If.",
        "Giữ chủ ngữ thống nhất: If I watch…, I can… (không trộn “we” và “I”).",
        "There is / There are + N để nói “có”: There are famous actors in the movie.",
        "Bị động với động từ khuyết thiếu: can be + V3 (can be marketed), không dùng V-ing."
      ],
      examples: [
        { en: "If a movie has a good message, I can immerse myself in it more easily.", vi: "Nếu phim có thông điệp hay, tôi có thể nhập tâm vào phim dễ hơn." },
        { en: "If you like space, you will love this movie.", vi: "Nếu bạn thích vũ trụ, bạn sẽ yêu bộ phim này." },
        { en: "There are many famous actors in this movie.", vi: "Phim này có nhiều diễn viên nổi tiếng." },
        { en: "A movie with famous actors can be marketed easily.", vi: "Phim có diễn viên nổi tiếng có thể được quảng bá dễ dàng." }
      ],
      mistakes: [
        { wrong: "If a movie will have a good message, I can immerse myself in it.", right: "If a movie has a good message, I can immerse myself in it.", why: "If + hiện tại đơn." },
        { wrong: "If we can watch a movie with a good message, I can immerse myself in it.", right: "If I watch a movie with a good message, I can immerse myself in it.", why: "Giữ chủ ngữ thống nhất (I … I)." },
        { wrong: "The movie has the famous actors, so many people watch it.", right: "There are famous actors in the movie, so many people watch it.", why: "Dùng There are để nói “có”." },
        { wrong: "A movie with famous actors can be easily marketing.", right: "A movie with famous actors can be marketed easily.", why: "can be + V3." }
      ]
    }
  ],
  grammarTip: "Review một bộ phim: When & what → Characters → Acting → Visuals & music → Message → Recommend.",

  samples: [
    {
      title: "Bài mẫu – Review a movie (B1): Interstellar",
      en: "[When & What] I watched Interstellar last year. It is a science fiction film by Christopher Nolan. [Characters] **The main character is someone who** loves his family very much. His name is Cooper. He is **a relatable character** because he has to choose between his children and his mission. [Acting] Matthew McConaughey **does a great job of portraying** him. He **expresses different emotions effectively**, so I **felt connected to** the character. [Visuals & Music] **I was impressed by** the **stunning visuals** of space. The **haunting soundtrack** also **sets the mood** very well. [Message] The film teaches us that love is stronger than time. [Recommend] **If** you like space, you **will** love this movie. I would highly recommend it.",
      vi: "Tôi xem Interstellar năm ngoái. Đây là phim khoa học viễn tưởng của Christopher Nolan. Nhân vật chính là người rất yêu gia đình, tên là Cooper. Anh là nhân vật gần gũi vì phải lựa chọn giữa con cái và nhiệm vụ. Matthew McConaughey khắc họa anh rất xuất sắc. Anh thể hiện nhiều cảm xúc rất tốt nên tôi thấy gắn bó với nhân vật. Tôi ấn tượng với hình ảnh không gian tuyệt đẹp. Nhạc phim đẹp đến ám ảnh cũng tạo không khí rất tốt. Bộ phim dạy chúng ta rằng tình yêu mạnh hơn thời gian. Nếu bạn thích vũ trụ, bạn sẽ yêu bộ phim này. Tôi rất khuyên bạn nên xem."
    }
  ],

  practice: [
    { label: "When & what", text: "I watched ___. It is a ___ film." },
    { label: "Characters", text: "The main character is someone who ___." },
    { label: "Acting", text: "___ does a great job of portraying ___. / They have great chemistry." },
    { label: "Visuals & music", text: "I was impressed by ___." },
    { label: "Message & recommendation", text: "The film teaches us ___. I would highly recommend it to ___." }
  ],

  notes: [
    "“**immerse yourself in** sth” – luôn có đại từ phản thân: I immerse **myself** in the movie.",
    "Câu điều kiện loại 1: “**If** + hiện tại đơn, S + **will / can** + V” – không dùng “will” trong mệnh đề If.",
    "Giữ chủ ngữ thống nhất: “If **I** watch…, **I** can…” (không trộn “we” và “I”).",
    "“**There is / There are**” để nói “có”: There **are** famous actors in the movie (không nói “The movie has the famous actors”).",
    "Bị động với động từ khuyết thiếu: “can be **marketed**” (V3), không dùng “marketing”.",
    "“**be impressed by / with** sth” – tính từ đuôi -ed chỉ cảm xúc của người: I was **impressed**; bộ phim thì **impressive**.",
    "“**do a great job of** + V-ing”: did an excellent job of portray**ing**.",
    "“**play the role of** + tên nhân vật”; “**portray** + nhân vật” (không có giới từ).",
    "“**relate to** sb” → “relatable” = dễ đồng cảm; “easy to relate to” (giữ giới từ “to” ở cuối).",
    "“**have chemistry**” (không đếm được) – không nói “a chemistry” hay “chemistries”.",
    "“**make sacrifices for** sb / sth” tự nhiên hơn “sacrifice for”.",
    "“**side character**” dùng được trong văn nói; trong bài review nên dùng “**supporting character**”.",
    "“**haunting**” (đẹp mà buồn, ám ảnh) ≠ “**haunted**” (bị ma ám – Lesson 17)."
  ]
});
