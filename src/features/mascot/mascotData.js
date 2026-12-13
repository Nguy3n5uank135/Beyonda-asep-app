// All mascot content lives here: looks, scripted replies, safety lists.
// Strings are { en, 'zh-TW', vi, id, ko } objects. "{name}" is replaced with the mascot's name when shown.
// b(en, zh-TW, vi, id, ko). Missing languages fall back to English.
const b = (en, zh, vi, id, ko) => ({
  en,
  'zh-TW': zh,
  vi: vi ?? en,
  id: id ?? en,
  ko: ko ?? en,
});

export const MASCOTS = [
  { id: 'fox', emoji: '🦊', hue: 28 },
  { id: 'panda', emoji: '🐼', hue: 200 },
  { id: 'frog', emoji: '🐸', hue: 130 },
  { id: 'owl', emoji: '🦉', hue: 270 },
];

export const DEFAULT_NAME = 'Beyo';
export const NAME_MAX = 16;

export const MOODS = [
  { level: 1, emoji: '😢' },
  { level: 2, emoji: '😕' },
  { level: 3, emoji: '😐' },
  { level: 4, emoji: '🙂' },
  { level: 5, emoji: '😄' },
];

// TODO (teacher): add VERIFIED local helplines here. Never guess numbers.
// Example shape: { name: b('School counsellor', '學校輔導老師'), contact: 'room 204' }
export const HELPLINES = [];

// Very small starter lists. The team and a teacher should extend both.
const BLOCKED = ['fuck', 'shit', 'bitch', 'asshole'];
const CRISIS = [
  // English
  'kill myself', 'suicide', 'end my life', 'want to die', 'hurt myself', 'self harm', 'self-harm',
  // 繁體中文
  '不想活', '自殺', '想死', '傷害自己', '自殘',
  // Tiếng Việt
  'tự tử', 'tự sát', 'muốn chết', 'không muốn sống', 'kết thúc cuộc đời', 'làm đau bản thân', 'tự làm đau', 'tự hại',
  // Bahasa Indonesia
  'bunuh diri', 'ingin mati', 'mau mati', 'mengakhiri hidup', 'menyakiti diri', 'melukai diri',
  // 한국어
  '자살', '죽고 싶', '죽고싶', '죽을래', '자해', '스스로 해치',
];

export function isBlocked(text) {
  const s = text.toLowerCase();
  return BLOCKED.some((w) => s.includes(w));
}

export const UI = {
  title: b('Your companion', '你的小夥伴', 'Bạn đồng hành của bạn', 'Pendampingmu', '나의 친구'),
  setupTitle: b('Meet your companion', '認識你的小夥伴', 'Gặp bạn đồng hành của bạn', 'Kenali pendampingmu', '나의 친구를 만나 보세요'),
  pickLook: b('Pick a look', '選一個外型', 'Chọn một diện mạo', 'Pilih tampilan', '모습을 골라 보세요'),
  nameLabel: b('Give it a name', '幫牠取個名字', 'Đặt tên cho bạn ấy', 'Beri nama', '이름을 지어 주세요'),
  nameHint: b(
    'Use a nickname, not your real name.',
    '請用暱稱，不要用真實姓名。',
    'Hãy dùng biệt danh, không dùng tên thật của bạn.',
    'Gunakan nama panggilan, bukan nama aslimu.',
    '실명 말고 닉네임을 사용해 주세요.'
  ),
  nameBlocked: b(
    "Let's pick a different name.",
    '換一個名字吧。',
    'Mình chọn một cái tên khác nhé.',
    'Yuk pilih nama yang lain.',
    '다른 이름을 골라 볼까요?'
  ),
  save: b('Save', '儲存', 'Lưu', 'Simpan', '저장'),
  saved: b('Saved ✓', '已儲存 ✓', 'Đã lưu ✓', 'Tersimpan ✓', '저장됨 ✓'),
  placeholder: b('Say something…', '說點什麼…', 'Hãy nói gì đó…', 'Ketik sesuatu…', '무엇이든 말해 보세요…'),
  send: b('Send', '送出', 'Gửi', 'Kirim', '보내기'),
  open: b('Open chat', '開啟聊天', 'Mở cuộc trò chuyện', 'Buka obrolan', '채팅 열기'),
  close: b('Close', '關閉', 'Đóng', 'Tutup', '닫기'),
  moodLabel: b('How are you feeling?', '你現在心情如何？', 'Bạn đang cảm thấy thế nào?', 'Bagaimana perasaanmu?', '지금 기분이 어때요?'),
  disclaimer: b(
    '{name} is a friendly helper, not a therapist. Mood check-ins stay on this device.',
    '{name} 是友善的小幫手，不是心理師。心情紀錄只會留在這台裝置上。',
    '{name} là một người bạn hỗ trợ thân thiện, không phải chuyên gia trị liệu. Các lần kiểm tra tâm trạng chỉ được lưu trên thiết bị này.',
    '{name} adalah teman yang ramah, bukan terapis. Catatan suasana hati hanya tersimpan di perangkat ini.',
    '{name}은(는) 친근한 도우미일 뿐, 상담 전문가가 아니에요. 기분 체크 기록은 이 기기에만 저장돼요.'
  ),
  noHelplines: b(
    'Ask a teacher or your school counsellor who you can call or visit.',
    '請詢問老師或學校輔導老師，可以聯絡或找誰幫忙。',
    'Hãy hỏi thầy cô hoặc cố vấn học đường xem bạn có thể gọi hoặc đến gặp ai.',
    'Tanyakan kepada guru atau konselor sekolahmu siapa yang bisa kamu hubungi atau temui.',
    '선생님이나 학교 상담 선생님께 누구에게 연락하거나 찾아가면 되는지 물어보세요.'
  ),
};

export const CHIPS = [
  { id: 'bored', label: b("I'm bored", '我好無聊', 'Mình chán quá', 'Aku bosan', '심심해요') },
  { id: 'hobby', label: b('Find a hobby', '找個興趣', 'Tìm một sở thích', 'Cari hobi', '취미 찾기') },
  { id: 'people', label: b('Find people', '找同好', 'Tìm bạn cùng sở thích', 'Cari teman sehobi', '친구 찾기') },
  { id: 'mood', label: b('Check in', '心情小檢查', 'Kiểm tra tâm trạng', 'Cek suasana hati', '기분 체크') },
];

const FINDER = {
  to: '/hobbies/finder',
  label: b('Open the hobby finder', '打開興趣探索器', 'Mở công cụ tìm sở thích', 'Buka pencari hobi', '취미 찾기 열기'),
};
const CLUBS = {
  to: '/community',
  label: b('Browse clubs', '看看社團', 'Xem các câu lạc bộ', 'Lihat klub', '동아리 둘러보기'),
};

// Each reply is a list of messages. Optional: link, moodPicker, showHelplines.
export const REPLIES = {
  greeting: [
    {
      from: 'mascot',
      text: b(
        "Hi! I'm {name}. I can suggest something to do, help you find people, or check in on how you feel. What sounds good?",
        '嗨！我是 {name}。我可以推薦你做點什麼、幫你找同好，或問問你今天心情如何。想從哪裡開始呢？',
        'Xin chào! Mình là {name}. Mình có thể gợi ý việc để làm, giúp bạn tìm bạn cùng sở thích, hoặc hỏi thăm tâm trạng của bạn. Bạn muốn bắt đầu từ đâu?',
        'Hai! Aku {name}. Aku bisa menyarankan hal yang seru untuk dilakukan, membantumu menemukan teman, atau menanyakan perasaanmu. Mau mulai dari mana?',
        '안녕! 나는 {name}이야. 할 만한 일을 추천하거나, 친구 찾는 걸 돕거나, 기분을 물어볼 수 있어. 뭐부터 해 볼까?'
      ),
    },
  ],
  bored: [
    {
      from: 'mascot',
      text: b(
        'Bored is a great time to try something new, away from the screen. How about a hobby you have never tried?',
        '無聊正是嘗試新事物的好時機，也可以暫時離開螢幕。要不要試試一個你沒玩過的興趣？',
        'Khi chán là lúc tuyệt vời để thử điều mới, rời xa màn hình một chút. Bạn thử một sở thích chưa từng làm nhé?',
        'Saat bosan adalah waktu yang pas untuk mencoba hal baru, jauh dari layar. Bagaimana kalau mencoba hobi yang belum pernah kamu coba?',
        '심심할 때는 화면에서 벗어나 새로운 걸 시도해 보기 딱 좋아. 한 번도 안 해 본 취미를 해 볼래?'
      ),
      link: FINDER,
    },
  ],
  hobby: [
    {
      from: 'mascot',
      text: b(
        "Let's find one together. Spin the finder and see what lands. No pressure to stick with it!",
        '一起來找吧。轉轉看探索器，看會抽到什麼。不用一定要堅持！',
        'Cùng tìm nhé. Quay thử công cụ tìm sở thích xem trúng gì. Không cần phải theo đuổi lâu dài đâu!',
        'Yuk cari bersama. Putar pencari hobi dan lihat hasilnya. Tidak harus ditekuni, kok!',
        '같이 찾아보자. 취미 찾기를 돌려서 뭐가 나오는지 보자. 꼭 계속 해야 하는 건 아니야!'
      ),
      link: FINDER,
    },
  ],
  people: [
    {
      from: 'mascot',
      text: b(
        'Clubs are an easy way to meet people who like the same things. Pick one and say hi.',
        '社團是認識同好最輕鬆的方式。選一個，打聲招呼吧。',
        'Câu lạc bộ là cách dễ nhất để gặp những người có cùng sở thích. Chọn một nơi rồi chào mọi người nhé.',
        'Klub adalah cara mudah untuk bertemu orang yang punya minat sama. Pilih satu dan sapa mereka.',
        '동아리는 같은 걸 좋아하는 친구를 만나는 가장 쉬운 방법이야. 하나 골라서 인사해 봐.'
      ),
      link: CLUBS,
    },
  ],
  mood: [
    {
      from: 'mascot',
      text: b(
        'Quick check-in, just for you. Only this device sees it. How are you feeling right now?',
        '來個小檢查，只給你自己。只有這台裝置看得到。你現在心情如何？',
        'Kiểm tra nhanh, chỉ dành cho riêng bạn. Chỉ thiết bị này nhìn thấy. Bây giờ bạn cảm thấy thế nào?',
        'Cek singkat, hanya untukmu. Hanya perangkat ini yang bisa melihatnya. Bagaimana perasaanmu sekarang?',
        '잠깐 기분 체크, 너만을 위한 거야. 이 기기에서만 볼 수 있어. 지금 기분이 어때?'
      ),
      moodPicker: true,
    },
  ],
  help: [
    {
      from: 'mascot',
      text: b(
        'I can suggest hobbies, point you to clubs, and check in on your mood. My replies are pre-written, so I work offline and nothing you type leaves your device.',
        '我可以推薦興趣、帶你找社團，也能做心情小檢查。我的回覆都是事先寫好的，所以離線也能用，你輸入的內容不會離開這台裝置。',
        'Mình có thể gợi ý sở thích, chỉ bạn các câu lạc bộ và hỏi thăm tâm trạng. Các câu trả lời của mình được viết sẵn, nên mình dùng được khi không có mạng và nội dung bạn gõ không rời khỏi thiết bị.',
        'Aku bisa menyarankan hobi, menunjukkan klub, dan menanyakan suasana hatimu. Balasanku sudah ditulis sebelumnya, jadi aku bisa bekerja offline dan apa pun yang kamu ketik tidak keluar dari perangkatmu.',
        '취미를 추천하고, 동아리를 안내하고, 기분을 물어볼 수 있어. 내 답변은 미리 써 둔 거라 오프라인에서도 되고, 네가 입력한 내용은 기기 밖으로 나가지 않아.'
      ),
    },
  ],
  thanks: [
    {
      from: 'mascot',
      text: b('Anytime! 😊', '不客氣！😊', 'Không có gì đâu! 😊', 'Sama-sama! 😊', '언제든지! 😊'),
    },
  ],
  blocked: [
    {
      from: 'mascot',
      text: b(
        "Let's keep it kind. I'm happy to chat about hobbies or how your day is going.",
        '我們好好說話吧。我很樂意聊聊興趣，或你今天過得如何。',
        'Mình nói chuyện tử tế nhé. Mình rất vui được trò chuyện về sở thích hay ngày hôm nay của bạn.',
        'Yuk bicara dengan baik. Aku senang mengobrol tentang hobi atau bagaimana harimu.',
        '우리 예쁜 말을 쓰자. 취미나 오늘 하루 이야기라면 언제든 좋아.'
      ),
    },
  ],
  fallback: [
    {
      from: 'mascot',
      text: b(
        'I only understand a few things so far. Try one of the buttons below!',
        '我目前只聽得懂一些事情。試試下面的按鈕吧！',
        'Hiện tại mình mới hiểu được một vài điều thôi. Bạn thử một trong các nút bên dưới nhé!',
        'Sejauh ini aku baru mengerti beberapa hal. Coba salah satu tombol di bawah ini!',
        '아직은 몇 가지만 알아들을 수 있어. 아래 버튼 중 하나를 눌러 봐!'
      ),
    },
  ],
  crisis: [
    {
      from: 'mascot',
      text: b(
        "I'm really glad you told me. That sounds heavy, and you deserve support from a real person. Please talk to a trusted adult, like a parent, a teacher or a school counsellor, as soon as you can. If you are in danger right now, contact your local emergency services.",
        '很高興你願意說出來。這聽起來很沉重，你值得有真人來陪伴你。請盡快跟信任的大人談談，例如家長、老師或學校輔導老師。如果你現在有危險，請聯絡當地的緊急服務。',
        'Mình rất vui vì bạn đã nói với mình. Chuyện này nghe thật nặng nề, và bạn xứng đáng nhận được sự giúp đỡ từ một người thật. Hãy nói chuyện với một người lớn đáng tin cậy, như bố mẹ, thầy cô hoặc cố vấn học đường, càng sớm càng tốt. Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy liên hệ dịch vụ khẩn cấp tại địa phương.',
        'Aku senang sekali kamu mau bercerita. Itu terdengar berat, dan kamu berhak mendapat dukungan dari orang sungguhan. Tolong bicara dengan orang dewasa yang kamu percaya, seperti orang tua, guru, atau konselor sekolah, secepat mungkin. Jika kamu dalam bahaya sekarang, hubungi layanan darurat setempat.',
        '말해 줘서 정말 고마워. 많이 힘들 것 같고, 너는 진짜 사람에게서 도움을 받을 자격이 있어. 부모님, 선생님, 학교 상담 선생님처럼 믿을 수 있는 어른에게 가능한 한 빨리 이야기해 줘. 지금 위험한 상황이라면 지역 응급 서비스에 바로 연락해 줘.'
      ),
      showHelplines: true,
    },
  ],
};

export const MOOD_REPLIES = {
  low: [
    {
      from: 'mascot',
      text: b(
        'Thanks for being honest. Hard days happen. If it keeps feeling heavy, talking to a trusted adult or a school counsellor can really help.',
        '謝謝你誠實告訴我。難過的日子難免會有。如果這種感覺持續很沉重，跟信任的大人或學校輔導老師談談會很有幫助。',
        'Cảm ơn bạn đã thành thật. Ai cũng có những ngày khó khăn. Nếu cảm giác nặng nề cứ kéo dài, nói chuyện với một người lớn đáng tin cậy hoặc cố vấn học đường sẽ giúp ích rất nhiều.',
        'Terima kasih sudah jujur. Hari yang berat memang kadang datang. Kalau perasaan berat ini terus berlanjut, bicara dengan orang dewasa yang kamu percaya atau konselor sekolah bisa sangat membantu.',
        '솔직하게 말해 줘서 고마워. 힘든 날도 있는 법이야. 계속 마음이 무겁다면 믿을 수 있는 어른이나 학교 상담 선생님과 이야기해 보는 게 큰 도움이 될 거야.'
      ),
      showHelplines: true,
    },
  ],
  mid: [
    {
      from: 'mascot',
      text: b(
        'Okay is okay. A small offline thing can shift the day. Want an idea?',
        '普通也沒關係。做一件小小的離線小事，可能會讓今天不一樣。要不要一個點子？',
        'Bình thường cũng không sao cả. Một việc nhỏ không cần màn hình có thể làm ngày hôm nay khác đi. Bạn muốn một gợi ý không?',
        'Biasa saja itu tidak apa-apa. Satu hal kecil di luar layar bisa mengubah harimu. Mau ide?',
        '그저 그런 날도 괜찮아. 화면 밖의 작은 일 하나가 하루를 바꿔 줄 수도 있어. 아이디어 하나 줄까?'
      ),
      link: FINDER,
    },
  ],
  high: [
    {
      from: 'mascot',
      text: b(
        'Love that! Want to use the good mood for something with other people?',
        '太棒了！想把好心情拿來和大家一起做點什麼嗎？',
        'Tuyệt quá! Bạn có muốn dùng tâm trạng tốt này để làm gì đó cùng mọi người không?',
        'Keren! Mau memakai suasana hati yang baik ini untuk melakukan sesuatu bersama orang lain?',
        '너무 좋다! 이 좋은 기분으로 다른 친구들과 뭔가 같이 해 볼래?'
      ),
      link: CLUBS,
    },
  ],
};

export function moodReplyFor(level) {
  if (level <= 2) return MOOD_REPLIES.low;
  if (level === 3) return MOOD_REPLIES.mid;
  return MOOD_REPLIES.high;
}

// Decide which scripted reply fits what the user typed. Crisis is always checked first.
// Note: \b only works for English letters, so other languages use plain substring matching.
export function detectIntent(raw) {
  const s = raw.toLowerCase();
  if (CRISIS.some((w) => s.includes(w))) return 'crisis';
  if (isBlocked(s)) return 'blocked';
  if (/bored|boring|nothing to do|無聊|沒事做|chán|không có gì làm|bosan|gabut|심심|지루/.test(s)) return 'bored';
  if (/hobby|hobbies|try something|興趣|嗜好|sở thích|hobi|취미/.test(s)) return 'hobby';
  if (/friend|people|club|lonely|同好|朋友|社團|bạn bè|câu lạc bộ|cô đơn|teman|klub|kesepian|친구|동아리|외로/.test(s)) return 'people';
  if (/mood|feel|check.?in|sad|anxious|stress|心情|難過|焦慮|壓力|tâm trạng|cảm thấy|buồn|lo lắng|căng thẳng|suasana hati|perasaan|sedih|cemas|stres|기분|우울|불안|스트레스/.test(s)) return 'mood';
  if (/help|what can you|幫助|你能做什麼|giúp|bantu|도움|도와/.test(s)) return 'help';
  if (/thank|謝|cảm ơn|terima kasih|makasih|고마|감사/.test(s)) return 'thanks';
  if (/^(hi|hello|hey)\b|^(嗨|你好|哈囉|xin chào|chào|halo|hai|hei|안녕)/.test(s)) return 'greeting';
  return 'fallback';
}