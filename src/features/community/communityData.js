const b = (en, zh, vi = en, ko = en, id = en, th = en) => ({ en, 'zh-TW': zh, vi, ko, id, th });

// The ids must match the `schools` table in Supabase.
export const SCHOOLS = [
  { id: 'kaohsiung-girls', name: b("Kaohsiung Municipal Kaohsiung Girls' Senior High School", '高雄市立高雄女子高級中學') },
  { id: 'taren', name: b('Kaohsiung Municipal Taren Junior High School', '高雄市立大仁國民中學') },
  { id: 'everest', name: b('Everest Primary, Secondary & High School', '越南聖母峰中學') },
  { id: 'thanglong-xala', name: b('Hanoi Thanglong Xa La High School', '越南昇龍夏拉高中') },
  { id: 'thanglong', name: b('Hanoi Thanglong School', '越南昇龍中學') },
  { id: 'hoang-mai-star', name: b('Hoang Mai Star School', '越南黃梅匯星中學') },
  { id: 'hanoi-star', name: b('Hanoi Star Primary and Secondary School', '越南河內星星中小學') },
  { id: 'lawrence-ting', name: b('Lawrence S. Ting School', '越南丁善理紀念中學') },
  { id: 'doan-thi-diem', name: b('Doan Thi Diem Secondary School', '越南段氏點中學') },
  { id: 'labschool-cibubur', name: b('SMA Labschool Cibubur', '印尼希布布實驗中學') },
  { id: 'labschool-jakarta', name: b('SMA Labschool Jakarta', '印尼雅加達實驗高級中學') },
  { id: 'alazhar-41', name: b('SMP Al Azhar 41 Summarecon Serpong', '印尼伊斯蘭第41號中學') },
  { id: 'alazhar-1', name: b('Al Azhar 1 Islamic Junior High School', '印尼雅加達伊斯蘭第一中學') },
  { id: 'alazhar-28', name: b('SMP Islam Al Azhar 28 Cibinong', '印尼伊斯蘭第28號中學') },
  { id: 'pup-lab', name: b('Polytechnic University of the Philippines Laboratory High School', '菲律賓理工大學附中') },
  { id: 'dongducheon', name: b('Dongducheon Foreign Language High School', '韓國東豆川外國語高中') },
];

export const GROUPS = [
  { id: 'sports', emoji: '⚽', hue: 140, name: b('Sports & Fitness', '體育與運動', 'Thể thao & Thể chất', '스포츠 & 피트니스', 'Olahraga & Kebugaran', 'กีฬาและฟิตเนส') },
  { id: 'performing', emoji: '💃', hue: 320, name: b('Dance & Performing Arts', '舞蹈與表演藝術', 'Khiêu vũ & Nghệ thuật biểu diễn', '댄스 & 공연 예술', 'Tari & Seni Pertunjukan', 'การเต้นและศิลปะการแสดง') },
  { id: 'music', emoji: '🎵', hue: 260, name: b('Music & Orchestra', '音樂與樂團', 'Âm nhạc & Dàn nhạc', '음악 & 오케스트라', 'Musik & Orkestra', 'ดนตรีและวงออร์เคสตรา') },
  { id: 'academic', emoji: '🔬', hue: 200, name: b('STEM, Tech & Academic', '科技、學術與創新', 'STEM, Công nghệ & Học thuật', 'STEM, 기술 & 학술', 'STEM, Teknologi & Akademik', 'STEM เทคโนโลยีและวิชาการ') },
  { id: 'arts', emoji: '🎨', hue: 20, name: b('Arts, Media & Life Skills', '藝術、媒體與生活', 'Nghệ thuật, Truyền thông & Kỹ năng sống', '예술, 미디어 & 생활 기술', 'Seni, Media & Keterampilan Hidup', 'ศิลปะ สื่อ และทักษะชีวิต') },
  { id: 'service', emoji: '🤝', hue: 45, name: b('Leadership & Service', '自治、志工與領導', 'Lãnh đạo & Phục vụ', '리더십 & 봉사', 'Kepemimpinan & Layanan', 'ภาวะผู้นำและการบริการ') },
];

export const CLUBS = [
  // --- Sports & Fitness ---
  {
    id: 'basketball', groupId: 'sports', emoji: '🏀',
    name: b('Basketball Club', '籃球社'),
    description: b('Team training, 3-on-3 drills, and friendly matches.', '球隊訓練、三對三練習與友誼賽。'),
    schoolIds: [
      'kaohsiung-girls', 'taren', 'everest', 'hoang-mai-star', 'hanoi-star',
      'lawrence-ting', 'doan-thi-diem', 'labschool-cibubur', 'labschool-jakarta',
      'alazhar-41', 'alazhar-28', 'dongducheon',
    ],
  },
  {
    id: 'badminton', groupId: 'sports', emoji: '🏸',
    name: b('Badminton Club', '羽球社'),
    description: b('Singles, doubles, footwork drills, and rallies.', '單打、雙打、步伐練習與對打交流。'),
    schoolIds: [
      'kaohsiung-girls', 'thanglong-xala', 'thanglong', 'hoang-mai-star',
      'hanoi-star', 'labschool-cibubur', 'labschool-jakarta', 'alazhar-28', 'dongducheon',
    ],
  },
  {
    id: 'football', groupId: 'sports', emoji: '⚽',
    name: b('Football & Futsal Club', '足球與五人制足球社'),
    description: b('Passing, tactical drills, and inter-school friendly matches.', '傳球、戰術演練與友誼賽。'),
    schoolIds: [
      'everest', 'thanglong-xala', 'thanglong', 'hoang-mai-star', 'hanoi-star',
      'doan-thi-diem', 'labschool-cibubur', 'labschool-jakarta', 'alazhar-41',
      'alazhar-1', 'alazhar-28', 'dongducheon',
    ],
  },
  {
    id: 'volleyball', groupId: 'sports', emoji: '🏐',
    name: b('Volleyball Club', '排球社'),
    description: b('Bump, set, spike! Teamwork and rotation training.', '發球、接球、扣殺與團隊輪轉配合。'),
    schoolIds: ['kaohsiung-girls', 'lawrence-ting'],
  },
  {
    id: 'baseball', groupId: 'sports', emoji: '⚾',
    name: b('Baseball Team', '棒球隊'),
    description: b('Batting, pitching, fielding, and tournament games.', '打擊、投球、守備訓練與校際比賽。'),
    schoolIds: ['taren', 'lawrence-ting', 'labschool-cibubur', 'labschool-jakarta'],
  },
  {
    id: 'swimming', groupId: 'sports', emoji: '🏊',
    name: b('Swimming Team', '游泳隊'),
    description: b('Lap training, stroke perfection, and endurance workouts.', '泳姿雕琢、分段衝刺與耐力體能訓練。'),
    schoolIds: ['taren', 'everest', 'lawrence-ting'],
  },
  {
    id: 'athletics', groupId: 'sports', emoji: '🏃',
    name: b('Track & Field (Athletics)', '田徑隊'),
    description: b('Sprints, distance running, jumps, and athletic training.', '短跑衝刺、長跑耐力、跳遠與體能訓練。'),
    schoolIds: ['kaohsiung-girls', 'taren'],
  },
  {
    id: 'archery', groupId: 'sports', emoji: '🏹',
    name: b('Archery Club', '射箭社'),
    description: b('Focus, posture, technique, and target practice.', '專注力訓練、姿勢校正與精準靶位練習。'),
    schoolIds: ['labschool-cibubur', 'labschool-jakarta', 'alazhar-41'],
  },
  {
    id: 'martial-arts', groupId: 'sports', emoji: '🥋',
    name: b('Martial Arts (Taekwondo / Silat / Vovinam)', '武術社（跆拳道 / 班卡西拉 / 越武道）'),
    description: b('Self-defense, forms, sparring, and discipline.', '防身自衛、品勢套路與武德修養。'),
    schoolIds: ['hoang-mai-star', 'hanoi-star', 'labschool-cibubur', 'labschool-jakarta', 'alazhar-41'],
  },
  {
    id: 'tennis', groupId: 'sports', emoji: '🎾',
    name: b('Tennis Club', '網球社'),
    description: b('Serves, backhands, volleys, and court matches.', '發球、反手抽球與單雙打對局。'),
    schoolIds: ['everest'],
  },
  {
    id: 'golf', groupId: 'sports', emoji: '⛳',
    name: b('Golf Club', '高爾夫球社'),
    description: b('Swing mechanics, putting, and driving range practice.', '揮桿機制、推桿練習與球感培養。'),
    schoolIds: ['lawrence-ting'],
  },
  {
    id: 'dodgeball', groupId: 'sports', emoji: '🤾',
    name: b('Dodgeball Club', '躲避球社'),
    description: b('Agility, throwing accuracy, team tactics, and fast reflexes.', '敏捷躲避、精準擲球與團隊合作。'),
    schoolIds: ['dongducheon'],
  },
  {
    id: 'fitness', groupId: 'sports', emoji: '💪',
    name: b('Fitness & Conditioning', '體適能與重訓社'),
    description: b('Strength training, mobility, and healthy lifestyle habits.', '核心肌力、體能雕塑與健康生活習慣。'),
    schoolIds: ['everest'],
  },

  // --- Dance & Performing Arts ---
  {
    id: 'dance', groupId: 'performing', emoji: '💃',
    name: b('Modern Dance & K-Pop Club', '熱舞與流行舞社'),
    description: b('Hip-hop, choreography routines, K-Pop covers, and showcases.', '街舞、流行舞蹈編排與舞台成果展演。'),
    schoolIds: [
      'kaohsiung-girls', 'everest', 'hoang-mai-star', 'hanoi-star', 'doan-thi-diem',
      'labschool-cibubur', 'labschool-jakarta', 'pup-lab', 'dongducheon',
    ],
  },
  {
    id: 'trad-dance', groupId: 'performing', emoji: '🪭',
    name: b('Traditional Dance (Saman & Folk)', '傳統舞蹈社（薩滿舞與民俗舞）'),
    description: b('Cultural rhythm, traditional costumes, and synchronization.', '傳統文化律動、民俗服飾與精準節奏配合。'),
    schoolIds: ['labschool-cibubur', 'labschool-jakarta', 'alazhar-28'],
  },
  {
    id: 'cheerleading', groupId: 'performing', emoji: '📣',
    name: b('Cheerleading Squad', '競技啦啦隊'),
    description: b('Stunts, pyramids, gymnastics, and energetic routines.', '技巧翻騰、金字塔搭疊與充滿活力的口號編排。'),
    schoolIds: ['lawrence-ting', 'dongducheon'],
  },
  {
    id: 'drama', groupId: 'performing', emoji: '🎭',
    name: b('Theater & Drama Club (Entablado)', '戲劇與舞台劇社'),
    description: b('Acting, stage production, voice projection, and scriptwriting.', '角色詮釋、劇本創作、台詞訓練與舞台製作。'),
    schoolIds: ['pup-lab'],
  },

  // --- Music & Orchestra ---
  {
    id: 'band', groupId: 'music', emoji: '🎸',
    name: b('Band & Guitar Ensemble', '熱音、吉他與管樂社'),
    description: b('Rock band jams, acoustic guitar, and live stage performances.', '樂團合奏、吉他指彈與校園現場演出。'),
    schoolIds: [
      'kaohsiung-girls', 'hoang-mai-star', 'hanoi-star', 'doan-thi-diem',
      'labschool-cibubur', 'labschool-jakarta', 'alazhar-1', 'alazhar-28',
      'pup-lab', 'dongducheon',
    ],
  },
  {
    id: 'orchestra', groupId: 'music', emoji: '🎻',
    name: b('String & Symphony Orchestra', '弦樂與管弦樂團'),
    description: b('Violin, cello, woodwinds, and classical orchestral pieces.', '小提琴、大提琴與古典名曲分部合奏。'),
    schoolIds: ['kaohsiung-girls', 'lawrence-ting', 'labschool-cibubur', 'labschool-jakarta'],
  },
  {
    id: 'chinese-orchestra', groupId: 'music', emoji: '🪕',
    name: b('Traditional Chinese Orchestra (國樂團)', '國樂團'),
    description: b('Erhu, guzheng, pipa, flute, and traditional ensembles.', '二胡、古箏、琵琶、笛簫與大型民族管弦合奏。'),
    schoolIds: ['taren'],
  },
  {
    id: 'choir', groupId: 'music', emoji: '🎶',
    name: b('School Choir (Pangkat Tinig / Paduan Suara)', '合唱團'),
    description: b('Vocal harmony, acapella singing, and choral festivals.', '多部合聲、無伴奏合唱與音樂節展演。'),
    schoolIds: [
      'kaohsiung-girls', 'hoang-mai-star', 'hanoi-star', 'lawrence-ting',
      'alazhar-28', 'pup-lab',
    ],
  },
  {
    id: 'piano', groupId: 'music', emoji: '🎹',
    name: b('Piano & Keyboard Ensemble', '鋼琴與鍵盤合奏社'),
    description: b('Music theory, keyboard duets, and classical/pop covers.', '樂理視奏、雙鋼琴合奏與流行古典改編。'),
    schoolIds: ['hoang-mai-star', 'hanoi-star'],
  },

  // --- STEM, Tech & Academic ---
  {
    id: 'robotics', groupId: 'academic', emoji: '🤖',
    name: b('STEM & Robotics Club', 'STEM 與機器人研究社'),
    description: b('Circuit building, sensor coding, and competition robotics.', '電路組裝、感測器程式控制與競賽機器人實作。'),
    schoolIds: [
      'everest', 'thanglong-xala', 'thanglong', 'hoang-mai-star', 'hanoi-star',
      'doan-thi-diem', 'labschool-cibubur', 'labschool-jakarta',
    ],
  },
  {
    id: 'coding', groupId: 'academic', emoji: '💻', hobbyId: 'coding',
    name: b('Coding, AI & IT Club', '程式設計、AI 與資訊科技社'),
    description: b('Web development, Python, AI models, and game dev.', '網頁開發、Python、人工智慧與遊戲製作。'),
    schoolIds: ['kaohsiung-girls', 'everest', 'labschool-cibubur', 'labschool-jakarta', 'alazhar-41'],
  },
  {
    id: 'science-math', groupId: 'academic', emoji: '🔬',
    name: b('Science Research & Eureka Math', '自然科學研究與奧林匹亞數學社'),
    description: b('Lab experiments, math puzzles, and science fair projects.', '實驗室探索、專題研究與科展競賽。'),
    schoolIds: ['kaohsiung-girls', 'doan-thi-diem', 'pup-lab'],
  },
  {
    id: 'astronomy', groupId: 'academic', emoji: '🔭',
    name: b('Astronomy Club', '天文社'),
    description: b('Telescope observation, stargazing nights, and space science.', '望遠鏡操作、星空夜間觀測與天文科學。'),
    schoolIds: ['kaohsiung-girls'],
  },
  {
    id: 'debate', groupId: 'academic', emoji: '🎙️',
    name: b('Debate & World Scholar’s Cup', '辯論與世界學者之杯社'),
    description: b('Public speaking, policy debate, argumentation, and research.', '公開演講、政策辯論、批判性思維與專題論證。'),
    schoolIds: ['kaohsiung-girls', 'lawrence-ting', 'doan-thi-diem'],
  },
  {
    id: 'language-club', groupId: 'academic', emoji: '🌐',
    name: b('English & World Culture Club (IELTS / Culture)', '英語與世界文化社'),
    description: b('Global cultures, IELTS prep, conversation, and exchange.', '各國文化探索、口說對話與國際交流。'),
    schoolIds: [
      'kaohsiung-girls', 'thanglong-xala', 'thanglong', 'labschool-cibubur',
      'labschool-jakarta', 'alazhar-1', 'dongducheon',
    ],
  },
  {
    id: 'translation', groupId: 'academic', emoji: '📝',
    name: b('Translation & Linguistics Club', '翻譯與語言學研究社'),
    description: b('Bilingual text translation, subtitle creation, and linguistics.', '雙語文本翻譯、影視字幕製作與語言結構探討。'),
    schoolIds: ['dongducheon'],
  },
  {
    id: 'book-society', groupId: 'academic', emoji: '📚',
    name: b('Book Society & Quizzards (Trivia)', '讀書會與知識競賽社'),
    description: b('Literature discussions, trivia challenges, and book reviews.', '文學閱讀討論、跨領域知識搶答與書評分享。'),
    schoolIds: ['pup-lab'],
  },
  {
    id: 'chess', groupId: 'academic', emoji: '♟️',
    name: b('Chess Club', '西洋棋與益智棋藝社'),
    description: b('Tactical puzzles, opening strategies, and friendly tournaments.', '戰術殘局破解、開局戰略與校內友誼錦標賽。'),
    schoolIds: ['hoang-mai-star', 'hanoi-star', 'doan-thi-diem'],
  },

  // --- Arts, Media & Life Skills ---
  {
    id: 'fine-arts', groupId: 'arts', emoji: '🖌️',
    name: b('Fine Arts, Painting & 2D/3D Art Space', '美術、繪畫與立體藝術創作社'),
    description: b('Sketching, watercolor, acrylics, sculpture, and exhibitions.', '素描水彩、壓克力畫、雕塑與校園美展創作。'),
    schoolIds: [
      'taren', 'everest', 'hoang-mai-star', 'hanoi-star',
      'lawrence-ting', 'doan-thi-diem', 'labschool-cibubur', 'labschool-jakarta',
    ],
  },
  {
    id: 'photography-media', groupId: 'arts', emoji: '📷',
    name: b('Photography & Cinematography Club', '攝影與影像創作社'),
    description: b('Camera framing, video editing, lighting, and short films.', '攝影構圖、短片剪輯、燈光調色與微電影製作。'),
    schoolIds: ['lawrence-ting', 'labschool-cibubur', 'labschool-jakarta', 'alazhar-41'],
  },
  {
    id: 'broadcasting', groupId: 'arts', emoji: '📻',
    name: b('School Radio & Broadcasting Club', '廣播電台與校園播音社'),
    description: b('Podcasts, school announcements, audio editing, and DJing.', '校園廣播節目、Podcast 錄製與音效剪輯。'),
    schoolIds: ['everest', 'thanglong-xala', 'thanglong', 'alazhar-41'],
  },
  {
    id: 'journalism', groupId: 'arts', emoji: '📰',
    name: b('Journalism & Publication (Pen and Podium)', '校園新聞與校刊編輯社'),
    description: b('Interviewing, article writing, layout design, and reporting.', '人物採訪、專題報導撰寫與刊物排版設計。'),
    schoolIds: ['pup-lab'],
  },
  {
    id: 'carpentry', groupId: 'arts', emoji: '🪵',
    name: b('Carpentry & Woodwork Workshop', '木工與手作工藝社'),
    description: b('Wood carving, joinery, furniture crafting, and tool safety.', '木雕實作、榫卯結構、生活家具打造與工具安全。'),
    schoolIds: ['hoang-mai-star', 'hanoi-star'],
  },
  {
    id: 'cooking', groupId: 'arts', emoji: '🍳',
    name: b('Junior Chef & Culinary Arts', '料理烘焙與小主廚社'),
    description: b('Baking, international recipes, plating, and culinary basics.', '甜點烘焙、各國料理烹飪與餐點擺盤美學。'),
    schoolIds: ['hoang-mai-star', 'hanoi-star'],
  },
  {
    id: 'gardening', groupId: 'arts', emoji: '🌱',
    name: b('Gardening & Urban Farming Club', '園藝與綠色農藝社'),
    description: b('Plant propagation, soil care, hydroponics, and campus greenery.', '植物培育、盆栽栽培、水耕技術與校園綠化。'),
    schoolIds: ['taren'],
  },

  // --- Leadership & Service ---
  {
    id: 'student-council', groupId: 'service', emoji: '🏛️',
    name: b('Student Union & Leadership Council (OSIS / Banlian)', '學生自治會與領導力培訓社'),
    description: b('Student advocacy, campus initiative organizing, and governance.', '學生權益倡議、校園活動籌劃與學生自治事務。'),
    schoolIds: [
      'kaohsiung-girls', 'taren', 'labschool-cibubur', 'labschool-jakarta',
      'alazhar-1', 'pup-lab',
    ],
  },
  {
    id: 'red-cross-service', groupId: 'service', emoji: '🏥',
    name: b('Red Cross & Youth Volunteer Service (PMR / ACES)', '紅十字青年隊與志工服務社'),
    description: b('First aid certification, disaster prep, and community outreach.', '急救訓練、災害應變演練與社區公益關懷行動。'),
    schoolIds: [
      'kaohsiung-girls', 'thanglong-xala', 'thanglong', 'lawrence-ting',
      'alazhar-41', 'alazhar-28', 'pup-lab',
    ],
  },
  {
    id: 'scouts', groupId: 'service', emoji: '⚜️',
    name: b('Scouts (Pramuka)', '童軍社'),
    description: b('Outdoor survival, pioneering knots, hiking, and camp craft.', '野外求生、繩結先鋒工程、露營技能與團隊協作。'),
    schoolIds: ['labschool-cibubur', 'labschool-jakarta', 'alazhar-1', 'alazhar-28'],
  },
  {
    id: 'paskibra', groupId: 'service', emoji: '🇮🇩',
    name: b('Paskibra (Flag Hoisting & Ceremonial Drill)', '儀隊與升旗護旗隊'),
    description: b('Precision marching, ceremonial flag drills, and discipline.', '精準隊形變換、儀態訓練與升旗典禮勤務。'),
    schoolIds: ['labschool-cibubur', 'labschool-jakarta', 'alazhar-41', 'alazhar-28'],
  },
  {
    id: 'event-planning', groupId: 'service', emoji: '🎪',
    name: b('Event Planning & Art Gala Committee', '活動策劃與藝術節慶籌備委員會'),
    description: b('Stage management, logistics, marketing, and festival coordination.', '舞台行政、流程企劃、場地佈置與校園慶典統籌。'),
    schoolIds: ['everest', 'thanglong-xala', 'thanglong', 'lawrence-ting'],
  },
  {
    id: 'islamic-spirituality', groupId: 'service', emoji: '🌙',
    name: b('Islamic Studies & Spirituality (Rohis / BTQ / TarumaNgaji)', '伊斯蘭文化與心靈研習社'),
    description: b('Qur’an recitation, spiritual growth, ethics, and brotherhood.', '古蘭經誦讀、心靈修養與道德實踐。'),
    schoolIds: ['labschool-cibubur', 'labschool-jakarta', 'alazhar-1'],
  },
  {
    id: 'table-tennis', groupId: 'sports', emoji: '🏓',
    name: b('Table Tennis Club', '桌球社', 'Câu lạc bộ bóng bàn'),
    description: b('Quick rallies, spin practice, and friendly matches.', '快速對打、旋球練習與友誼賽。', 'Luyện đánh nhanh, xoáy bóng và các trận giao hữu.'),
    schoolIds: [],
  },
  {
    id: 'yoga', groupId: 'sports', emoji: '🧘',
    name: b('Yoga & Stretching Club', '瑜伽與伸展社', 'Câu lạc bộ yoga & giãn cơ'),
    description: b('Flexibility, breathing, balance, and calm focus.', '柔軟度、呼吸、平衡與平靜專注。', 'Độ dẻo, hít thở, giữ thăng bằng và sự tập trung bình tĩnh.'),
    schoolIds: [],
  },
  {
    id: 'cycling', groupId: 'sports', emoji: '🚴',
    name: b('Cycling Club', '自行車社', 'Câu lạc bộ đạp xe'),
    description: b('Bike safety, group rides, and endurance training.', '自行車安全、團體騎行與耐力訓練。', 'An toàn khi đạp xe, đi xe theo nhóm và rèn sức bền.'),
    schoolIds: [],
  },
  {
    id: 'running', groupId: 'sports', emoji: '🏃‍♀️',
    name: b('Running Club', '跑步社', 'Câu lạc bộ chạy bộ'),
    description: b('Jogging, pacing, and fun runs with friends.', '慢跑、配速與和朋友一起的趣味路跑。', 'Chạy bộ, giữ nhịp và chạy vui cùng bạn bè.'),
    schoolIds: [],
  },
  {
    id: 'pickleball', groupId: 'sports', emoji: '🥒',
    name: b('Pickleball Club', '匹克球社', 'Câu lạc bộ pickleball'),
    description: b('Easy-to-learn paddle sport with fast doubles games.', '好上手的拍類運動，節奏快的雙打比賽。', 'Môn thể thao dùng vợt dễ học với các trận đôi nhịp độ nhanh.'),
    schoolIds: [],
  },
  {
    id: 'musical-theatre', groupId: 'performing', emoji: '🎭',
    name: b('Musical Theatre Club', '音樂劇社', 'Câu lạc bộ nhạc kịch'),
    description: b('Singing, acting, and stage performance in one show.', '把歌唱、表演與舞台呈現結合在一場演出。', 'Ca hát, diễn xuất và biểu diễn sân khấu trong một chương trình.'),
    schoolIds: [],
  },
  {
    id: 'magic-club', groupId: 'performing', emoji: '🪄',
    name: b('Magic & Illusion Club', '魔術社', 'Câu lạc bộ ảo thuật'),
    description: b('Card tricks, sleight of hand, and stage confidence.', '紙牌魔術、手法技巧與舞台自信。', 'Mánh bài, kỹ thuật tay và sự tự tin trên sân khấu.'),
    schoolIds: [],
  },
  {
    id: 'cultural-dance', groupId: 'performing', emoji: '🩰',
    name: b('Cultural Dance Club', '文化舞蹈社', 'Câu lạc bộ múa văn hóa'),
    description: b('Traditional and folk dances from different cultures.', '來自不同文化的傳統與民俗舞蹈。', 'Các điệu múa truyền thống và dân gian từ nhiều nền văn hóa.'),
    schoolIds: [],
  },
  {
    id: 'spoken-word', groupId: 'performing', emoji: '🎤',
    name: b('Spoken Word & Poetry Club', '朗誦與詩歌社', 'Câu lạc bộ thơ & đọc diễn cảm'),
    description: b('Poetry, storytelling, and expressive performances.', '詩歌、說故事與富有表現力的演出。', 'Thơ, kể chuyện và biểu diễn giàu cảm xúc.'),
    schoolIds: [],
  },
  {
    id: 'ukulele', groupId: 'music', emoji: '🎸',
    name: b('Ukulele Club', '烏克麗麗社', 'Câu lạc bộ ukulele'),
    description: b('Easy chords, sing-alongs, and small group jams.', '簡單和弦、一起唱歌與小組合奏。', 'Hợp âm dễ, cùng hát và chơi nhạc theo nhóm nhỏ.'),
    schoolIds: [],
  },
  {
    id: 'percussion', groupId: 'music', emoji: '🥁',
    name: b('Percussion & Drums Club', '打擊樂與鼓社', 'Câu lạc bộ trống & nhạc cụ gõ'),
    description: b('Rhythm drills, drum circles, and ensemble beats.', '節奏練習、鼓圈與合奏節拍。', 'Luyện nhịp, vòng tròn trống và hòa tấu tiết tấu.'),
    schoolIds: [],
  },
  {
    id: 'songwriting', groupId: 'music', emoji: '🎼',
    name: b('Songwriting Club', '歌曲創作社', 'Câu lạc bộ sáng tác nhạc'),
    description: b('Lyrics, melodies, and sharing original songs.', '歌詞、旋律與分享原創歌曲。', 'Lời bài hát, giai điệu và chia sẻ những ca khúc tự sáng tác.'),
    schoolIds: [],
  },
  {
    id: 'kpop-vocal', groupId: 'music', emoji: '🎧',
    name: b('K-Pop Vocal & Performance Club', 'K-Pop 歌唱與表演社', 'Câu lạc bộ hát & biểu diễn K-Pop'),
    description: b('Vocal practice, harmonies, and K-Pop stage covers.', '歌唱練習、和聲與 K-Pop 舞台翻唱。', 'Luyện hát, hòa âm và cover sân khấu K-Pop.'),
    schoolIds: [],
  },
  {
    id: 'math-club', groupId: 'academic', emoji: '🧮',
    name: b('Math Club', '數學社', 'Câu lạc bộ toán học'),
    description: b('Puzzles, contests, and creative problem solving.', '謎題、競賽與創意思考解題。', 'Câu đố, cuộc thi và giải quyết vấn đề sáng tạo.'),
    schoolIds: [],
  },
  {
    id: 'creative-writing', groupId: 'academic', emoji: '✍️',
    name: b('Creative Writing Club', '創意寫作社', 'Câu lạc bộ viết sáng tạo'),
    description: b('Stories, poems, and sharing your own writing.', '故事、詩與分享自己的作品。', 'Truyện, thơ và chia sẻ những bài viết của riêng bạn.'),
    schoolIds: [],
  },
  {
    id: 'environmental-science', groupId: 'academic', emoji: '🌍',
    name: b('Environmental Science Club', '環境科學社', 'Câu lạc bộ khoa học môi trường'),
    description: b('Climate, ecosystems, and hands-on eco projects.', '氣候、生態系與動手做環保專題。', 'Khí hậu, hệ sinh thái và các dự án môi trường thực hành.'),
    schoolIds: [],
  },
  {
    id: 'history-society', groupId: 'academic', emoji: '🏺',
    name: b('History Society', '歷史社', 'Câu lạc bộ lịch sử'),
    description: b('Stories from the past, artifacts, and history games.', '過去的故事、文物與歷史遊戲。', 'Những câu chuyện quá khứ, hiện vật và trò chơi lịch sử.'),
    schoolIds: [],
  },
  {
    id: 'entrepreneurship', groupId: 'academic', emoji: '💡',
    name: b('Entrepreneurship Club', '創業與創新社', 'Câu lạc bộ khởi nghiệp'),
    description: b('Business ideas, teamwork, and simple startup projects.', '商業點子、團隊合作與簡單的新創專案。', 'Ý tưởng kinh doanh, làm việc nhóm và các dự án khởi nghiệp đơn giản.'),
    schoolIds: [],
  },
  {
    id: 'public-speaking', groupId: 'academic', emoji: '🎙️',
    name: b('Public Speaking Club', '演講社', 'Câu lạc bộ hùng biện'),
    description: b('Confidence, storytelling, and speaking on stage.', '自信、說故事與舞台表達。', 'Sự tự tin, kể chuyện và nói trước đám đông.'),
    schoolIds: [],
  },
  {
    id: 'quiz-bowl', groupId: 'academic', emoji: '❓',
    name: b('Quiz Bowl & Trivia Club', '知識問答社', 'Câu lạc bộ đố vui kiến thức'),
    description: b('Fast-paced trivia, teamwork, and friendly competitions.', '快節奏問答、團隊合作與友善競賽。', 'Đố vui nhanh, làm việc nhóm và các cuộc thi thân thiện.'),
    schoolIds: [],
  },
  {
    id: 'model-un', groupId: 'academic', emoji: '🌐',
    name: b('Model United Nations (MUN)', '模擬聯合國社', 'Câu lạc bộ Mô phỏng Liên Hợp Quốc'),
    description: b('Diplomacy, global issues, and respectful debate.', '外交、全球議題與有禮辯論。', 'Ngoại giao, các vấn đề toàn cầu và tranh luận tôn trọng.'),
    schoolIds: [],
  },
  {
    id: 'calligraphy', groupId: 'arts', emoji: '🖋️',
    name: b('Calligraphy & Lettering Club', '書法與字體設計社', 'Câu lạc bộ thư pháp & chữ viết'),
    description: b('Beautiful letters, brush strokes, and creative fonts.', '漂亮字體、筆畫練習與創意字型。', 'Chữ viết đẹp, nét bút và kiểu chữ sáng tạo.'),
    schoolIds: [],
  },
  {
    id: 'animation', groupId: 'arts', emoji: '🎞️',
    name: b('Animation Club', '動畫社', 'Câu lạc bộ hoạt hình'),
    description: b('Stop-motion, 2D sketches, and short animated stories.', '定格動畫、2D 草圖與短篇動畫故事。', 'Hoạt hình stop-motion, phác thảo 2D và truyện hoạt hình ngắn.'),
    schoolIds: [],
  },
  {
    id: 'film-making', groupId: 'arts', emoji: '🎬',
    name: b('Film Making Club', '影片製作社', 'Câu lạc bộ làm phim'),
    description: b('Script, shoot, and edit short films with friends.', '編劇、拍攝並和朋友一起剪輯短片。', 'Viết kịch bản, quay và dựng phim ngắn cùng bạn bè.'),
    schoolIds: [],
  },
  {
    id: 'pottery', groupId: 'arts', emoji: '🏺',
    name: b('Pottery & Ceramics Club', '陶藝社', 'Câu lạc bộ gốm'),
    description: b('Clay shaping, glazing, and handmade pottery.', '黏土塑形、上釉與手作陶器。', 'Nặn đất sét, tráng men và làm gốm thủ công.'),
    schoolIds: [],
  },
  {
    id: 'graphic-design', groupId: 'arts', emoji: '🖥️',
    name: b('Graphic Design Club', '平面設計社', 'Câu lạc bộ thiết kế đồ họa'),
    description: b('Posters, logos, and digital design basics.', '海報、標誌與數位設計基礎。', 'Áp phích, logo và kiến thức cơ bản về thiết kế số.'),
    schoolIds: [],
  },
  {
    id: 'handicraft', groupId: 'arts', emoji: '🧶',
    name: b('Handicraft Club', '手工藝社', 'Câu lạc bộ thủ công'),
    description: b('DIY crafts, gifts, and creative handmade projects.', 'DIY 手作、禮物與創意手作專案。', 'Đồ thủ công tự làm, quà tặng và các dự án handmade sáng tạo.'),
    schoolIds: [],
  },
  {
    id: 'fashion-design', groupId: 'arts', emoji: '👗',
    name: b('Fashion & Upcycling Club', '時尚與再造設計社', 'Câu lạc bộ thời trang & tái chế'),
    description: b('Design outfits, restyle clothes, and upcycle materials.', '設計服裝、改造衣物與材料再利用。', 'Thiết kế trang phục, làm mới quần áo và tái chế vật liệu.'),
    schoolIds: [],
  },
  {
    id: 'manga-art', groupId: 'arts', emoji: '✏️',
    name: b('Manga & Illustration Club', '漫畫與插畫社', 'Câu lạc bộ manga & minh họa'),
    description: b('Character design, comics, and illustration practice.', '角色設計、漫畫與插畫練習。', 'Thiết kế nhân vật, truyện tranh và luyện minh họa.'),
    schoolIds: [],
  },
  {
    id: 'eco-club', groupId: 'service', emoji: '♻️',
    name: b('Eco & Sustainability Club', '環保與永續社', 'Câu lạc bộ xanh & bền vững'),
    description: b('Recycling, campus cleanups, and green projects.', '回收、校園清潔與綠色專案。', 'Tái chế, dọn dẹp khuôn viên và các dự án xanh.'),
    schoolIds: [],
  },
  {
    id: 'peer-mentoring', groupId: 'service', emoji: '🤝',
    name: b('Peer Mentoring Club', '同儕輔導社', 'Câu lạc bộ cố vấn đồng trang lứa'),
    description: b('Support classmates, study buddies, and friendly guidance.', '支持同學、讀書夥伴與友善協助。', 'Hỗ trợ bạn học, bạn học cùng và hướng dẫn thân thiện.'),
    schoolIds: [],
  },
  {
    id: 'community-service', groupId: 'service', emoji: '🫶',
    name: b('Community Service Club', '社區服務社', 'Câu lạc bộ phục vụ cộng đồng'),
    description: b('Volunteer projects and helping the local community.', '志工專案與幫助在地社區。', 'Các dự án tình nguyện và giúp đỡ cộng đồng địa phương.'),
    schoolIds: [],
  },
  {
    id: 'first-aid', groupId: 'service', emoji: '⛑️',
    name: b('First Aid & Safety Club', '急救與安全社', 'Câu lạc bộ sơ cứu & an toàn'),
    description: b('Basic first aid, safety drills, and emergency readiness.', '基本急救、安全演練與緊急應變準備。', 'Sơ cứu cơ bản, diễn tập an toàn và sẵn sàng ứng phó khẩn cấp.'),
    schoolIds: [],
  },
  {
    id: 'library-helpers', groupId: 'service', emoji: '📖',
    name: b('Library Helpers Club', '圖書館服務社', 'Câu lạc bộ tình nguyện thư viện'),
    description: b('Book care, reading events, and library support.', '書籍整理、閱讀活動與圖書館協助。', 'Chăm sóc sách, sự kiện đọc sách và hỗ trợ thư viện.'),
    schoolIds: [],
  },
  {
    id: 'campus-media-team', groupId: 'service', emoji: '📣',
    name: b('Campus Media Team', '校園媒體小組', 'Đội truyền thông học đường'),
    description: b('School news, announcements, and event coverage.', '校園新聞、公告與活動報導。', 'Tin tức trường, thông báo và đưa tin sự kiện.'),
    schoolIds: [],
  },
  {
    id: 'green-school', groupId: 'service', emoji: '🌿',
    name: b('Green School Project', '綠色校園專案社', 'Dự án trường học xanh'),
    description: b('Tree planting, waste reduction, and green campaigns.', '植樹、減廢與綠色行動。', 'Trồng cây, giảm rác thải và các chiến dịch xanh.'),
    schoolIds: [],
  },
];

// Assign each club to one school for demo/color-coding.
// Balanced & deterministic: sorted clubs are distributed round-robin across schools.
// The SCHOOLS list itself is unchanged.
const _schoolIds = SCHOOLS.map((s) => s.id);
const _sortedClubs = [...CLUBS].sort((a, b) => a.id.localeCompare(b.id));
_sortedClubs.forEach((club, i) => {
  club.schoolIds = [_schoolIds[i % _schoolIds.length]];
});

// Cleaned demo events (no fake clubs)
export const SEED_EVENTS = [];

export const getClub = (id) => CLUBS.find((c) => c.id === id);
export const getGroup = (id) => GROUPS.find((g) => g.id === id);
export const getSchool = (id) => SCHOOLS.find((s) => s.id === id);
export const getClubByHobby = (hobbyId) => CLUBS.find((c) => c.hobbyId === hobbyId);

// Filter clubs by school id:
export const getClubsForSchool = (schoolId) =>
  CLUBS.filter((c) => !schoolId || !c.schoolIds || c.schoolIds.includes(schoolId));

const CATEGORY_TO_GROUP = {
  crafts: 'arts',
  media: 'arts',
  music: 'music',
  language: 'academic',
  nature: 'arts',
  tech: 'academic',
  games: 'academic',
  sports: 'sports',
  food: 'arts',
  culture: 'service',
};

export function communityUrlForCategory(category) {
  const groupId = CATEGORY_TO_GROUP[category];
  return groupId ? `/community?group=${groupId}` : '/community';
}

export function getClubSchoolId(club) {
  return club?.schoolIds?.[0] ?? null;
}

// Stable color per school for badges/color-coding.
export function schoolColor(schoolId) {
  if (!schoolId) {
    return { hue: 210, soft: 'hsl(210 20% 92%)', border: 'hsl(210 15% 55%)', text: 'hsl(210 25% 30%)' };
  }
  let h = 0;
  for (let i = 0; i < schoolId.length; i += 1) h = (h * 31 + schoolId.charCodeAt(i)) | 0;
  const hue = ((h % 360) + 360) % 360;
  return {
    hue,
    soft: `hsl(${hue} 70% 93%)`,
    border: `hsl(${hue} 55% 48%)`,
    text: `hsl(${hue} 55% 28%)`,
  };
}

