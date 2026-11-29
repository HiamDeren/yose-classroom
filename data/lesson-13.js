/* Buổi 13 — The Environment
   **chữ đậm** = từ/cụm được nhấn mạnh trên lớp */
YOSE.addLesson({
  id: 13,
  title: "The Environment",
  titleVi: "Môi trường: nguyên nhân – hậu quả – giải pháp",
  topic: "Môi trường",
  summary:
    "Môi trường tự nhiên, các vấn đề môi trường và cách bảo vệ môi trường. Trọng tâm là chuỗi Cause → Effect → Solution cho từng vấn đề cùng 27 cấu trúc dùng cho Speaking và Writing. Cuối trang có bài tập tự chấm.",

  warmup: {
    q: "What is the environmental problem?",
    a: "Xếp các hình vào hai cột **How good – how bad** → gọi tên vấn đề môi trường → nói nguyên nhân, hậu quả và giải pháp.",
    vi: "Trò chơi [baamboozle.com/game/823650](https://www.baamboozle.com/game/823650). Danh sách các vấn đề môi trường trong trò chơi nằm ở mục **Vấn đề môi trường** bên dưới."
  },

  groups: [
    { id: "general", name: "Từ chung về môi trường" },
    { id: "system", name: "Cause – Problem – Effect – Solution" },
    { id: "cause", name: "Nguyên nhân (ghi chú trên lớp)" },
    { id: "solution", name: "Hậu quả & Giải pháp" }
  ],

  vocab: [
    // ---- Từ chung ----
    { w: "environmental", ipa: "/ɪnˌvaɪ.rənˈmen.təl/", pos: "adj", group: "general", vi: "thuộc về môi trường (thường đứng trước danh từ)",
      def: "Relating to the natural conditions in which people, animals and plants live; relating to the environment.",
      forms: { adj: "environmental", n: "environment · environmentalist", v: null, adv: "environmentally" },
      ex: "We studied the **environmental** impact of pollution.", exVi: "Chúng tôi tìm hiểu tác động của ô nhiễm đến môi trường." },
    { w: "pollution", ipa: "/pəˈluː.ʃən/", pos: "noun", group: "general", vi: "sự ô nhiễm",
      def: "The process of making air, water or land dirty and harmful; the substances that cause this.",
      forms: { adj: "polluted · polluting", n: "pollution · pollutant", v: "pollute", adv: null },
      ex: "Heavy traffic causes air **pollution** in big cities.", exVi: "Giao thông đông đúc gây ô nhiễm không khí ở các thành phố lớn." },

    // ---- Cause – Problem – Effect – Solution ----
    { w: "exhaust fumes", ipa: "/ɪɡˈzɔːst fjuːmz/", pos: "nphrase", group: "system", vi: "khí thải xe cộ",
      def: "Waste gases that come out of a vehicle’s engine.",
      forms: { adj: null, n: "exhaust · fumes", v: "exhaust", adv: null },
      ex: "Heavy traffic and **exhaust fumes** cause poor air quality.", exVi: "Giao thông đông và khí thải xe gây ra chất lượng không khí kém." },
    { w: "respiratory", ipa: "/rɪˈspɪr.ə.tər.i/", pos: "adj", group: "system", vi: "thuộc hô hấp; respiratory problems / system",
      def: "Relating to breathing or the organs used for breathing (lungs, nose, throat).",
      forms: { adj: "respiratory", n: "respiration", v: "respire", adv: null },
      ex: "Air pollution can cause **respiratory problems**.", exVi: "Ô nhiễm không khí có thể gây bệnh đường hô hấp." },
    { w: "carbon emissions", ipa: "/ˈkɑː.bən iˈmɪʃ.ənz/", pos: "nphrase", group: "system", vi: "khí thải carbon",
      def: "Carbon dioxide and other gases released into the air, mainly from burning fuels.",
      forms: { adj: null, n: "emission", v: "emit", adv: null },
      ex: "Using public transport helps reduce **carbon emissions**.", exVi: "Đi phương tiện công cộng giúp giảm khí thải carbon." },
    { w: "contaminated", ipa: "/kənˈtæm.ɪ.neɪ.tɪd/", pos: "adj", group: "system", vi: "bị nhiễm bẩn",
      def: "Made dirty or harmful by adding a dangerous substance.",
      forms: { adj: "contaminated", n: "contamination", v: "contaminate", adv: null },
      ex: "Industrial waste makes river water **contaminated**.", exVi: "Chất thải công nghiệp làm nước sông bị nhiễm bẩn." },
    { w: "aquatic", ipa: "/əˈkwæt.ɪk/", pos: "adj", group: "system", vi: "sống dưới nước",
      def: "Living or growing in water.",
      forms: { adj: "aquatic", n: null, v: null, adv: null },
      ex: "Water pollution harms **aquatic** animals.", exVi: "Ô nhiễm nước gây hại cho động vật thủy sinh." },
    { w: "wastewater", ipa: "/ˈweɪstˌwɔː.tər/", pos: "noun", group: "system", vi: "nước thải",
      def: "Water that has been used in homes or factories and contains waste.",
      forms: { adj: null, n: "wastewater", v: null, adv: null },
      ex: "Factories must **treat wastewater** before discharging it.", exVi: "Nhà máy phải xử lý nước thải trước khi xả ra ngoài." },
    { w: "single-use", ipa: "/ˌsɪŋ.ɡəlˈjuːs/", pos: "adj", group: "system", vi: "dùng một lần",
      def: "Made to be used only once and then thrown away.",
      forms: { adj: "single-use", n: null, v: null, adv: null },
      ex: "We should avoid **single-use** plastic straws.", exVi: "Chúng ta nên tránh ống hút nhựa dùng một lần." },
    { w: "marine", ipa: "/məˈriːn/", pos: "adj", group: "system", vi: "thuộc về biển; marine life = sinh vật biển",
      def: "Connected with the sea or the creatures and plants that live in it.",
      forms: { adj: "marine", n: null, v: null, adv: null },
      ex: "Plastic waste harms **marine life**.", exVi: "Rác thải nhựa gây hại cho sinh vật biển." },
    { w: "ecosystem", ipa: "/ˈiː.kəʊˌsɪs.təm/", pos: "noun", group: "system", vi: "hệ sinh thái",
      def: "All the living things in an area and the way they affect each other and the environment.",
      forms: { adj: "ecological", n: "ecosystem · ecology", v: null, adv: "ecologically" },
      ex: "Plastic pollution can damage marine **ecosystems**.", exVi: "Ô nhiễm nhựa có thể phá hủy hệ sinh thái biển." },
    { w: "reusable", ipa: "/ˌriːˈjuː.zə.bəl/", pos: "adj", group: "system", vi: "tái sử dụng được",
      def: "Able to be used more than once.",
      forms: { adj: "reusable", n: "reuse", v: "reuse", adv: null },
      note: "≠ renewable (tái tạo, như năng lượng gió, mặt trời).",
      ex: "Bring **reusable bags** when you go shopping.", exVi: "Hãy mang túi tái sử dụng khi đi mua sắm." },
    { w: "fossil fuels", ipa: "/ˈfɒs.əl ˌfjuː.əlz/", pos: "nphrase", group: "system", vi: "nhiên liệu hóa thạch",
      def: "Fuels such as coal, oil and gas that were formed underground from plants and animals that lived millions of years ago.",
      forms: { adj: null, n: "fossil · fuel", v: "fuel", adv: null },
      ex: "**Burning fossil fuels** releases greenhouse gases.", exVi: "Đốt nhiên liệu hóa thạch thải ra khí nhà kính." },
    { w: "greenhouse gases", ipa: "/ˈɡriːn.haʊs ˌɡæs.ɪz/", pos: "nphrase", group: "system", vi: "khí nhà kính; greenhouse effect = hiệu ứng nhà kính",
      def: "Gases, especially carbon dioxide, that trap heat in the atmosphere and cause global warming.",
      forms: { adj: null, n: "greenhouse · gas", v: null, adv: null },
      ex: "More **greenhouse gases** lead to rising global temperatures.", exVi: "Nhiều khí nhà kính hơn làm nhiệt độ toàn cầu tăng." },
    { w: "ice caps", ipa: "/ˈaɪs ˌkæps/", pos: "nphrase", group: "system", vi: "chỏm băng",
      def: "Thick layers of ice that permanently cover areas of land, especially near the North and South Poles.",
      forms: { adj: "icy", n: "ice · cap", v: "ice", adv: null },
      ex: "Global warming causes **melting ice caps**.", exVi: "Sự nóng lên toàn cầu làm các chỏm băng tan chảy." },
    { w: "renewable", ipa: "/rɪˈnjuː.ə.bəl/", pos: "adj", group: "system", vi: "tái tạo được; renewable energy (wind, solar power)",
      def: "(of energy and natural resources) Replaced naturally or controlled carefully, so it can be used without the risk of using it all up.",
      forms: { adj: "renewable", n: "renewal", v: "renew", adv: null },
      ex: "We should switch to **renewable energy** such as wind and solar power.", exVi: "Chúng ta nên chuyển sang năng lượng tái tạo như gió và mặt trời." },
    { w: "deforestation", ipa: "/diːˌfɒr.ɪˈsteɪ.ʃən/", pos: "noun", group: "system", vi: "nạn phá rừng (không đếm được)",
      def: "The act of cutting down or burning the trees in an area.",
      forms: { adj: "deforested", n: "deforestation · forest", v: "deforest", adv: null },
      ex: "Land erosion is caused by widespread **deforestation**.", exVi: "Xói mòn đất là do nạn phá rừng lan rộng." },
    { w: "habitat", ipa: "/ˈhæb.ɪ.tæt/", pos: "noun", group: "system", vi: "môi trường sống; natural habitat, habitat loss",
      def: "The place where a particular type of animal or plant is normally found.",
      forms: { adj: null, n: "habitat · inhabitant", v: "inhabit", adv: null },
      ex: "The panda’s **natural habitat** is the bamboo forest.", exVi: "Môi trường sống tự nhiên của gấu trúc là rừng tre." },
    { w: "endangered", ipa: "/ɪnˈdeɪn.dʒəd/", pos: "adj", group: "system", vi: "có nguy cơ tuyệt chủng; endangered species",
      def: "(of animals or plants) At risk of no longer existing.",
      forms: { adj: "endangered", n: "danger", v: "endanger", adv: "dangerously" },
      note: "≠ extinct (đã tuyệt chủng).",
      ex: "We need to protect **endangered** animals.", exVi: "Chúng ta cần bảo vệ các loài có nguy cơ tuyệt chủng." },
    { w: "biodiversity", ipa: "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/", pos: "noun", group: "system", vi: "đa dạng sinh học",
      def: "The number and variety of plants and animals that live in a particular place.",
      forms: { adj: "biodiverse", n: "biodiversity", v: null, adv: null },
      ex: "Deforestation leads to a **loss of biodiversity**.", exVi: "Phá rừng dẫn đến mất đa dạng sinh học." },
    { w: "extinct", ipa: "/ɪkˈstɪŋkt/", pos: "adj", group: "system", vi: "tuyệt chủng; become extinct",
      def: "(of a type of plant or animal) No longer in existence.",
      forms: { adj: "extinct", n: "extinction", v: null, adv: null },
      ex: "Some species **become extinct** because of illegal hunting.", exVi: "Một số loài bị tuyệt chủng vì săn bắt trái phép." },

    // ---- Nguyên nhân (ghi chú trên lớp) ----
    { w: "decompose", ipa: "/ˌdiː.kəmˈpəʊz/", pos: "verb", group: "cause", vi: "phân hủy",
      def: "To be slowly destroyed and broken down by natural processes.",
      forms: { adj: "decomposable", n: "decomposition", v: "decompose", adv: null },
      ex: "Plastics take millions of years to **decompose**.", exVi: "Nhựa mất hàng triệu năm mới phân hủy." },
    { w: "microplastic", ipa: "/ˈmaɪ.krəʊˌplæs.tɪk/", pos: "noun", group: "cause", vi: "vi nhựa (không đếm được; còn dùng microplastics)",
      def: "Extremely small pieces of plastic in the environment that come from consumer products and industrial waste.",
      forms: { adj: null, n: "microplastic(s)", v: null, adv: null },
      ex: "Scientists found **microplastics** in the water near the coral reefs.", exVi: "Các nhà khoa học tìm thấy vi nhựa trong nước gần rạn san hô." },
    { w: "creature", ipa: "/ˈkriː.tʃər/", pos: "noun", group: "cause", vi: "sinh vật; sea creatures = sinh vật biển",
      def: "A living thing, real or imaginary, that can move around, such as an animal.",
      forms: { adj: null, n: "creature", v: "create", adv: null },
      ex: "Plastic bags can be **harmful to sea creatures**.", exVi: "Túi nhựa có thể gây hại cho sinh vật biển." },
    { w: "digestive system", ipa: "/daɪˈdʒes.tɪv ˌsɪs.təm/", pos: "nphrase", group: "cause", vi: "hệ tiêu hóa",
      def: "The series of organs inside the body that digest food.",
      forms: { adj: "digestive", n: "digestion", v: "digest", adv: null },
      ex: "Eating plastic damages the **digestive system** of sea animals.", exVi: "Ăn phải nhựa làm hại hệ tiêu hóa của động vật biển." },
    { w: "waterborne disease", ipa: "/ˈwɔː.tə.bɔːn dɪˈziːz/", pos: "nphrase", group: "cause", vi: "bệnh lây qua đường nước",
      def: "An illness caused by drinking or touching dirty water.",
      forms: { adj: "waterborne", n: "disease", v: null, adv: null },
      ex: "Contaminated water can cause **waterborne diseases**.", exVi: "Nước nhiễm bẩn có thể gây bệnh lây qua đường nước." },
    { w: "temperature", ipa: "/ˈtem.prə.tʃər/", pos: "noun", group: "cause", vi: "nhiệt độ; high / low temperatures",
      def: "The measurement in degrees of how hot or cold a thing or place is.",
      forms: { adj: null, n: "temperature", v: null, adv: null },
      ex: "Plastics break down under **high temperatures**.", exVi: "Nhựa bị phân rã ở nhiệt độ cao." },

    // ---- Hậu quả & Giải pháp ----
    { w: "consequence", ipa: "/ˈkɒn.sɪ.kwəns/", pos: "noun", group: "solution", vi: "hậu quả; have serious consequences for",
      def: "A result of an action or situation, often a bad one.",
      forms: { adj: "consequent", n: "consequence", v: null, adv: "consequently" },
      ex: "Climate change can **have serious consequences for** future generations.", exVi: "Biến đổi khí hậu có thể gây hậu quả nghiêm trọng cho thế hệ tương lai." },
    { w: "soil erosion", ipa: "/sɔɪl ɪˈrəʊ.ʒən/", pos: "nphrase", group: "solution", vi: "xói mòn đất",
      def: "The process by which the top layer of land is gradually removed by wind, rain or water.",
      forms: { adj: null, n: "soil · erosion", v: "erode", adv: null },
      ex: "Planting trees reduces the risk of **soil erosion**.", exVi: "Trồng cây làm giảm nguy cơ xói mòn đất." },
    { w: "raise public awareness", ipa: "/reɪz ˌpʌb.lɪk əˈweə.nəs/", pos: "vphrase", group: "solution", vi: "nâng cao nhận thức cộng đồng",
      def: "To make more people know about and understand a problem.",
      forms: { adj: "aware", n: "awareness", v: "raise", adv: null },
      ex: "Schools should **raise public awareness** of plastic pollution.", exVi: "Trường học nên nâng cao nhận thức cộng đồng về ô nhiễm nhựa." },
    { w: "eco-friendly", ipa: "/ˌiː.kəʊˈfrend.li/", pos: "adj", group: "solution", vi: "thân thiện với môi trường",
      def: "Not harmful to the environment.",
      forms: { adj: "eco-friendly", n: null, v: null, adv: null },
      ex: "It is essential for individuals to develop **eco-friendly** habits.", exVi: "Mỗi cá nhân cần xây dựng thói quen thân thiện với môi trường." }
  ],

  sections: [
    {
      id: "problems", nav: "Vấn đề môi trường", type: "phrasebank",
      title: "Warm-up: các vấn đề môi trường trong trò chơi",
      intro: "Xếp các hình vào hai cột **How good – how bad**, rồi gọi tên từng vấn đề.",
      categories: [
        { title: "Pollution & waste", vi: "Ô nhiễm & lãng phí", subs: [ { phrases: [
          { en: "air pollution", vi: "ô nhiễm không khí", def: "Harmful substances such as smoke and gases in the air." },
          { en: "river and ocean pollution", vi: "ô nhiễm sông và đại dương", def: "Waste and chemicals that make rivers and seas dirty." },
          { en: "land pollution / littering", vi: "ô nhiễm đất / xả rác bừa bãi", def: "Damage to land caused by waste / leaving rubbish in public places." },
          { en: "light pollution (using a lot of energy)", vi: "ô nhiễm ánh sáng", def: "Too much artificial light at night, which wastes energy and affects animals." },
          { en: "garbage / rubbish", vi: "rác thải", def: "Things that people throw away because they are no longer wanted." },
          { en: "wasting food", vi: "lãng phí thực phẩm", def: "Throwing away food that could still be eaten." },
          { en: "wasting water", vi: "lãng phí nước", def: "Using more water than you need, e.g. leaving the tap on." } ] } ] },
        { title: "Climate & natural disasters", vi: "Khí hậu & thiên tai", subs: [ { phrases: [
          { en: "global warming", vi: "sự nóng lên toàn cầu", def: "The gradual increase in the Earth’s temperature caused by greenhouse gases." },
          { en: "rising sea levels", vi: "mực nước biển dâng", def: "The increase in the height of the sea, mainly caused by melting ice." },
          { en: "acid rain", vi: "mưa axit", def: "Rain that contains harmful chemicals from factory and car smoke." },
          { en: "deforestation", vi: "nạn phá rừng", def: "The act of cutting down or burning the trees in an area." },
          { en: "wildfire", vi: "cháy rừng", def: "A large fire that spreads quickly and is out of control." },
          { en: "drought", vi: "hạn hán", def: "A long period when there is little or no rain." },
          { en: "flood", vi: "lũ lụt", def: "A large amount of water covering an area that is usually dry." } ] } ] }
      ]
    },
    {
      id: "system", nav: "Cause → Solution", type: "table",
      title: "Hệ thống từ vựng theo vấn đề: Cause → Problem → Effect → Solution",
      cols: ["Vấn đề", "Cause (nguyên nhân)", "Problem", "Effect (hậu quả)", "Solution (giải pháp)"],
      rows: [
        ["**Air pollution**", "heavy traffic\n**exhaust fumes**\nfactory smoke", "poor air quality", "**respiratory** problems", "use public transport\nreduce **carbon emissions**\nplant more trees"],
        ["**Water pollution**", "industrial waste\nthrowing rubbish into rivers", "**contaminated** water", "harm **aquatic** animals\naffect human health", "treat **wastewater**\nkeep rivers clean\nreduce plastic waste"],
        ["**Plastic pollution**", "excessive use of plastic\n**single-use** products", "plastic waste in rivers and oceans", "harm **marine** life\ndamage **ecosystems**", "use **reusable** bags\nrecycle\nreduce plastic consumption"],
        ["**Global warming & climate change**", "burning **fossil fuels**\ncutting down trees", "more **greenhouse gases** → rising global temperatures", "extreme weather\nmelting **ice caps**\nrising sea levels", "use **renewable** energy\nsave electricity\nplant more trees"],
        ["**Deforestation**", "cutting down trees\nexpanding agricultural land", "loss of natural **habitats**", "**endangered** animals\nloss of **biodiversity**", "protect forests\nplant more trees\nestablish national parks"],
        ["**Endangered animals**", "illegal hunting\nhabitat destruction", "animals lose their homes", "some species become **extinct**", "protect endangered species\nprevent illegal hunting\npreserve natural habitats"]
      ]
    },
    {
      id: "classnotes", nav: "Ghi chú trên lớp", type: "notes",
      title: "Ghi chú trên lớp: Cause & Solution",
      note: "**CAUSE**\n• Plastics take millions of years to **decompose**. Under **high temperatures**, plastics break into **microplastics** → be harmful to our health.\n• If we dump plastic bags into the sea, they can be **harmful to** sea animals / **sea creatures**. These animals can be trapped by plastic waste or eat it → harm their **digestive system** / cause their death.\n• If we burn plastic → toxic smoke → harms our **respiratory system**.\n• Waste gases come out of vehicles → air pollution → bad for our breathing and our skin.\n• Throw rubbish into rivers / discharge wastewater and chemicals from factories into rivers → water pollution → threaten sea animals and humans / cause **waterborne diseases**.\n• Deforestation → habitat loss + greenhouse effect + natural disasters + fewer green spaces.\n**SOLUTION – ý tưởng trên lớp**\n• clean the river / beach • preserve marine ecosystems • hold a clean-up event • organize volunteer campaigns about environmental protection.\n• Protect the soil: plant trees → reduce the risk of **soil erosion** • **raise public awareness** • introduce stricter punishments • sort waste • use public transport."
    }
  ],

  structuresIntro: "27 cấu trúc chia 3 nhóm Cause – Effect – Solution, mỗi cấu trúc có 2 ví dụ. Dùng cho Speaking và Writing.",
  structures: [
    // ---- CAUSE ----
    { group: "CAUSE – Nguyên nhân", en: "… because + S + V", usage: "vì (theo sau là mệnh đề)",
      ex: "Air pollution is getting worse because there are too many cars on the road.", exs: ["Many animals are losing their homes because people cut down trees."] },
    { group: "CAUSE – Nguyên nhân", en: "… because of + N / V-ing", usage: "vì (theo sau là danh từ / V-ing)",
      ex: "Many cities have air pollution because of heavy traffic.", exs: ["Climate change is getting worse because of burning fossil fuels."] },
    { group: "CAUSE – Nguyên nhân", en: "One reason is that + S + V", usage: "Một lý do là…",
      ex: "One reason is that people use too many plastic bags.", exs: ["One reason is that factories release harmful gases."] },
    { group: "CAUSE – Nguyên nhân", en: "One of the main causes of … is + N / V-ing", usage: "Một trong những nguyên nhân chính của… là…",
      ex: "One of the main causes of global warming is burning fossil fuels.", exs: ["One of the main causes of deforestation is cutting down trees for farming."] },
    { group: "CAUSE – Nguyên nhân", en: "… is mainly caused by + N / V-ing", usage: "… chủ yếu do… gây ra",
      ex: "Air pollution is mainly caused by traffic and industrial activities.", exs: ["Water pollution is mainly caused by poor waste management."] },
    { group: "CAUSE – Nguyên nhân", en: "This is mainly due to + N / V-ing", usage: "Điều này chủ yếu là do…",
      ex: "This is mainly due to the excessive use of plastic.", exs: ["This is mainly due to human activities."] },
    { group: "CAUSE – Nguyên nhân", en: "… results from + N / V-ing", usage: "… bắt nguồn từ…",
      ex: "Climate change partly results from the overuse of fossil fuels.", exs: ["Water pollution often results from dumping waste into rivers."] },
    { group: "CAUSE – Nguyên nhân", en: "Another contributing factor is + N / V-ing", usage: "Một yếu tố góp phần khác là…",
      ex: "Another contributing factor is the rapid growth of urban areas.", exs: ["Another contributing factor is people’s lack of environmental awareness."] },

    // ---- EFFECT ----
    { group: "EFFECT – Hậu quả", en: "… can cause + N", usage: "… có thể gây ra…",
      ex: "Air pollution can cause health problems.", exs: ["Global warming can cause extreme weather conditions."] },
    { group: "EFFECT – Hậu quả", en: "… makes + sb/sth + adj", usage: "… làm cho… trở nên…",
      ex: "Air pollution makes the air unhealthy.", exs: ["Deforestation makes it difficult for animals to find food."] },
    { group: "EFFECT – Hậu quả", en: "As a result, + S + V", usage: "Kết quả là…",
      ex: "Many people drive private cars. As a result, air pollution is getting worse.", exs: ["People cut down trees. As a result, many animals lose their homes."] },
    { group: "EFFECT – Hậu quả", en: "… can lead to + N / V-ing", usage: "… có thể dẫn đến…",
      ex: "Global warming can lead to rising sea levels.", exs: ["Plastic pollution can lead to the death of marine animals."] },
    { group: "EFFECT – Hậu quả", en: "… has a negative impact on + N", usage: "… có tác động tiêu cực đến…",
      ex: "Climate change has a negative impact on agriculture.", exs: ["Air pollution has a negative impact on people’s health."] },
    { group: "EFFECT – Hậu quả", en: "This means that + S + V", usage: "Điều này có nghĩa là…",
      ex: "Many forests are disappearing. This means that wildlife has fewer places to live.", exs: ["Temperatures are rising. This means that some areas may experience more droughts."] },
    { group: "EFFECT – Hậu quả", en: "… not only …, but also …", usage: "không chỉ… mà còn…",
      ex: "Air pollution not only affects people’s health, but also damages the environment.", exs: ["Deforestation not only destroys natural habitats, but also threatens endangered species."] },
    { group: "EFFECT – Hậu quả", en: "This can have serious consequences for + N", usage: "Điều này có thể gây hậu quả nghiêm trọng cho…",
      ex: "Climate change can have serious consequences for future generations.", exs: ["Water pollution can have serious consequences for marine life."] },
    { group: "EFFECT – Hậu quả", en: "The more …, the more …", usage: "càng… càng…",
      ex: "The more trees people cut down, the more natural habitats animals lose.", exs: ["The more fossil fuels we burn, the more greenhouse gases we release."] },

    // ---- SOLUTION ----
    { group: "SOLUTION – Giải pháp", en: "People should + V", usage: "Mọi người nên…",
      ex: "People should use public transport more often.", exs: ["People should stop throwing rubbish into rivers."] },
    { group: "SOLUTION – Giải pháp", en: "We need to + V", usage: "Chúng ta cần…",
      ex: "We need to protect endangered animals.", exs: ["We need to reduce plastic waste."] },
    { group: "SOLUTION – Giải pháp", en: "It is important to + V", usage: "Điều quan trọng là…",
      ex: "It is important to save electricity.", exs: ["It is important to plant more trees."] },
    { group: "SOLUTION – Giải pháp", en: "One effective way to solve this problem is to + V", usage: "Một cách hiệu quả để giải quyết vấn đề này là…",
      ex: "One effective way to solve air pollution is to encourage people to use public transport.", exs: ["One effective way to reduce plastic waste is to encourage recycling."] },
    { group: "SOLUTION – Giải pháp", en: "We can help protect … by + V-ing", usage: "Chúng ta có thể góp phần bảo vệ… bằng cách…",
      ex: "We can help protect the environment by using reusable shopping bags.", exs: ["We can help protect wildlife by preserving natural habitats."] },
    { group: "SOLUTION – Giải pháp", en: "Instead of + V-ing, people should + V", usage: "Thay vì…, mọi người nên…",
      ex: "Instead of using plastic bags, people should bring their own shopping bags.", exs: ["Instead of driving private cars, people should use public transport."] },
    { group: "SOLUTION – Giải pháp", en: "The government should consider + V-ing", usage: "Chính phủ nên cân nhắc…",
      ex: "The government should consider introducing stricter environmental laws.", exs: ["The government should consider investing in renewable energy."] },
    { group: "SOLUTION – Giải pháp", en: "By + V-ing, we can + V", usage: "Bằng cách…, chúng ta có thể…",
      ex: "By switching to renewable energy, we can reduce carbon emissions.", exs: ["By planting more trees, we can protect natural habitats."] },
    { group: "SOLUTION – Giải pháp", en: "It is essential for + sb + to + V", usage: "… cần thiết phải…",
      ex: "It is essential for individuals to develop eco-friendly habits.", exs: ["It is essential for governments to take action against climate change."] },
    { group: "SOLUTION – Giải pháp", en: "Greater efforts should be made to + V", usage: "Cần nỗ lực nhiều hơn để…",
      ex: "Greater efforts should be made to protect endangered species.", exs: ["Greater efforts should be made to reduce plastic pollution."] }
  ],

  grammar: [
    {
      title: "Nói nguyên nhân và hậu quả",
      subtitle: "because / because of · be caused by / result from · lead to / result in",
      uses: [
        "because + S + V (mệnh đề) ≠ because of / due to + N / V-ing.",
        "Chỉ nguyên nhân: be caused by (bị động), result from.",
        "Chỉ hậu quả: lead to, result in — “to” trong “lead to” là giới từ nên theo sau là N / V-ing.",
        "have a negative impact / effect on + N; be harmful to + N."
      ],
      examples: [
        { en: "Many animals are losing their homes because people cut down trees.", vi: "Nhiều loài vật mất nhà vì con người chặt cây." },
        { en: "Many cities have air pollution because of heavy traffic.", vi: "Nhiều thành phố bị ô nhiễm không khí vì giao thông đông đúc." },
        { en: "Air pollution is mainly caused by traffic and industrial activities.", vi: "Ô nhiễm không khí chủ yếu do giao thông và hoạt động công nghiệp." },
        { en: "Burning fossil fuels results in global warming.", vi: "Đốt nhiên liệu hóa thạch dẫn đến sự nóng lên toàn cầu." },
        { en: "Global warming can lead to rising sea levels.", vi: "Sự nóng lên toàn cầu có thể dẫn đến mực nước biển dâng." }
      ],
      mistakes: [
        { wrong: "Many animals are losing their homes because of people cut down trees.", right: "Many animals are losing their homes because people cut down trees.", why: "Theo sau là mệnh đề → dùng “because”." },
        { wrong: "Air pollution is mainly caused from traffic.", right: "Air pollution is mainly caused by traffic.", why: "be caused by." },
        { wrong: "Global warming can lead to rise sea levels.", right: "Global warming can lead to rising sea levels.", why: "lead to + N / V-ing." },
        { wrong: "Plastic pollution has a negative impact in marine life.", right: "Plastic pollution has a negative impact on marine life.", why: "have a negative impact on." }
      ]
    }
  ],
  grammarTip: "Viết theo chuỗi: Cause (because of / is mainly caused by) → Effect (As a result / can lead to) → Solution (One effective way… / By + V-ing…).",

  samples: [
    {
      title: "Bài mẫu: Air pollution (Cause – Effect – Solution)",
      en: "[Cause] Air pollution is one of the most serious **environmental** problems in big cities like Ho Chi Minh City. **One of the main causes of** air pollution is the large number of motorbikes and cars, which release **exhaust fumes** every day. **Another contributing factor is** smoke from factories. [Effect] **As a result,** the air quality is very poor. Air pollution **not only** causes **respiratory** problems, **but also has a negative impact on** people’s skin and eyes. In the long term, it **can lead to** climate change. [Solution] To solve this problem, **people should** use public transport more often. **By switching** to electric vehicles, **we can** reduce **carbon emissions**. Moreover, **the government should consider introducing** stricter laws for factories and planting more trees in the city. **Greater efforts should be made to** protect the air we breathe.",
      vi: "Ô nhiễm không khí là một trong những vấn đề môi trường nghiêm trọng nhất ở các thành phố lớn như TP. Hồ Chí Minh. Một trong những nguyên nhân chính là số lượng lớn xe máy và ô tô thải khí thải mỗi ngày. Một yếu tố góp phần khác là khói từ nhà máy. Kết quả là chất lượng không khí rất kém. Ô nhiễm không khí không chỉ gây bệnh hô hấp mà còn ảnh hưởng xấu đến da và mắt. Về lâu dài, nó có thể dẫn đến biến đổi khí hậu. Để giải quyết vấn đề này, mọi người nên đi phương tiện công cộng thường xuyên hơn. Bằng cách chuyển sang xe điện, chúng ta có thể giảm khí thải carbon. Ngoài ra, chính phủ nên cân nhắc ban hành luật chặt chẽ hơn với nhà máy và trồng thêm cây trong thành phố. Cần nỗ lực nhiều hơn để bảo vệ bầu không khí chúng ta hít thở."
    }
  ],

  practice: [
    { label: "Introduction", text: "___ is one of the most serious environmental problems in ___." },
    { label: "Cause 1", text: "One of the main causes of ___ is ___." },
    { label: "Cause 2", text: "Another contributing factor is ___. / This is mainly due to ___." },
    { label: "Effect 1", text: "As a result, ___. It can lead to ___." },
    { label: "Effect 2", text: "___ not only ___, but also has a negative impact on ___." },
    { label: "Solution 1", text: "One effective way to solve this problem is to ___. By ___, we can ___." },
    { label: "Solution 2", text: "The government should consider ___. Greater efforts should be made to ___." }
  ],

  notes: [
    "“**because** + S + V” ≠ “**because of / due to** + N / V-ing”.",
    "“**be caused by**” (bị động) và “**result from**” cùng chỉ nguyên nhân; “**result in**” / “**lead to**” chỉ hậu quả: Burning fossil fuels results in global warming.",
    "“**lead to** + N / V-ing” – “to” ở đây là giới từ: lead to rising sea levels (không phải “lead to rise”).",
    "“have a negative **impact / effect on** + N” – đi với “on”.",
    "“**not only** A **but also** B” – A và B cùng loại từ: not only affects…, but also damages…",
    "“**The more** + S + V, **the more** + N + S + V” – cấu trúc so sánh kép.",
    "“**Instead of** + V-ing”; “**By** + V-ing”; “**consider** + V-ing”; “**It is essential for** sb **to** V”.",
    "“be **harmful to** sth” – đi với “to”. Ghi chú “cause deaths to these animals” → tự nhiên hơn: “cause the death of these animals”.",
    "“Breathing systems” → “**respiratory system**”; “throw away trash into rivers” → “**throw rubbish into rivers**”.",
    "“**Deforestation**”, “**pollution**”, “**biodiversity**”, “**microplastic**” thường không đếm được.",
    "“**Endangered**” (có nguy cơ tuyệt chủng) ≠ “**extinct**” (đã tuyệt chủng).",
    "“**Renewable**” (tái tạo, như gió, mặt trời) ≠ “**reusable**” (dùng lại được, như túi vải).",
    "“**Environmental**” là tính từ (environmental problems); “**environment**” là danh từ (protect the environment)."
  ]
});
