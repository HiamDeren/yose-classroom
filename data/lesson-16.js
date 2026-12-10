/* Buổi 16 — Describing People P2
   **chữ đậm** = từ/cụm được nhấn mạnh trên lớp */
YOSE.addLesson({
  id: 16,
  title: "Describing People P2",
  titleVi: "Hành trình cuộc đời, thành tựu và đóng góp của một người",
  topic: "Miêu tả người",
  summary:
    "Nối tiếp Buổi 15: sau ngoại hình, mối quan hệ và tính cách, buổi này tập trung vào hành trình cuộc đời và thành tựu của một người – what has this person done? – để trả lời trọn vẹn câu “Why do you admire this person?”. Cuối trang có bài tập tự chấm.",

  groups: [
    { id: "achieve", name: "Thành tựu & thành công" },
    { id: "effort", name: "Nỗ lực & thử thách" },
    { id: "journey", name: "Hành trình cuộc đời" },
    { id: "contrib", name: "Đóng góp & ảnh hưởng" }
  ],

  vocab: [
    // ---- Thành tựu ----
    { w: "award", ipa: "/əˈwɔːd/", pos: "noun", group: "achieve", vi: "giải thưởng; trao giải",
      def: "A prize such as money or a certificate that is given to somebody for something they have done.",
      forms: { adj: "award-winning", n: "award", v: "award", adv: null },
      ex: "She **won an award** for her excellent research.", exVi: "Cô ấy giành giải thưởng nhờ công trình nghiên cứu xuất sắc." },
    { w: "certificate", ipa: "/səˈtɪf.ɪ.kət/", pos: "noun", group: "achieve", vi: "chứng chỉ, giấy chứng nhận",
      def: "An official document that may be used to prove that the facts it states are true, e.g. that you have completed a course.",
      forms: { adj: "certified", n: "certificate · certification", v: "certify", adv: null },
      ex: "I **received a certificate** after finishing the course.", exVi: "Tôi nhận chứng chỉ sau khi hoàn thành khóa học." },
    { w: "well-known", ipa: "/ˌwelˈnəʊn/", pos: "adj", group: "achieve", vi: "nổi tiếng, được nhiều người biết (= famous)",
      def: "Known about by a lot of people.",
      forms: { adj: "well-known", n: null, v: "know", adv: null },
      ex: "He **became well-known** after his first song went viral.", exVi: "Anh ấy nổi tiếng sau khi bài hát đầu tiên lan truyền mạnh." },
    { w: "scholarship", ipa: "/ˈskɒl.ə.ʃɪp/", pos: "noun", group: "achieve", vi: "học bổng",
      def: "An amount of money given to somebody by an organization to help pay for their education.",
      forms: { adj: "scholarly", n: "scholarship · scholar", v: null, adv: null },
      ex: "At 18, he **got a scholarship to** study abroad.", exVi: "Năm 18 tuổi, anh ấy nhận học bổng du học." },

    // ---- Nỗ lực & thử thách ----
    { w: "determined", ipa: "/dɪˈtɜː.mɪnd/", pos: "adj", group: "effort", vi: "quyết tâm; be determined to + V",
      def: "Having made a firm decision to do something and not letting anyone prevent you.",
      forms: { adj: "determined", n: "determination", v: "determine", adv: "determinedly" },
      ex: "He was **determined to** have a better life.", exVi: "Anh ấy quyết tâm có một cuộc sống tốt hơn." },
    { w: "diligent", ipa: "/ˈdɪl.ɪ.dʒənt/", pos: "adj", group: "effort", vi: "siêng năng, cần cù (= hard-working)",
      def: "Showing care and effort in your work or duties.",
      forms: { adj: "diligent", n: "diligence", v: null, adv: "diligently" },
      ex: "She is a **diligent** student who never misses a class.", exVi: "Cô ấy là học sinh siêng năng, chưa bao giờ bỏ buổi học nào." },
    { w: "self-discipline", ipa: "/ˌselfˈdɪs.ə.plɪn/", pos: "noun", group: "effort", vi: "tính kỷ luật tự giác",
      def: "The ability to make yourself do something, especially something difficult or unpleasant.",
      forms: { adj: "self-disciplined", n: "self-discipline", v: null, adv: null },
      ex: "He **maintained his self-discipline** to pursue his dreams.", exVi: "Anh ấy giữ kỷ luật bản thân để theo đuổi ước mơ." },
    { w: "manual", ipa: "/ˈmæn.ju.əl/", pos: "adj", group: "effort", vi: "(thuộc) tay chân; do manual work",
      def: "Involving using the hands or physical strength.",
      forms: { adj: "manual", n: "manual (sách hướng dẫn)", v: null, adv: "manually" },
      ex: "When he was young, he **did manual work** to support his family.", exVi: "Khi còn trẻ, anh ấy làm việc tay chân để phụ giúp gia đình." },
    { w: "remarkable", ipa: "/rɪˈmɑː.kə.bəl/", pos: "adj", group: "effort", vi: "đáng chú ý, phi thường",
      def: "Unusual or surprising in a way that causes people to take notice.",
      forms: { adj: "remarkable", n: "remark", v: "remark", adv: "remarkably" },
      ex: "She **achieved remarkable success** at a young age.", exVi: "Cô ấy đạt thành công đáng nể khi còn trẻ." },
    { w: "inspiration", ipa: "/ˌɪn.spɪˈreɪ.ʃən/", pos: "noun", group: "effort", vi: "nguồn cảm hứng",
      def: "A person or thing that makes you want to be better or to create something.",
      forms: { adj: "inspiring · inspired", n: "inspiration", v: "inspire", adv: "inspiringly" },
      note: "Không có từ “inspirator” → an inspiration.",
      ex: "He **became an inspiration for** younger generations.", exVi: "Ông trở thành nguồn cảm hứng cho thế hệ trẻ." },

    // ---- Hành trình cuộc đời ----
    { w: "humble", ipa: "/ˈhʌm.bəl/", pos: "adj", group: "journey", vi: "khiêm tốn; (xuất thân) nghèo khó",
      def: "(of a person) Not thinking that you are better than others; (of a background) low in social rank.",
      forms: { adj: "humble", n: "humility", v: "humble", adv: "humbly" },
      ex: "He **started from humble beginnings** but always **stayed humble**.", exVi: "Anh ấy khởi đầu từ hai bàn tay trắng nhưng luôn khiêm tốn." },
    { w: "sacrifice", ipa: "/ˈsæk.rɪ.faɪs/", pos: "noun", group: "journey", vi: "sự hy sinh; hy sinh",
      def: "The fact of giving up something important or valuable to you in order to get something more important.",
      forms: { adj: "sacrificial", n: "sacrifice", v: "sacrifice", adv: null },
      ex: "Her parents **made many sacrifices** for her education.", exVi: "Bố mẹ cô đã hy sinh rất nhiều cho việc học của cô." },
    { w: "committed", ipa: "/kəˈmɪt.ɪd/", pos: "adj", group: "journey", vi: "tận tâm, kiên định; remain committed to",
      def: "Willing to work hard and give your time and energy to something.",
      forms: { adj: "committed", n: "commitment", v: "commit", adv: null },
      ex: "He always **remained committed to** his goals.", exVi: "Anh ấy luôn kiên định với mục tiêu của mình." },
    { w: "milestone", ipa: "/ˈmaɪl.stəʊn/", pos: "noun", group: "journey", vi: "cột mốc quan trọng",
      def: "A very important stage or event in the development of something.",
      forms: { adj: null, n: "milestone", v: null, adv: null },
      ex: "Getting her first job was an important **milestone**.", exVi: "Có công việc đầu tiên là một cột mốc quan trọng của cô ấy." },
    { w: "recognition", ipa: "/ˌrek.əɡˈnɪʃ.ən/", pos: "noun", group: "journey", vi: "sự công nhận",
      def: "Public praise and reward for somebody’s work or actions.",
      forms: { adj: "recognisable", n: "recognition", v: "recognise", adv: "recognisably" },
      ex: "His inventions **gained international recognition**.", exVi: "Các phát minh của ông được quốc tế công nhận." },
    { w: "legacy", ipa: "/ˈleɡ.ə.si/", pos: "noun", group: "journey", vi: "di sản",
      def: "Something that a person leaves behind, which continues to influence people after they die or stop working.",
      forms: { adj: null, n: "legacy", v: null, adv: null },
      ex: "The teacher **left a lasting legacy** in our town.", exVi: "Người thầy để lại di sản lâu dài cho thị trấn chúng tôi." },

    // ---- Đóng góp & ảnh hưởng ----
    { w: "contribution", ipa: "/ˌkɒn.trɪˈbjuː.ʃən/", pos: "noun", group: "contrib", vi: "sự đóng góp; khoản đóng góp (= donation)",
      def: "A gift or payment made to help pay for something; an action or a service that helps to cause or increase something.",
      forms: { adj: null, n: "contribution · contributor", v: "contribute (to)", adv: null },
      ex: "He has **made a substantial contribution to** society.", exVi: "Ông đã có đóng góp to lớn cho xã hội." },
    { w: "substantial", ipa: "/səbˈstæn.ʃəl/", pos: "adj", group: "contrib", vi: "đáng kể, lớn",
      def: "Large in amount, value or importance.",
      forms: { adj: "substantial", n: "substance", v: null, adv: "substantially" },
      ex: "She gave a **substantial** amount of money to the hospital.", exVi: "Cô ấy tặng một khoản tiền lớn cho bệnh viện." },
    { w: "donation", ipa: "/dəʊˈneɪ.ʃən/", pos: "noun", group: "contrib", vi: "sự quyên góp, khoản quyên góp",
      def: "Something that is given to a person or an organization such as a charity, in order to help them.",
      forms: { adj: null, n: "donation · donor", v: "donate (to)", adv: null },
      ex: "He **donated** his money **to** the poor.", exVi: "Ông quyên góp tiền cho người nghèo." },
    { w: "influence", ipa: "/ˈɪn.flu.əns/", pos: "noun", group: "contrib", vi: "sự ảnh hưởng; ảnh hưởng",
      def: "The effect that somebody or something has on the way a person thinks or behaves.",
      forms: { adj: "influential", n: "influence", v: "influence", adv: "influentially" },
      ex: "My teacher **has a positive influence on** me.", exVi: "Cô giáo có ảnh hưởng tích cực đến tôi." }
  ],

  sections: [
    {
      id: "achievements", nav: "Thành tựu", type: "table",
      title: "Achievements & Success – What has this person done?",
      intro: "Mỗi cụm có câu hỏi thảo luận trên lớp để luyện nói.",
      cols: ["Collocation", "Nghĩa / Definition", "Câu hỏi thảo luận trên lớp"],
      rows: [
        ["**achieve a goal**", "đạt được mục tiêu\nTo succeed in doing something you planned to do.", "What is one goal you want to achieve this year? What do you need to do to achieve this goal?"],
        ["**win an award / a prize / a medal**", "giành giải thưởng / giải / huy chương\nTo receive a prize because you have done something very well.", "What qualities does a person need to win an award?"],
        ["**receive a certificate**", "nhận chứng chỉ / giấy chứng nhận\nTo be given an official document that proves you completed a course or passed an exam.", "What certificates would you like to receive?"],
        ["**become well-known**", "trở nên nổi tiếng\nTo become known by a lot of people.", "What makes someone become well-known?"],
        ["**make a difference**", "tạo nên sự khác biệt (tích cực)\nTo have a good effect on a person or a situation.", "Small steps can make a big difference."],
        ["**build a successful career**", "xây dựng sự nghiệp thành công\nTo develop a job over many years in a way that brings success.", "What does a successful career mean to you?"]
      ],
      note: "**Câu của lớp (đã sửa) – nói về thành tích của bản thân:**\n1. As far as I remember, when I **was in primary school**, I **won a prize in** a Math competition.\n2. I **got my driving licence** before I graduated.\n3. When I **was in grade 11**, I **won second prize in** a Literature competition / contest.\n4. I **won a silver medal in** a physical education competition.\n5. This year, I **organised a volunteer activity** (a charity activity at a pagoda) for my class at university.\n**Lưu ý:** “when I studied in primary school” → “when I was in primary school”; “the silver medal of…” → “a silver medal in…”; “win a prize in + cuộc thi”."
    },
    {
      id: "difference", nav: "Make a difference", type: "table",
      title: "Make a difference – Your secret character",
      intro: "Nói về một người đã tạo ra sự khác biệt – cho **bản thân bạn** và (nếu có) cho **xã hội**.",
      cols: ["Ảnh hưởng tới", "Câu mẫu (đã sửa)", "Ghi chú"],
      rows: [
        ["**Yourself**", "She is a person **who inspires me** to learn English.", "Dùng “who” cho người (“that” cũng được trong văn nói)."],
        ["**Yourself**", "He has helped me **become more open-minded**. I **believe in myself** more than before.", "Không nói “open mindset”, “believe myself than before”."],
        ["**Society**", "She **inspires** her fans / young people **who want to become** singers or artists.", "“love to become” → “want to become / dream of becoming”."],
        ["**Society**", "He has **made a substantial contribution to society**. He **donated** his money **to the poor**.", "the poor = people who have financial difficulties (không thêm -s)."]
      ]
    },
    {
      id: "effort", nav: "Nỗ lực & thử thách", type: "phrasebank",
      title: "Effort & Challenges – kể chuyện vượt khó",
      intro: "Hai nhóm kể lại câu chuyện vượt khó của một người dựa trên tranh. Dưới đây là các cụm từ trong ghi chú (đã sửa lỗi).",
      categories: [
        { title: "Team 1 – From a hard-working child to an inspiration", vi: "Từ đứa trẻ chăm chỉ đến nguồn cảm hứng", subs: [ { phrases: [
          { en: "be hard-working / be determined to have a better life", vi: "chăm chỉ / quyết tâm có cuộc sống tốt hơn", def: "To work with a lot of effort / to have a firm decision to improve your life." },
          { en: "burn the midnight oil", vi: "thức khuya làm việc, học bài", def: "To work or study until late at night." },
          { en: "gain / achieve a work-life balance", vi: "cân bằng công việc và cuộc sống", def: "To divide your time well between work and your personal life." },
          { en: "do manual work", vi: "làm việc tay chân", def: "To do physical work with your hands." },
          { en: "in spite of many difficulties", vi: "bất chấp nhiều khó khăn", def: "Although there were many problems." },
          { en: "never give up", vi: "không bao giờ bỏ cuộc", def: "To keep trying even when something is difficult." },
          { en: "maintain one’s self-discipline to pursue one’s dreams", vi: "giữ kỷ luật bản thân để theo đuổi ước mơ", def: "To keep controlling yourself and working hard so you can reach your dreams." },
          { en: "achieve many remarkable goals", vi: "đạt nhiều mục tiêu đáng nể", def: "To succeed in many important and impressive aims." },
          { en: "earn the respect of everyone", vi: "nhận được sự kính trọng của mọi người", def: "To make people respect you because of what you have done." },
          { en: "become an inspiration for younger generations", vi: "trở thành nguồn cảm hứng cho thế hệ trẻ", def: "To make young people want to do better because of your example." } ] } ],
          note: "Ghi chú: “received respect from everyone” → tự nhiên hơn: **earned the respect of everyone in his company**; “inspirator” → **an inspiration**." },
        { title: "Team 2 – A tech founder’s story", vi: "Câu chuyện nhà sáng lập công ty công nghệ", subs: [ { phrases: [
          { en: "live in financial difficulties / in poverty", vi: "sống trong khó khăn tài chính / nghèo khó", def: "To live without enough money." },
          { en: "grow up in the countryside", vi: "lớn lên ở nông thôn", def: "To spend your childhood in a rural area." },
          { en: "help one’s father on the farm", vi: "phụ bố làm ruộng", def: "To do farm work to support your family." },
          { en: "earn more money for one’s family", vi: "kiếm thêm tiền cho gia đình", def: "To make extra money to support your family." },
          { en: "live without electricity", vi: "sống không có điện", def: "To live in a place where there is no electric power." },
          { en: "get a scholarship to + university", vi: "nhận học bổng vào trường…", def: "To receive money that pays for your study at a university." },
          { en: "graduate in + major", vi: "tốt nghiệp ngành…", def: "To finish a university degree in a subject." },
          { en: "work in the design department", vi: "làm ở bộ phận thiết kế", def: "To work in the part of a company that designs products." },
          { en: "set up one’s own company", vi: "thành lập công ty riêng", def: "To start your own business." },
          { en: "become a billionaire", vi: "trở thành tỷ phú", def: "To have more than a billion dollars." },
          { en: "encourage sb to overcome challenges", vi: "khích lệ ai vượt qua thử thách", def: "To give somebody confidence to deal with difficulties successfully." } ] } ],
          note: "Ghi chú: “earn more money to his family” → **for** his family; “in the midday” → **at midday**; “helped his father in the farm” → **on** the farm; “lived” đọc /d/.\n**Lưu ý về nội dung:** Team 2 lấy cảm hứng từ Jensen Huang (NVIDIA), nhưng một số chi tiết trong ghi chú chưa đúng sự thật – ông sinh ở Đài Loan, học Oregon State và Stanford, từng làm ở AMD và LSI Logic rồi đồng sáng lập NVIDIA năm 1993 (không học Harvard, không làm ở Intel). Tài liệu chỉ giữ lại phần ngôn ngữ." }
      ]
    },
    {
      id: "extra", nav: "Từ bổ sung", type: "table",
      title: "Từ bổ sung trên lớp",
      cols: ["Từ / cụm từ", "Ghi chú"],
      rows: [
        ["**midday**", "buổi trưa: at midday."],
        ["**make ends meet**", "xoay xở đủ sống: Many families work two jobs just to make ends meet."],
        ["**oil lamp**", "đèn dầu (ghi chú “oil light”): He studied by an oil lamp because there was no electricity."],
        ["**burn the midnight oil**", "thức khuya học / làm: She burnt the midnight oil to pass the national exam."],
        ["**pass the national exam**", "đỗ kỳ thi quốc gia."],
        ["**diligent** (adj)", "siêng năng, cần cù = hard-working."],
        ["**do sth with great effort**", "làm gì với nỗ lực lớn – “effort” ở đây không đếm được, không thêm -s."]
      ]
    },
    {
      id: "journey", nav: "Life journey", type: "phrasebank",
      title: "Life journey – 6 stages",
      intro: "Bài đọc mẫu kể về một kỹ sư đi lên từ hai bàn tay trắng. Mỗi giai đoạn có một nhóm cụm từ chính.",
      categories: [
        { title: "Stage 1", vi: "Sinh ra trong gia đình nghèo, phụ bố mẹ làm ruộng, ban đêm học để theo đuổi ước mơ.", subs: [ { phrases: [
          { en: "start from humble beginnings", vi: "khởi đầu từ hai bàn tay trắng", def: "To begin your life or career with very little money or advantages." },
          { en: "stay humble", vi: "luôn khiêm tốn", def: "To not think you are better than others, even after success." },
          { en: "pursue one’s dreams", vi: "theo đuổi ước mơ", def: "To try to achieve what you hope for over a long time." } ] } ],
          note: "Cụm khác trong bài đọc: be born into a poor family." },
        { title: "Stage 2", vi: "Lên thành phố, gặp nhiều khó khăn nhưng vẫn làm việc chăm chỉ.", subs: [ { phrases: [
          { en: "overcome difficulties", vi: "vượt qua khó khăn", def: "To successfully deal with problems." },
          { en: "face numerous challenges", vi: "đối mặt với vô số thử thách", def: "To have to deal with many difficult situations." },
          { en: "work one’s way up", vi: "đi lên từng bước (từ vị trí thấp)", def: "To move gradually from a low position to a higher one by working hard." } ] } ] },
        { title: "Stage 3", vi: "Hy sinh giấc ngủ và thời gian rảnh để làm việc trong phòng thí nghiệm.", subs: [ { phrases: [
          { en: "make sacrifices for one’s future", vi: "hy sinh vì tương lai", def: "To give up things you enjoy now so that your future will be better." },
          { en: "remain committed to sth", vi: "luôn kiên định với điều gì", def: "To continue to give your time and energy to something." } ] } ],
          note: "Cụm khác trong bài đọc: never give up." },
        { title: "Stage 4", vi: "Dần dần đạt các cột mốc và xây dựng sự nghiệp.", subs: [ { phrases: [
          { en: "achieve personal milestones", vi: "đạt các cột mốc cá nhân", def: "To reach important stages in your own life or career." },
          { en: "gain international recognition", vi: "được quốc tế công nhận", def: "To become known and respected in many countries." } ] } ],
          note: "Cụm khác trong bài đọc: **over time** • build a successful career • achieve remarkable success." },
        { title: "Stage 5", vi: "Trở thành nhân vật hàng đầu trong ngành công nghệ.", subs: [ { phrases: [
          { en: "make history", vi: "làm nên lịch sử", def: "To do something important that will be remembered for a long time." },
          { en: "become a leading figure in…", vi: "trở thành nhân vật hàng đầu trong…", def: "To become one of the most important people in a field." },
          { en: "reach the highest level", vi: "đạt tới đỉnh cao", def: "To get to the top of a career or skill." },
          { en: "earn widespread recognition", vi: "được công nhận rộng rãi", def: "To become known and respected by many people." },
          { en: "make a significant contribution to…", vi: "có đóng góp đáng kể cho…", def: "To do something important that helps something develop." } ] } ] },
        { title: "Stage 6", vi: "Về già dạy học trò, để lại di sản lâu dài.", subs: [ { phrases: [
          { en: "set a good example (for sb)", vi: "làm gương tốt", def: "To behave in a way that others should copy." },
          { en: "leave a lasting legacy", vi: "để lại di sản lâu dài", def: "To leave something that continues to influence people for a long time." },
          { en: "inspire future generations", vi: "truyền cảm hứng cho thế hệ sau", def: "To make young people in the future want to do great things." } ] } ],
          note: "Cụm khác trong bài đọc: inspire future generations to chase their dreams." }
      ]
    },
    {
      id: "contribution", nav: "Contribution (Oxford)", type: "notes",
      title: "contribution (n) /ˌkɒn.trɪˈbjuː.ʃən/ – ghi chú Oxford (B2)",
      note: "[countable] a gift or payment that is made to a person or an organization in order to help pay for something. **Synonym: donation**\n• All contributions will be gratefully received.\n• We rely entirely on **voluntary contributions**.\n• **campaign contributions**\n• **contribution to sth**: to **make a substantial contribution to** charity / society"
    },
    {
      id: "framework", nav: "LOOK → ADMIRE", type: "table",
      title: "Speaking framework: LOOK → KNOW → DESCRIBE → JOURNEY → ADMIRE",
      cols: ["Bước", "Câu hỏi", "Kiến thức dùng"],
      rows: [
        ["**1. LOOK** – Appearance", "What does he/she look like?", "Buổi 15: hair & face, build, fashion, body language"],
        ["**2. KNOW** – Relationship", "How do you know him/her?", "Buổi 15: family, friends, idols"],
        ["**3. DESCRIBE** – Personality + Evidence", "What is he/she like? Can you give an example?", "Buổi 15: tính cách + “For example…, so I think…”"],
        ["**4. JOURNEY** – Experiences + Achievements", "What has he/she achieved?", "Buổi 16: Thành tựu, Nỗ lực & thử thách, Life journey"],
        ["**5. ADMIRE** – Reasons", "Why do you admire him/her?", "Buổi 16: Contributions & Influence (cấu trúc “Why should we admire this person?”)"]
      ]
    },
    {
      id: "game", nav: "Game: The Masked Character", type: "table",
      title: "Game: The Masked Character",
      cols: ["Bước", "Cách chơi"],
      rows: [
        ["Step 1", "Each team prepares 3 secret characters."],
        ["Step 2", "For each character, prepare 5 clues: 1 appearance clue • 1 personality clue • 1 career/background clue • 1 achievement/contribution clue • 1 odd one out."],
        ["Step 3", "The opposing team chooses 3 out of 5 clues."],
        ["Step 4", "Each chosen clue must be used to create one relevant question."],
        ["Step 5", "Ask the questions and listen carefully to the answers."],
        ["Step 6", "Guess the character after asking all 3 questions."]
      ]
    }
  ],

  structuresIntro: "Cấu trúc kể hành trình cuộc đời và nói vì sao ngưỡng mộ một người. Dùng cho phần JOURNEY và ADMIRE.",
  structures: [
    // ---- Life journey ----
    { group: "Kể hành trình cuộc đời", en: "When he/she was young, + S + V", usage: "Khi còn trẻ, anh/cô ấy…",
      ex: "When he was young, he was really interested in football.", exs: ["When he was young, he did manual work on a farm."] },
    { group: "Kể hành trình cuộc đời", en: "At the age of + age, he/she + V", usage: "Năm … tuổi, anh/cô ấy…",
      ex: "At the age of 18, she moved abroad to study.", exs: ["At the age of 20, he moved to the city with almost no money."] },
    { group: "Kể hành trình cuộc đời", en: "Despite facing + challenges, he/she + V", usage: "Dù gặp…, anh/cô ấy vẫn…",
      ex: "Despite facing many challenges, he never gave up.", exs: ["Despite facing numerous challenges, he never gave up."] },
    { group: "Kể hành trình cuộc đời", en: "After + V-ing, he/she + V", usage: "Sau khi…, anh/cô ấy… (cùng chủ ngữ)",
      ex: "After graduating from university, she started her own business.", exs: ["After working for other people for ten years, he set up his own company."] },
    { group: "Kể hành trình cuộc đời", en: "Eventually, he/she managed to + V", usage: "Cuối cùng, anh/cô ấy đã làm được…",
      ex: "Eventually, he managed to achieve his dream.", exs: ["He eventually managed to set up his own company."] },
    { group: "Kể hành trình cuộc đời", en: "Since then, he/she has + V3/ed", usage: "Từ đó đến nay, anh/cô ấy đã… (hiện tại hoàn thành)",
      ex: "Since then, he has inspired many young people.", exs: ["Since then, he has created jobs for more than fifty people."] },

    // ---- Why admire ----
    { group: "Vì sao ngưỡng mộ người này?", en: "This person inspires others because…", usage: "Người này truyền cảm hứng cho người khác vì…",
      ex: "This person inspires others because she started from humble beginnings and never gave up." },
    { group: "Vì sao ngưỡng mộ người này?", en: "This person sets a good example by + V-ing…", usage: "Người này làm gương tốt bằng cách…",
      ex: "He sets a good example by staying humble and helping people in need." },
    { group: "Vì sao ngưỡng mộ người này?", en: "This person has a positive influence on…", usage: "Người này có ảnh hưởng tích cực đến…",
      ex: "She has a positive influence on young people who want to build a career in technology." },
    { group: "Vì sao ngưỡng mộ người này?", en: "One thing people can learn from this person is…", usage: "Một điều mọi người có thể học từ người này là…",
      ex: "One thing people can learn from him is that hard work and self-discipline always pay off.", exs: ["One thing people can learn from him is that self-discipline and hard work can really make a difference."] }
  ],

  grammar: [
    {
      title: "Kể hành trình: Despite, After + V-ing, manage to, Since then",
      subtitle: "quá khứ đơn cho hành trình · hiện tại hoàn thành sau “Since then”",
      uses: [
        "Despite / In spite of + V-ing / N – không có “despite of”, không theo sau bằng mệnh đề.",
        "After + V-ing, S + V – hai hành động cùng chủ ngữ.",
        "manage to + V = xoay xở làm được (≠ manage + N = quản lý).",
        "Kể các mốc trong quá khứ dùng quá khứ đơn; “Since then” + have/has + V3."
      ],
      examples: [
        { en: "Despite facing many challenges, he never gave up.", vi: "Dù gặp nhiều thử thách, anh ấy chưa bao giờ bỏ cuộc." },
        { en: "After graduating from university, she started her own business.", vi: "Sau khi tốt nghiệp đại học, cô ấy mở công ty riêng." },
        { en: "Eventually, he managed to achieve his dream.", vi: "Cuối cùng anh ấy đã đạt được ước mơ." },
        { en: "Since then, he has inspired many young people.", vi: "Từ đó đến nay, anh ấy đã truyền cảm hứng cho nhiều người trẻ." }
      ],
      mistakes: [
        { wrong: "Despite he faced many challenges, he never gave up.", right: "Despite facing many challenges, he never gave up.", why: "Despite + V-ing / N." },
        { wrong: "Since then, he inspired many young people.", right: "Since then, he has inspired many young people.", why: "Since then + hiện tại hoàn thành." },
        { wrong: "When I studied in primary school, I won a prize in a Math competition.", right: "When I was in primary school, I won a prize in a Math competition.", why: "when I was in primary school / grade 11." },
        { wrong: "I won a silver medal of a sports competition.", right: "I won a silver medal in a sports competition.", why: "win a prize / a medal in + cuộc thi." }
      ]
    }
  ],
  grammarTip: "Kể theo 5 bước LOOK → KNOW → DESCRIBE → JOURNEY → ADMIRE. Phần JOURNEY dùng quá khứ đơn (When he was young…, At the age of…, Despite facing…, After + V-ing…, Eventually… managed to…), rồi “Since then” + hiện tại hoàn thành.",

  samples: [
    {
      title: "Bài mẫu: Describe a person who has overcome difficulties to succeed",
      en: "I’d like to talk about my uncle, who owns a small furniture company in Ho Chi Minh City. [LOOK] He is in his fifties, with short grey hair and a **warm, genuine smile**. He usually **dresses casually** and **has a calm and relaxed manner**. [KNOW] He is my father’s older brother, so I have known him all my life. [DESCRIBE] He is **the kind of person who** always **stays humble**. For example, he still has lunch with his workers every day, so I think he is very down-to-earth. [JOURNEY] He **started from humble beginnings**. **When he was young**, he **did manual work** on a farm, and **at the age of 20** he moved to the city with almost no money. **Despite facing numerous challenges**, he **never gave up** and often **burnt the midnight oil** to learn carpentry. **After working** for other people for ten years, he **eventually managed to set up his own company**. **Since then**, he **has created** jobs for more than fifty people. [ADMIRE] I admire him because he **sets a good example** for our family. One thing people can learn from him is that **self-discipline** and hard work can really **make a difference**.",
      vi: "Tôi muốn kể về chú tôi, người sở hữu một công ty nội thất nhỏ ở TP.HCM. Chú ngoài năm mươi, tóc ngắn muối tiêu và có nụ cười ấm áp, chân thành. Chú thường ăn mặc thoải mái và có phong thái điềm tĩnh. Chú là anh trai của bố tôi nên tôi biết chú từ nhỏ. Chú là kiểu người luôn khiêm tốn. Ví dụ, chú vẫn ăn trưa cùng công nhân mỗi ngày, nên tôi nghĩ chú rất giản dị. Chú khởi đầu từ hai bàn tay trắng. Khi còn trẻ, chú làm việc tay chân ở nông trại, và năm 20 tuổi chú lên thành phố gần như không có tiền. Dù gặp vô số thử thách, chú chưa bao giờ bỏ cuộc và thường thức khuya học nghề mộc. Sau mười năm làm thuê, cuối cùng chú cũng mở được công ty riêng. Từ đó, chú đã tạo việc làm cho hơn năm mươi người. Tôi ngưỡng mộ chú vì chú là tấm gương tốt cho cả gia đình. Một điều mọi người có thể học từ chú là kỷ luật và sự chăm chỉ thật sự có thể tạo nên khác biệt."
    }
  ],

  practice: [
    { label: "LOOK", text: "He/She is ___, with ___. He/She usually ___ and has ___." },
    { label: "KNOW", text: "He/She is my ___, so I have known him/her ___. / I came across his/her ___." },
    { label: "DESCRIBE", text: "He/She is the kind of person who ___. For example, ___, so I think he/she is ___." },
    { label: "JOURNEY", text: "When he/she was young, ___. At the age of ___, ___. Despite facing ___, he/she ___. After ___ing, he/she eventually managed to ___. Since then, he/she has ___." },
    { label: "ADMIRE", text: "I admire him/her because ___. One thing people can learn from him/her is that ___." }
  ],

  notes: [
    "“When I **was in** primary school / grade 11” – không nói “when I studied in primary school”.",
    "“**win a prize / a medal in** + cuộc thi”: I won a silver medal in a sports competition (không dùng “of”).",
    "“**get** a driving licence” (BrE licence / AmE license) – “have” chỉ trạng thái đang có.",
    "“**believe in** yourself” = tin vào bản thân; “believe sb” = tin lời ai đó.",
    "“an **inspiration**” (danh từ) – không có từ “inspirator”. inspiring (truyền cảm hứng) ≠ inspired (được truyền cảm hứng).",
    "“**the poor** / the rich / the young” = nhóm người, động từ số nhiều, không thêm -s.",
    "“**Despite / In spite of** + V-ing / N”: Despite facing… / In spite of many difficulties… (không có “despite of”, không theo sau bằng mệnh đề).",
    "“**After + V-ing**, S + V”: hai hành động cùng chủ ngữ.",
    "“**manage to + V**” = xoay xở làm được (≠ “manage + N” = quản lý).",
    "“**Since then**, S + **have/has + V3**” – dùng hiện tại hoàn thành.",
    "“**make a contribution to** sth” (to + N/V-ing); “**donate** sth **to** sb”.",
    "“**effort**” trong “with great effort” không đếm được; “make an effort / make efforts to V” đếm được.",
    "“**burn the midnight oil**” – quá khứ: burnt / burned.",
    "“**make ends meet**” – luôn ở số nhiều “ends”."
  ]
});
