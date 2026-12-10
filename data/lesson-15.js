/* Buổi 15 — Describing People P1
   **chữ đậm** = từ/cụm được nhấn mạnh trên lớp */
YOSE.addLesson({
  id: 15,
  title: "Describing People P1",
  titleVi: "Miêu tả một người: ngoại hình – mối quan hệ – tính cách",
  topic: "Miêu tả người",
  summary:
    "Cách miêu tả một người theo dàn ý 5 phần: thông tin cơ bản, ngoại hình (first impression), mối quan hệ, tính cách và lý do ngưỡng mộ. Dùng cho dạng bài “Describe a person you admire”. Cuối trang có bài tập tự chấm.",

  groups: [
    { id: "outline", name: "Dàn ý & thành tựu" },
    { id: "appearance", name: "Ngoại hình – First impression" },
    { id: "relationship", name: "Mối quan hệ" },
    { id: "personality", name: "Tính cách" }
  ],

  vocab: [
    // ---- Dàn ý ----
    { w: "achievement", ipa: "/əˈtʃiːv.mənt/", pos: "noun", group: "outline", vi: "thành tựu; remarkable / outstanding achievement",
      def: "A thing that somebody has done successfully, especially using their own effort and skill.",
      forms: { adj: "achievable", n: "achievement", v: "achieve", adv: null },
      ex: "Winning the national award was a **remarkable achievement** for such a young player.", exVi: "Giành giải quốc gia là một thành tựu đáng nể với một cầu thủ trẻ như vậy." },

    // ---- Ngoại hình ----
    { w: "distinctive", ipa: "/dɪˈstɪŋk.tɪv/", pos: "adj", group: "appearance", vi: "đặc biệt, dễ nhận ra",
      def: "Having a quality or feature that makes something different and easily noticed.",
      forms: { adj: "distinctive", n: "distinction", v: "distinguish", adv: "distinctively" },
      ex: "She has a very **distinctive** hairstyle.", exVi: "Cô ấy có kiểu tóc rất dễ nhận ra." },
    { w: "fringe / bangs", ipa: "/frɪndʒ/ /bæŋz/", pos: "noun", group: "appearance", vi: "tóc mái (BrE / AmE)",
      def: "(BrE / AmE) Hair cut short and straight across the forehead.",
      forms: { adj: null, n: "fringe / bangs", v: null, adv: null },
      ex: "She has long hair with a **fringe**.", exVi: "Cô ấy có tóc dài với tóc mái." },
    { w: "well-defined", ipa: "/ˌwel dɪˈfaɪnd/", pos: "adj", group: "appearance", vi: "rõ nét, rõ ràng",
      def: "Clearly shaped and easy to see.",
      forms: { adj: "well-defined", n: "definition", v: "define", adv: null },
      ex: "He has **well-defined** facial features.", exVi: "Anh ấy có đường nét gương mặt rõ ràng." },
    { w: "expressive", ipa: "/ɪkˈspres.ɪv/", pos: "adj", group: "appearance", vi: "biểu cảm (≠ expressionless)",
      def: "Showing or able to show your thoughts and feelings.",
      forms: { adj: "expressive", n: "expression", v: "express", adv: "expressively" },
      ex: "She has wonderfully **expressive** eyes.", exVi: "Cô ấy có đôi mắt rất biểu cảm." },
    { w: "dimple", ipa: "/ˈdɪm.pəl/", pos: "noun", group: "appearance", vi: "má lúm đồng tiền",
      def: "A small hollow place in the skin, especially in the face.",
      forms: { adj: "dimpled", n: "dimple", v: null, adv: null },
      ex: "She has a **dimple** which appears when she smiles.", exVi: "Cô ấy có má lúm hiện ra khi cười." },
    { w: "birthmark", ipa: "/ˈbɜːθ.mɑːk/", pos: "noun", group: "appearance", vi: "vết bớt",
      def: "A red or brown mark on a person’s skin that has been there since they were born.",
      forms: { adj: null, n: "birthmark", v: null, adv: null },
      ex: "He has a small **birthmark** on his cheek.", exVi: "Anh ấy có một vết bớt nhỏ trên má." },
    { w: "curly", ipa: "/ˈkɜː.li/", pos: "adj", group: "appearance", vi: "xoăn; curly-haired",
      def: "Having a lot of curls or a curved shape.",
      forms: { adj: "curly (curlier – curliest)", n: "curl", v: "curl", adv: null },
      ex: "My mom has naturally **curly** hair.", exVi: "Mẹ tôi có tóc xoăn tự nhiên." },
    { w: "slim / skinny", ipa: "/slɪm/ /ˈskɪn.i/", pos: "adj", group: "appearance", vi: "thon thả (tích cực) / gầy nhom (tiêu cực)",
      def: "Thin in an attractive way / (informal, usually disapproving) very thin in an unattractive way.",
      forms: { adj: "slim / skinny", n: null, v: "slim (down)", adv: null },
      note: "thin [trung tính] – slim [khen] – skinny [chê].",
      ex: "She is **slim**, not **skinny**.", exVi: "Cô ấy thon thả chứ không gầy nhom." },
    { w: "light-skinned", ipa: "/ˌlaɪtˈskɪnd/", pos: "adj", group: "appearance", vi: "da sáng",
      def: "Having light-coloured skin.",
      forms: { adj: "light-skinned", n: "skin", v: null, adv: null },
      note: "She has light skin. = She is light-skinned. Tương tự: brown-skinned, dark-skinned.",
      ex: "She has light skin. = She is **light-skinned**.", exVi: "Cô ấy có làn da sáng." },
    { w: "athletic", ipa: "/æθˈlet.ɪk/", pos: "adj", group: "appearance", vi: "khỏe khoắn, cân đối; an athletic figure / build",
      def: "Physically strong, fit and active.",
      forms: { adj: "athletic", n: "athlete · athletics", v: null, adv: "athletically" },
      ex: "He is tall with an **athletic** build.", exVi: "Anh ấy cao, dáng người khỏe khoắn." },
    { w: "well-dressed", ipa: "/ˌwelˈdrest/", pos: "adj", group: "appearance", vi: "ăn mặc đẹp, chỉn chu",
      def: "Wearing fashionable or expensive clothes.",
      forms: { adj: "well-dressed", n: "dress", v: "dress", adv: null },
      ex: "She was always **well-dressed**.", exVi: "Cô ấy lúc nào cũng ăn mặc chỉn chu." },
    { w: "signature accessory", ipa: "/ˈsɪɡ.nə.tʃər əkˈses.ər.i/", pos: "nphrase", group: "appearance", vi: "phụ kiện đặc trưng",
      def: "An accessory, such as a watch or scarf, that a person often wears and is known for.",
      forms: { adj: null, n: "signature · accessory", v: "sign", adv: null },
      ex: "Her red scarf is her **signature accessory**.", exVi: "Chiếc khăn đỏ là phụ kiện đặc trưng của cô ấy." },
    { w: "posture", ipa: "/ˈpɒs.tʃər/", pos: "noun", group: "appearance", vi: "tư thế, dáng đứng/ngồi; good / poor posture",
      def: "The position in which you hold your body when standing or sitting.",
      forms: { adj: null, n: "posture", v: null, adv: null },
      ex: "Good **posture** is essential when working at the computer.", exVi: "Tư thế đúng rất quan trọng khi làm việc với máy tính." },
    { w: "gesture", ipa: "/ˈdʒes.tʃər/", pos: "noun", group: "appearance", vi: "cử chỉ",
      def: "A movement that you make with your hands, your head or your face to show a particular meaning.",
      forms: { adj: "gestural", n: "gesture", v: "gesture", adv: null },
      ex: "They communicated entirely by **gesture**.", exVi: "Họ giao tiếp hoàn toàn bằng cử chỉ." },
    { w: "give off a positive vibe", ipa: "/ɡɪv ɒf ə ˈpɒz.ə.tɪv vaɪb/", pos: "vphrase", group: "appearance", vi: "toát ra năng lượng tích cực",
      def: "To make other people feel that you are cheerful and pleasant.",
      forms: { adj: "positive", n: "vibe", v: "give off", adv: "positively" },
      ex: "Overall, she **gives off a friendly and positive vibe**.", exVi: "Nhìn chung, cô ấy toát ra năng lượng thân thiện, tích cực." },

    // ---- Mối quan hệ ----
    { w: "take after", ipa: "/teɪk ˈɑːf.tər/", pos: "phrasal", group: "relationship", vi: "giống (bố mẹ, người lớn trong nhà)",
      def: "To look or behave like an older member of your family, especially your mother or father.",
      forms: { adj: null, n: null, v: "take after (took – taken)", adv: null },
      note: "Không dùng bị động, không dùng thì tiếp diễn.",
      ex: "I **take after** my father – we are both calm and patient.", exVi: "Tôi giống bố – cả hai đều điềm tĩnh và kiên nhẫn." },
    { w: "be related to", ipa: "/bi rɪˈleɪ.tɪd tuː/", pos: "vphrase", group: "relationship", vi: "có họ hàng với",
      def: "To be in the same family as someone.",
      forms: { adj: "related", n: "relative · relation", v: "relate", adv: null },
      ex: "Are you **related to** him? – Yes, he’s my cousin.", exVi: "Bạn có họ hàng với anh ấy không? – Có, anh ấy là anh họ tôi." },
    { w: "mutual friend", ipa: "/ˈmjuː.tʃu.əl frend/", pos: "nphrase", group: "relationship", vi: "bạn chung",
      def: "A person who is a friend of both you and someone else.",
      forms: { adj: "mutual", n: "friend", v: null, adv: "mutually" },
      ex: "We met through a **mutual friend**.", exVi: "Chúng tôi quen nhau qua một người bạn chung." },
    { w: "popularity", ipa: "/ˌpɒp.jəˈlær.ə.ti/", pos: "noun", group: "relationship", vi: "sự nổi tiếng, được yêu thích; gain popularity",
      def: "The state of being liked, enjoyed or supported by a large number of people.",
      forms: { adj: "popular", n: "popularity", v: "popularize", adv: "popularly" },
      ex: "Her videos have **gained in popularity** recently.", exVi: "Các video của cô ấy ngày càng được yêu thích." },
    { w: "inspiring", ipa: "/ɪnˈspaɪə.rɪŋ/", pos: "adj", group: "relationship", vi: "truyền cảm hứng (≠ uninspiring)",
      def: "Exciting and encouraging you to do or feel something.",
      forms: { adj: "inspiring · inspired", n: "inspiration", v: "inspire", adv: null },
      ex: "She is an **inspiring** teacher.", exVi: "Cô ấy là một giáo viên truyền cảm hứng." },
    { w: "charity", ipa: "/ˈtʃær.ə.ti/", pos: "noun", group: "relationship", vi: "tổ chức từ thiện; charity work",
      def: "An organization for helping people in need.",
      forms: { adj: "charitable", n: "charity", v: null, adv: "charitably" },
      ex: "The singer does a lot of **charity work**.", exVi: "Ca sĩ đó làm rất nhiều việc từ thiện." },
    { w: "compose", ipa: "/kəmˈpəʊz/", pos: "verb", group: "relationship", vi: "sáng tác (nhạc)",
      def: "To write music.",
      forms: { adj: null, n: "composer · composition", v: "compose", adv: null },
      ex: "He **composes** most of his own songs.", exVi: "Anh ấy tự sáng tác phần lớn bài hát của mình." },
    { w: "hit it off (with sb)", ipa: "/hɪt ɪt ɒf/", pos: "idiom", group: "relationship", vi: "hợp nhau ngay từ đầu",
      def: "(informal) To like someone and become friendly immediately.",
      forms: { adj: null, n: null, v: "hit it off", adv: null },
      ex: "We **hit it off** straight away.", exVi: "Chúng tôi hợp nhau ngay lập tức." },
    { w: "have sth in common (with sb)", ipa: "/hæv ɪn ˈkɒm.ən/", pos: "idiom", group: "relationship", vi: "có điểm chung với ai",
      def: "To have the same interests, ideas, etc. as somebody else.",
      forms: { adj: "common", n: null, v: null, adv: "commonly" },
      note: "≠ have nothing in common with sb.",
      ex: "I **have something in common with** my mother. We both have big eyes.", exVi: "Tôi có điểm chung với mẹ. Cả hai đều có mắt to." },
    { w: "gossip", ipa: "/ˈɡɒs.ɪp/", pos: "verb", group: "relationship", vi: "buôn chuyện, nói xấu",
      def: "To talk about other people’s private lives, often in an unkind way.",
      forms: { adj: "gossipy", n: "gossip", v: "gossip (about)", adv: null },
      ex: "People have been **gossiping about** you.", exVi: "Mọi người đang bàn tán về bạn." },

    // ---- Tính cách ----
    { w: "thoughtful", ipa: "/ˈθɔːt.fəl/", pos: "adj", group: "personality", vi: "chu đáo, biết quan tâm (= considerate, kind)",
      def: "Showing that you think about and care for other people.",
      forms: { adj: "thoughtful", n: "thought · thoughtfulness", v: "think", adv: "thoughtfully" },
      ex: "It was very **thoughtful of you** to send the flowers.", exVi: "Bạn thật chu đáo khi gửi hoa." },
    { w: "go out of your way", ipa: "/ɡəʊ aʊt əv jɔː weɪ/", pos: "idiom", group: "personality", vi: "cố gắng hết sức (vì người khác)",
      def: "To try very hard to do something, especially for someone else.",
      forms: { adj: null, n: "way", v: "go out of your way", adv: null },
      ex: "They really **went out of their way** to make us feel welcome.", exVi: "Họ đã cố gắng hết sức để chúng tôi cảm thấy được chào đón." },
    { w: "soft-spoken", ipa: "/ˌsɒftˈspəʊ.kən/", pos: "adj", group: "personality", vi: "ăn nói nhẹ nhàng",
      def: "Having a gentle, quiet voice.",
      forms: { adj: "soft-spoken", n: null, v: "speak", adv: "softly" },
      ex: "My father is gentle and **soft-spoken**.", exVi: "Bố tôi hiền lành và ăn nói nhẹ nhàng." },
    { w: "reliable", ipa: "/rɪˈlaɪ.ə.bəl/", pos: "adj", group: "personality", vi: "đáng tin cậy",
      def: "That can be trusted to do something well; that you can rely on.",
      forms: { adj: "reliable", n: "reliability", v: "rely (on)", adv: "reliably" },
      ex: "He always keeps his promises, so I think he is **reliable**.", exVi: "Anh ấy luôn giữ lời hứa nên tôi nghĩ anh ấy đáng tin cậy." },
    { w: "impulsive", ipa: "/ɪmˈpʌl.sɪv/", pos: "adj", group: "personality", vi: "bốc đồng (= rash)",
      def: "Acting suddenly without thinking carefully about what might happen because of what you are doing.",
      forms: { adj: "impulsive", n: "impulse", v: null, adv: "impulsively" },
      ex: "She avoids making **impulsive** purchases.", exVi: "Cô ấy tránh mua sắm bốc đồng." },
    { w: "work ethic", ipa: "/ˈwɜːk ˌeθ.ɪk/", pos: "nphrase", group: "personality", vi: "đạo đức, tinh thần làm việc",
      def: "The belief that hard work is good and important.",
      forms: { adj: "ethical", n: "ethic · ethics", v: null, adv: "ethically" },
      ex: "My manager has a strong **work ethic**.", exVi: "Quản lý của tôi có tinh thần làm việc rất cao." },
    { w: "comfort zone", ipa: "/ˈkʌm.fət ˌzəʊn/", pos: "nphrase", group: "personality", vi: "vùng an toàn",
      def: "A situation in which you feel comfortable and do not have to try very hard.",
      forms: { adj: "comfortable", n: "comfort", v: "comfort", adv: "comfortably" },
      note: "step out of my comfort zone = try things I have never tried before.",
      ex: "She often **steps out of her comfort zone** to try new things.", exVi: "Cô ấy thường bước ra khỏi vùng an toàn để thử điều mới." },
    { w: "versatile", ipa: "/ˈvɜː.sə.taɪl/", pos: "adj", group: "personality", vi: "đa năng, đa tài",
      def: "(of a person) Able to do many different things.",
      forms: { adj: "versatile", n: "versatility", v: null, adv: null },
      ex: "He’s a **versatile** actor who has played a wide variety of parts.", exVi: "Anh ấy là diễn viên đa năng, đã đóng rất nhiều vai." },
    { w: "quick-witted", ipa: "/ˌkwɪkˈwɪt.ɪd/", pos: "adj", group: "personality", vi: "nhanh trí, ứng biến nhanh",
      def: "Able to think quickly and give clever, funny answers.",
      forms: { adj: "quick-witted", n: "wit", v: null, adv: "wittily" },
      ex: "The host is **quick-witted** and always comes up with funny responses.", exVi: "Người dẫn chương trình rất nhanh trí, luôn có câu đáp vui." },
    { w: "collaborative", ipa: "/kəˈlæb.ər.ə.tɪv/", pos: "adj", group: "personality", vi: "mang tính hợp tác",
      def: "Involving, or done by, several people or groups working together.",
      forms: { adj: "collaborative", n: "collaboration", v: "collaborate", adv: "collaboratively" },
      ex: "This was a **collaborative** project between two teams.", exVi: "Đây là dự án hợp tác giữa hai nhóm." }
  ],

  sections: [
    {
      id: "outline", nav: "Dàn ý", type: "table",
      title: "Dàn ý miêu tả một người",
      intro: "Dùng cho dạng bài “Describe a person you admire”.",
      cols: ["Phần", "Nội dung"],
      rows: [
        ["**1. Basic information**", "Name, age, job, career path"],
        ["**2. Appearance**", "First impression – What does this person look like?\n(hair & face, build, fashion, body language)"],
        ["**3. Relationship**", "How do you know this person?\n(family member / friend / idol)"],
        ["**4. Personality**", "What is this person really like?"],
        ["**5. Why (achievement)**", "Why do you admire this person? What has he/she achieved?"]
      ]
    },
    {
      id: "appearance", nav: "Ngoại hình", type: "phrasebank",
      title: "First impression – What does this person look like?",
      categories: [
        { title: "Hair & Face", vi: "Tóc & gương mặt", subs: [ { phrases: [
          { en: "have a distinctive hairstyle", vi: "có kiểu tóc đặc biệt, dễ nhận ra", def: "To have a hairstyle that is unusual and easy to notice." },
          { en: "have naturally curly hair", vi: "có tóc xoăn tự nhiên", def: "To have hair that is curly without styling." },
          { en: "have a fringe / bangs", vi: "để tóc mái", def: "To have hair cut short and straight across the forehead." },
          { en: "have well-defined facial features", vi: "có đường nét gương mặt rõ ràng", def: "To have a face with clear, strong shapes (eyes, nose, jaw)." },
          { en: "have expressive eyes", vi: "có đôi mắt biết nói", def: "To have eyes that clearly show feelings." },
          { en: "have a warm, genuine smile / a bright smile", vi: "có nụ cười ấm áp, chân thành / rạng rỡ", def: "To smile in a kind, friendly and sincere way." },
          { en: "have dimples", vi: "có má lúm đồng tiền", def: "To have small hollows in the cheeks, especially when smiling." },
          { en: "have a noticeable birthmark", vi: "có vết bớt dễ nhận thấy", def: "To have a mark on the skin since birth that people can easily see." } ] } ] },
        { title: "Fashion & Personal Style", vi: "Thời trang & phong cách", subs: [ { phrases: [
          { en: "have a unique sense of style", vi: "có gu thời trang riêng", def: "To dress in a way that is special and different from others." },
          { en: "dress casually / formally", vi: "ăn mặc thoải mái / trang trọng", def: "To wear relaxed, everyday clothes / smart, formal clothes." },
          { en: "prefer simple and comfortable outfits", vi: "thích trang phục đơn giản, thoải mái", def: "To like clothes that are plain and easy to wear." },
          { en: "be well-dressed", vi: "ăn mặc đẹp, chỉn chu", def: "To wear fashionable or expensive clothes." },
          { en: "wear a signature accessory", vi: "đeo một phụ kiện đặc trưng", def: "To often wear one accessory that people remember you for." },
          { en: "pay attention to small details", vi: "chú ý đến từng chi tiết nhỏ", def: "To notice and care about small things, e.g. in your clothes." } ] } ],
          note: "Ghi chú trên lớp: Yes → I usually wear a T-shirt and **baggy jeans** (quần jean ống rộng)." },
        { title: "Body Language", vi: "Ngôn ngữ cơ thể & giọng nói", subs: [ { phrases: [
          { en: "have a confident posture", vi: "có dáng đứng tự tin", def: "To stand or sit in a way that shows confidence." },
          { en: "walk with confidence", vi: "bước đi tự tin", def: "To walk in a way that shows you feel sure of yourself." },
          { en: "have a friendly expression", vi: "có vẻ mặt thân thiện", def: "To have a face that looks kind and welcoming." },
          { en: "make eye contact", vi: "giao tiếp bằng mắt", def: "To look directly into someone’s eyes when talking." },
          { en: "have a calm and relaxed manner", vi: "có phong thái điềm tĩnh, thư thái", def: "To behave in a calm, relaxed way." },
          { en: "give off a positive vibe", vi: "toát ra năng lượng tích cực", def: "To make others feel that you are cheerful and pleasant." },
          { en: "have a memorable voice", vi: "có giọng nói dễ nhớ", def: "To have a voice that people remember." },
          { en: "sound warm and friendly", vi: "giọng nghe ấm áp, thân thiện", def: "To speak in a way that feels kind and welcoming." } ] } ] }
      ]
    },
    {
      id: "build", nav: "Dáng người & kiểu tóc", type: "table",
      title: "Build, skin & hairstyles – ghi chú trên lớp",
      cols: ["Từ", "Ghi chú trên lớp"],
      rows: [
        ["**tall / handsome / tall and thin**", "Dùng 2 tính từ để miêu tả: tall and handsome, tall and thin."],
        ["**thin – slim – skinny**", "thin [trung tính] – **slim** [tích cực, thon thả] – **skinny** [tiêu cực, ốm nhom]."],
        ["**athletic**", "khỏe khoắn, cân đối: an athletic figure / build."],
        ["**light skin** (n) → **light-skinned** (adj)", "She has light skin. = She is light-skinned (-ed đọc /d/).\nTương tự: brown-skinned, dark-skinned."],
        ["**Hairstyles**", "plait / braid (tóc tết) • bun (búi tóc) • pigtails / braids (tết hai bên) • bunches (buộc hai bên) • ponytail (đuôi ngựa) • fringe / bangs (tóc mái) • parting / part (đường rẽ ngôi)."],
        ["**wear one’s hair in + style**", "She usually wears her hair in braids / a ponytail."]
      ]
    },
    {
      id: "impressions", nav: "Activity: First impressions", type: "notes",
      title: "Đoạn mẫu trên lớp & Activity: My first impressions of 3 classmates",
      passageTitle: "Đoạn mẫu trên lớp",
      passage: "The first thing I noticed about her was her warm smile and expressive eyes. She also has a unique sense of style and is usually seen wearing simple but fashionable clothes. Overall, she gives off a friendly and positive vibe.",
      note: "**Activity:** chọn 3 bạn cùng lớp, mỗi bạn nói 1 câu dùng 1 collocation của bài + 1 lý do ngắn. Không dùng từ cơ bản như nice, friendly, beautiful, handsome.\n**Khung câu:**\n• When I first met [Name], I thought they [collocation] because [reason].\n• My first impression of [Name] was that they [collocation] because [reason]."
    },
    {
      id: "relationships", nav: "Mối quan hệ", type: "phrasebank",
      title: "Relationships – How do you know this person?",
      categories: [
        { title: "Family members", vi: "Người thân trong gia đình", subs: [ { phrases: [
          { en: "be a close family member", vi: "là người thân trong gia đình" },
          { en: "be related to someone", vi: "có họ hàng với ai" },
          { en: "grow up together", vi: "lớn lên cùng nhau" },
          { en: "share the same interests", vi: "có cùng sở thích" },
          { en: "have similar personalities", vi: "có tính cách giống nhau" },
          { en: "look like someone", vi: "trông giống ai" },
          { en: "take after someone", vi: "giống (bố/mẹ) về ngoại hình hoặc tính cách" },
          { en: "spend most of my childhood with someone", vi: "dành phần lớn tuổi thơ bên ai" } ] } ],
          note: "**Ghi chú trên lớp – Family:** have a good relationship • the leader / homemaker in my house • take after • take care of = look after • make video calls • catch up with • feel exhausted after work • pleasant and kind.\n**Have something in common (with sb):** I have something in common with my mother. We both have big eyes. • I have nothing in common with…\nVí dụ trên lớp: brown skin, brown eyes, naturally curly hair, beautiful eyebrows, light skin, double eyelids, wavy hair, good communication skills, a calm and relaxed manner." },
        { title: "Friends", vi: "Bạn bè", subs: [ { phrases: [
          { en: "meet someone at school", vi: "gặp ai ở trường" },
          { en: "have known someone for years", vi: "quen ai nhiều năm" },
          { en: "become close over time", vi: "thân dần theo thời gian" },
          { en: "share memorable experiences", vi: "có những trải nghiệm đáng nhớ cùng nhau" },
          { en: "stay in touch", vi: "giữ liên lạc" },
          { en: "have mutual friends", vi: "có bạn chung" } ] } ] },
        { title: "Idols / Celebrities / Public figures", vi: "Thần tượng / người nổi tiếng", subs: [ { phrases: [
          { en: "come across someone’s videos", vi: "tình cờ xem video của ai" },
          { en: "follow someone’s career", vi: "theo dõi sự nghiệp của ai" },
          { en: "watch someone’s performances", vi: "xem các buổi biểu diễn của ai" },
          { en: "be introduced to someone through a friend", vi: "được bạn giới thiệu" },
          { en: "gain popularity online", vi: "nổi tiếng trên mạng" },
          { en: "follow someone on social media", vi: "theo dõi ai trên mạng xã hội" } ] } ],
          note: "**Ghi chú trên lớp – Idols:** through musical performances • famous for their talent / well-dressed • a football match • be impressed by their signature skills • charity work • good manners (with fans / family) • come across • inspiring – inspire • be impressed by her mindset in daily life / study • through her videos • change your mind (past – now)." }
      ]
    },
    {
      id: "findsomeone", nav: "Game: Find someone who", type: "table",
      title: "Game: Find someone who…",
      intro: "Cách chơi: hỏi “Do you…?” theo gợi ý → nếu YES, hỏi thêm (Who? When? Why?) và ghi tên → cố tìm bạn khác nhau cho mỗi ô.",
      cols: ["Find someone who…", "Follow-up question"],
      rows: [
        ["1. …has a close family member they look like.", "Who do you look like?"],
        ["2. …grew up together with a cousin or neighbour.", "What did you play together?"],
        ["3. …takes after their mom or dad in personality.", "How are you similar?"],
        ["4. …spent most of their childhood with their grandparents.", "What is your favourite memory with them?"],
        ["5. …has known their best friend for over 5 years.", "Where did you meet?"],
        ["6. …met a close friend at school and still stays in touch.", "How often do you talk?"],
        ["7. …became close over time with someone they didn’t like.", "Why didn’t you like them at first?"],
        ["8. …shares the same interests with a sibling or friend.", "What hobbies do you share?"],
        ["9. …came across someone’s videos recently and became a fan.", "Who is it?"],
        ["10. …follows a singer’s or actor’s career closely.", "What is your favourite work of theirs?"],
        ["11. …was introduced to a good friend through another friend.", "Who introduced you?"],
        ["12. …follows a creator who gained popularity online this year.", "How did you discover them?"]
      ],
      note: "**Useful phrases:**\n• Asking: “Do you [collocation]?” → “Do you have a close family member you look like?”\n• Follow-up: “Who do you look like?”\n• Reporting: “I found out that [Name] [collocation] because…”"
    },
    {
      id: "personality", nav: "Tính cách", type: "phrasebank",
      title: "Personality – What is this person really like?",
      categories: [
        { title: "Thoughtful", vi: "Chu đáo", subs: [ { phrases: [
          { en: "pay attention to other people’s feelings", vi: "quan tâm đến cảm xúc người khác" },
          { en: "remember important occasions", vi: "nhớ những dịp quan trọng" },
          { en: "go out of one’s way to help others", vi: "cố gắng hết sức để giúp người khác" } ] } ] },
        { title: "Gentle & soft-spoken", vi: "Hiền hòa, ăn nói nhẹ nhàng", subs: [ { phrases: [
          { en: "be a man of few words", vi: "là người ít nói" },
          { en: "have a calm and gentle nature", vi: "có bản tính điềm đạm, hiền hòa" } ] } ] },
        { title: "Reliable & responsible", vi: "Đáng tin cậy, có trách nhiệm", subs: [ { phrases: [
          { en: "keep one’s promises", vi: "giữ lời hứa" },
          { en: "take responsibility for something", vi: "chịu trách nhiệm về việc gì" },
          { en: "be there for someone", vi: "luôn ở bên khi ai cần" } ] } ] },
        { title: "Disciplined & strategic", vi: "Kỷ luật, có chiến lược", subs: [ { phrases: [
          { en: "have a disciplined mindset", vi: "có tư duy kỷ luật" },
          { en: "stick to one’s principles", vi: "giữ vững nguyên tắc" },
          { en: "develop a long-term investment strategy", vi: "xây dựng chiến lược đầu tư dài hạn" },
          { en: "avoid making impulsive purchases", vi: "tránh mua sắm bốc đồng" } ] } ] },
        { title: "Hard-working", vi: "Chăm chỉ", subs: [ { phrases: [
          { en: "put a lot of effort into something", vi: "dồn nhiều công sức vào việc gì" },
          { en: "stay focused on one’s goals", vi: "tập trung vào mục tiêu" },
          { en: "be willing to learn new things", vi: "sẵn sàng học điều mới" },
          { en: "have a strong work ethic", vi: "có đạo đức làm việc tốt" } ] } ] },
        { title: "Ambitious & independent", vi: "Tham vọng, độc lập", subs: [ { phrases: [
          { en: "step out of one’s comfort zone", vi: "bước ra khỏi vùng an toàn" },
          { en: "take on multiple part-time jobs", vi: "nhận làm nhiều việc bán thời gian" },
          { en: "gain hands-on experience", vi: "tích lũy kinh nghiệm thực tế" } ] } ],
          note: "Ghi chú trên lớp: step out of my comfort zone = try things I have never tried before • **take on** (nhận làm) • **hands-on** = practical." },
        { title: "Humorous, quick-witted & versatile", vi: "Hài hước, nhanh trí, đa tài", subs: [ { phrases: [
          { en: "have a good sense of humour", vi: "có khiếu hài hước" },
          { en: "think on one’s feet", vi: "phản ứng nhanh" },
          { en: "come up with funny responses", vi: "nghĩ ra những câu đáp vui" },
          { en: "make people burst into laughter", vi: "khiến mọi người bật cười" },
          { en: "have excellent communication skills", vi: "giao tiếp rất tốt" },
          { en: "entertain a large audience", vi: "giải trí cho đông khán giả" },
          { en: "build a career in entertainment", vi: "xây dựng sự nghiệp trong ngành giải trí" } ] } ] }
      ]
    }
  ],

  structuresIntro: "Cấu trúc miêu tả ấn tượng đầu tiên và tính cách. Dùng cho Speaking và Writing.",
  structures: [
    // ---- First impression ----
    { group: "Miêu tả ấn tượng đầu tiên", en: "The first thing I noticed (about him/her) was…", usage: "Điều đầu tiên tôi để ý (ở anh/cô ấy) là…",
      ex: "The first thing I noticed about her was her warm smile and expressive eyes.", exs: ["The first thing I noticed about him was his confident posture and warm, genuine smile."] },
    { group: "Miêu tả ấn tượng đầu tiên", en: "What makes him/her stand out is…", usage: "Điều làm anh/cô ấy nổi bật là…",
      ex: "What makes him stand out is his distinctive hairstyle." },
    { group: "Miêu tả ấn tượng đầu tiên", en: "One thing I really like about his/her appearance is…", usage: "Một điều tôi rất thích ở ngoại hình của anh/cô ấy là…",
      ex: "One thing I really like about her appearance is her dimples." },
    { group: "Miêu tả ấn tượng đầu tiên", en: "He/She is usually seen wearing…", usage: "Anh/cô ấy thường được thấy mặc…",
      ex: "She is usually seen wearing simple but fashionable clothes." },
    { group: "Miêu tả ấn tượng đầu tiên", en: "He/She has a very distinctive…", usage: "Anh/cô ấy có… rất đặc biệt, dễ nhận ra",
      ex: "He has a very distinctive voice.", exs: ["She has a very distinctive hairstyle."] },

    // ---- Personality ----
    { group: "Miêu tả tính cách", en: "He/She is … because + S + V", usage: "Anh/cô ấy… vì… (nêu tính cách + lý do)",
      ex: "She is friendly because she always talks to new classmates." },
    { group: "Miêu tả tính cách", en: "He/She is the kind of person who + V…", usage: "Anh/cô ấy là kiểu người… (động từ chia theo he/she)",
      ex: "He is the kind of person who always helps his friends.", exs: ["He is the kind of person who always goes out of his way to help others."] },
    { group: "Miêu tả tính cách", en: "He/She often + V…, which shows that + S + V…", usage: "Anh/cô ấy thường…, điều đó cho thấy…",
      ex: "She often helps her classmates, which shows that she is thoughtful." },
    { group: "Miêu tả tính cách", en: "For example, he/she + V…, so I think he/she is…", usage: "Ví dụ, anh/cô ấy…, nên tôi nghĩ anh/cô ấy…",
      ex: "For example, he always keeps his promises, so I think he is reliable.", exs: ["For example, she always keeps her promises, so I think she is reliable."] }
  ],

  grammar: [
    {
      title: "Miêu tả người: have hay be? look like hay take after?",
      subtitle: "have + N · be + adj · look like / take after · the kind of person who + V(s)",
      uses: [
        "have + danh từ (light skin, dimples, curly hair) ≠ be + tính từ (light-skinned, slim, athletic).",
        "look like sb = giống về ngoại hình; take after sb = giống bố mẹ / người lớn trong nhà về ngoại hình hoặc tính cách (không dùng tiếp diễn).",
        "the kind of person who + V: động từ chia theo “the kind of person” (số ít) → helps, keeps.",
        "The first thing I noticed… was… – chủ ngữ là “the first thing” nên dùng “was”."
      ],
      examples: [
        { en: "She has light skin. = She is light-skinned.", vi: "Cô ấy có làn da sáng." },
        { en: "He is tall with an athletic build.", vi: "Anh ấy cao, dáng người khỏe khoắn." },
        { en: "I take after my father – we are both calm and patient.", vi: "Tôi giống bố – cả hai đều điềm tĩnh và kiên nhẫn." },
        { en: "She is the kind of person who always helps others.", vi: "Cô ấy là kiểu người luôn giúp đỡ người khác." },
        { en: "The first thing I noticed about her was her dimples.", vi: "Điều đầu tiên tôi để ý ở cô ấy là má lúm đồng tiền." }
      ],
      mistakes: [
        { wrong: "She has light-skinned and long curly hair.", right: "She has light skin and long curly hair.", why: "have + danh từ; be + tính từ." },
        { wrong: "I am taking after my mother in personality.", right: "I take after my mother in personality.", why: "take after không dùng tiếp diễn." },
        { wrong: "He is the kind of person who always help others.", right: "He is the kind of person who always helps others.", why: "“who” thay cho “the kind of person” số ít." },
        { wrong: "The first thing I noticed about her were her dimples.", right: "The first thing I noticed about her was her dimples.", why: "Chủ ngữ “The first thing” số ít." }
      ]
    }
  ],
  grammarTip: "Miêu tả theo 5 phần: Basic information → Appearance (The first thing I noticed…) → Relationship → Personality (the kind of person who… / For example…, so I think…) → Why I admire him/her.",

  samples: [
    {
      title: "Bài mẫu: Describe a person you admire",
      en: "[Basic information] I’d like to talk about my older cousin, Minh, who is 32 years old and works as a software engineer at an international company. [Appearance] The first thing I noticed about him was his **confident posture** and **warm, genuine smile**. He is tall with an **athletic build** and **well-defined facial features**. He usually **dresses casually** and **prefers simple and comfortable outfits**, but his **signature accessory** is a black watch. [Relationship] He **is related to** me on my mother’s side, and we **grew up together** in the same neighbourhood. [Personality] He is **the kind of person who** always **goes out of his way** to help others. For example, he always **keeps his promises**, so I think he is very **reliable**. He also **has a strong work ethic** and **stays focused on his goals**. [Why] I admire him because he **stepped out of his comfort zone**, moved abroad alone and built a successful career. Overall, he **gives off a positive vibe**, and he is a real inspiration to me.",
      vi: "Tôi muốn kể về anh họ tôi, Minh, 32 tuổi, làm kỹ sư phần mềm ở một công ty quốc tế. Điều đầu tiên tôi để ý ở anh là dáng đứng tự tin và nụ cười ấm áp, chân thành. Anh cao, dáng người khỏe khoắn và đường nét gương mặt rõ ràng. Anh thường ăn mặc thoải mái, thích trang phục đơn giản, nhưng phụ kiện đặc trưng là chiếc đồng hồ đen. Anh là họ hàng bên ngoại, và chúng tôi lớn lên cùng nhau trong một khu phố. Anh là kiểu người luôn cố gắng hết sức để giúp người khác. Ví dụ, anh luôn giữ lời hứa nên tôi nghĩ anh rất đáng tin. Anh cũng có tinh thần làm việc cao và luôn tập trung vào mục tiêu. Tôi ngưỡng mộ anh vì anh đã bước ra khỏi vùng an toàn, một mình ra nước ngoài và xây dựng sự nghiệp thành công. Nhìn chung, anh toát ra năng lượng tích cực và là nguồn cảm hứng thực sự với tôi."
    }
  ],

  practice: [
    { label: "Basic information", text: "I’d like to talk about ___, who is ___ years old and works as ___." },
    { label: "Appearance", text: "The first thing I noticed about him/her was ___. He/She has ___ and is usually seen wearing ___." },
    { label: "Relationship", text: "He/She is my ___. We ___ (grew up together / met at school / I came across his/her videos…)." },
    { label: "Personality", text: "He/She is the kind of person who ___. For example, ___, so I think he/she is ___." },
    { label: "Why", text: "I admire him/her because ___. Overall, he/she gives off ___." }
  ],

  notes: [
    "**thin** (trung tính) – **slim** (khen) – **skinny** (chê). Khi khen ai gầy, dùng “slim”.",
    "“She **has** light skin” = “She **is** light-skinned” – tính từ ghép “-skinned” đọc /d/.",
    "“**Wear** one’s hair **in** + kiểu tóc”: She wears her hair in a ponytail.",
    "“**Take after** sb” không dùng bị động và không dùng thì tiếp diễn: I take after my mom (không nói “I am taking after”).",
    "“**Look like** sb” = giống về ngoại hình; “**take after** sb” = giống bố mẹ về ngoại hình hoặc tính cách.",
    "“**Have** something **in common with** sb” / “have nothing in common with sb”.",
    "“**Hit it off** (with sb)” là văn nói thân mật.",
    "“The first thing I **noticed about** her **was**…” – chủ ngữ là “the first thing” nên động từ số ít “was”.",
    "“He/She is the kind of person **who** + V (chia theo he/she)”: She is the kind of person who always helps others.",
    "“…, **which shows that** + S + V” – dùng “which” để nối, giải thích bằng chứng.",
    "“**Inspiring**” (truyền cảm hứng – người/vật) ≠ “**inspired**” (được truyền cảm hứng – cảm xúc của người).",
    "“It is thoughtful **of** sb **to** V”: It was thoughtful of you to remember my birthday.",
    "Ghi chú “good manner” → “**good manners**” (số nhiều); “change your minds” → “**change your mind**”; “catch up with sb” = gặp và hỏi thăm.",
    "Tránh từ quá cơ bản (nice, friendly, beautiful, handsome); dùng collocation của bài: have expressive eyes, give off a positive vibe…"
  ]
});
