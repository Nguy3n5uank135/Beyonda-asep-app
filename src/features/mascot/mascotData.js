// All mascot content lives here: looks, scripted replies, safety lists.
// Strings are { en, 'zh-TW', vi, ko, id, th } objects. "{name}" is replaced with the mascot's name when shown.
const b = (en, zh, vi = en, ko = en, id = en, th = en) => ({ en, 'zh-TW': zh, vi, ko, id, th });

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

// Very small starter lists. The team and a teacher should extend both (and add Chinese words).
const BLOCKED = ['fuck', 'shit', 'bitch', 'asshole'];
const CRISIS = [
  'kill myself', 'suicide', 'end my life', 'want to die', 'hurt myself', 'self harm', 'self-harm',
  '不想活', '自殺', '想死', '傷害自己', '自殘',
  'tự tử', 'muốn chết', 'tự làm hại',
  '자살', '죽고 싶', '자해',
  'bunuh diri', 'ingin mati', 'menyakiti diri',
  'ฆ่าตัวตาย', 'อยากตาย', 'ทำร้ายตัวเอง',
];

export function isBlocked(text) {
  const s = text.toLowerCase();
  return BLOCKED.some((w) => s.includes(w));
}

export const UI = {
  title: b('Your companion', '你的小夥伴', 'Người bạn đồng hành của bạn', '나의 친구', 'Temanmu', 'เพื่อนของคุณ'),
  setupTitle: b('Meet your companion', '認識你的小夥伴', 'Gặp người bạn đồng hành của bạn', '나의 친구 만나기', 'Kenali temanmu', 'พบกับเพื่อนของคุณ'),
  pickLook: b('Pick a look', '選一個外型', 'Chọn ngoại hình', '모습 고르기', 'Pilih tampilan', 'เลือกหน้าตา'),
  nameLabel: b('Give it a name', '幫牠取個名字', 'Đặt tên cho bạn ấy', '이름 지어주기', 'Beri nama', 'ตั้งชื่อให้'),
  nameHint: b('Use a nickname, not your real name.', '請用暱稱，不要用真實姓名。', 'Hãy dùng biệt danh, không dùng tên thật.', '실명이 아니라 별명을 사용해 주세요.', 'Gunakan nama panggilan, bukan nama asli.', 'ใช้ชื่อเล่น ไม่ใช่ชื่อจริง'),
  nameBlocked: b("Let's pick a different name.", '換一個名字吧。', 'Hãy chọn một tên khác nhé.', '다른 이름을 골라 볼까요?', 'Pilih nama lain, ya.', 'ลองตั้งชื่ออื่นนะ'),
  save: b('Save', '儲存', 'Lưu', '저장', 'Simpan', 'บันทึก'),
  saved: b('Saved ✓', '已儲存 ✓', 'Đã lưu ✓', '저장됨 ✓', 'Tersimpan ✓', 'บันทึกแล้ว ✓'),
  placeholder: b('Say something…', '說點什麼…', 'Nói gì đó…', '무언가 말해 보세요…', 'Katakan sesuatu…', 'พูดอะไรสักอย่าง…'),
  send: b('Send', '送出', 'Gửi', '보내기', 'Kirim', 'ส่ง'),
  open: b('Open chat', '開啟聊天', 'Mở trò chuyện', '채팅 열기', 'Buka chat', 'เปิดแชต'),
  close: b('Close', '關閉', 'Đóng', '닫기', 'Tutup', 'ปิด'),
  moodLabel: b('How are you feeling?', '你現在心情如何？', 'Bạn đang cảm thấy thế nào?', '지금 기분이 어때요?', 'Bagaimana perasaanmu?', 'ตอนนี้คุณรู้สึกอย่างไร?'),
  disclaimer: b(
    '{name} is a friendly helper, not a therapist. Mood check-ins stay on this device.',
    '{name} 是友善的小幫手，不是心理師。心情紀錄只會留在這台裝置上。',
    '{name} là người bạn trợ giúp thân thiện, không phải chuyên gia trị liệu. Dữ liệu tâm trạng chỉ lưu trên thiết bị này.',
    '{name}은(는) 친절한 도우미이지 상담사가 아니에요. 기분 기록은 이 기기에만 저장돼요.',
    '{name} adalah teman yang membantu, bukan terapis. Catatan suasana hati hanya disimpan di perangkat ini.',
    '{name} เป็นผู้ช่วยที่เป็นมิตร ไม่ใช่นักบำบัด การเช็กอินอารมณ์จะอยู่ในอุปกรณ์นี้เท่านั้น'
  ),
  noHelplines: b(
    'Ask a teacher or your school counsellor who you can call or visit.',
    '請詢問老師或學校輔導老師，可以聯絡或找誰幫忙。',
    'Hãy hỏi giáo viên hoặc cố vấn học đường xem bạn có thể gọi hoặc gặp ai.',
    '누구에게 연락하거나 찾아갈 수 있는지 선생님이나 학교 상담 선생님께 물어보세요.',
    'Tanyakan ke guru atau konselor sekolah siapa yang bisa kamu hubungi atau temui.',
    'ถามครูหรือที่ปรึกษาของโรงเรียนว่าคุณสามารถโทรหรือไปหาคนไหนได้บ้าง'
  ),
};

export const CHIPS = [
  { id: 'bored', label: b("I'm bored", '我好無聊', 'Mình chán quá', '심심해요', 'Aku bosan', 'เบื่อจัง') },
  { id: 'hobby', label: b('Find a hobby', '找個興趣', 'Tìm một sở thích', '취미 찾기', 'Cari hobi', 'หางานอดิเรก') },
  { id: 'people', label: b('Find people', '找同好', 'Tìm bạn bè', '친구 찾기', 'Cari teman', 'หาเพื่อน') },
  { id: 'mood', label: b('Check in', '心情小檢查', 'Kiểm tra tâm trạng', '기분 체크인', 'Cek perasaan', 'เช็กอินอารมณ์') },
];

const FINDER = { to: '/hobbies/finder', label: b('Open the hobby finder', '打開興趣探索器', 'Mở công cụ tìm sở thích', '취미 찾기 열기', 'Buka pencari hobi', 'เปิดตัวค้นหางานอดิเรก') };
const CLUBS = { to: '/community', label: b('Browse clubs', '看看社團', 'Xem các câu lạc bộ', '클럽 둘러보기', 'Lihat klub', 'ดูคลับ') };

// Each reply is a list of messages. Optional: link, moodPicker, showHelplines.
export const REPLIES = {
  greeting: [
    {
      from: 'mascot',
      text: b(
        "Hi! I'm {name}. I can suggest something to do, help you find people, or check in on how you feel. What sounds good?",
        '嗨！我是 {name}。我可以推薦你做點什麼、幫你找同好，或問問你今天心情如何。想從哪裡開始呢？',
        'Chào bạn! Mình là {name}. Mình có thể gợi ý việc để làm, giúp bạn tìm bạn bè, hoặc hỏi thăm cảm xúc của bạn. Bạn muốn bắt đầu từ đâu?',
        '안녕! 나는 {name}이야. 할 일을 추천해 주거나, 친구를 찾는 걸 도와주거나, 기분이 어떤지 체크인해 줄 수 있어. 뭐가 좋아?',
        'Hai! Aku {name}. Aku bisa menyarankan hal untuk dilakukan, membantumu menemukan teman, atau menanyakan perasaanmu. Mau mulai dari mana?',
        'สวัสดี! ฉันคือ {name} ฉันแนะนำสิ่งที่น่าทำ ช่วยหาคนที่ชอบเหมือนกัน หรือเช็กอินอารมณ์ของคุณก็ได้ อยากเริ่มจากอะไรดี?'
      ),
    },
  ],
  bored: [
    {
      from: 'mascot',
      text: b(
        'Bored is a great time to try something new, away from the screen. How about a hobby you have never tried?',
        '無聊正是嘗試新事物的好時機，也可以暫時離開螢幕。要不要試試一個你沒玩過的興趣？',
        'Chán là lúc tuyệt vời để thử điều gì đó mới, xa màn hình một chút. Thử một sở thích bạn chưa từng làm nhé?',
        '심심할 때는 화면에서 벗어나 새로운 걸 해 보기 딱 좋아요. 한 번도 해 본 적 없는 취미를 찾아볼까요?',
        'Bosan itu saat yang pas untuk mencoba hal baru, jauh dari layar. Bagaimana kalau mencoba hobi yang belum pernah kamu coba?',
        'เบื่อเป็นเวลาที่ดีในการลองอะไรใหม่ ๆ ห่างจากหน้าจอสักหน่อย ลองงานอดิเรกที่ไม่เคยทำมาก่อนไหม?'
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
        'Cùng tìm nhé. Quay công cụ tìm sở thích xem ra gì nào. Không cần ép mình phải theo lâu dài đâu!',
        '같이 찾아보자. 찾기를 돌려서 뭐가 나오는지 보자. 꼭 계속해야 한다는 부담은 없어!',
        'Ayo cari bersama. Putar pencari hobi dan lihat apa yang muncul. Tidak perlu memaksakan diri untuk terus melakukannya!',
        'มาหาด้วยกันเลย หมุนตัวค้นหาแล้วดูว่าจะได้อะไร ไม่ต้องกดดันว่าจะต้องทำต่อไปนะ!'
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
        'Câu lạc bộ là cách dễ dàng để gặp những người có cùng sở thích. Chọn một câu lạc bộ và chào nhé.',
        '클럽은 같은 걸 좋아하는 사람들을 만나는 쉬운 방법이에요. 하나 골라서 인사해 보세요.',
        'Klub adalah cara mudah untuk bertemu orang yang suka hal yang sama. Pilih satu dan sapa mereka.',
        'คลับเป็นวิธีง่าย ๆ ในการพบคนที่ชอบอะไรเหมือนกัน เลือกสักคลับแล้วทักทายดู'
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
        'Kiểm tra nhanh nhé, chỉ dành cho bạn. Chỉ thiết bị này mới thấy. Bây giờ bạn cảm thấy thế nào?',
        '나만 보는 간단한 체크인이에요. 이 기기만 볼 수 있어요. 지금 기분이 어때요?',
        'Cek cepat, hanya untukmu. Hanya perangkat ini yang bisa melihatnya. Bagaimana perasaanmu sekarang?',
        'เช็กอินเร็ว ๆ สำหรับคุณเท่านั้น มีแค่อุปกรณ์นี้ที่เห็น ตอนนี้คุณรู้สึกอย่างไร?'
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
        'Mình có thể gợi ý sở thích, chỉ bạn đến các câu lạc bộ và hỏi thăm tâm trạng. Câu trả lời của mình được viết sẵn nên hoạt động cả khi offline, và những gì bạn nhập sẽ không rời khỏi thiết bị.',
        '나는 취미를 추천하고, 클럽을 알려주고, 기분을 체크인해 줄 수 있어. 내 답변은 미리 만들어져 있어서 오프라인에서도 되고, 네가 입력한 내용은 이 기기 밖으로 나가지 않아.',
        'Aku bisa menyarankan hobi, menunjukkan klub, dan menanyakan suasana hatimu. Balasanku sudah disiapkan, jadi bisa dipakai offline dan apa pun yang kamu ketik tidak keluar dari perangkatmu.',
        'ฉันแนะนำงานอดิเรก พาไปดูคลับ และเช็กอินอารมณ์ของคุณได้ คำตอบของฉันถูกเขียนไว้ล่วงหน้าเลยใช้แบบออฟไลน์ได้ และสิ่งที่คุณพิมพ์จะไม่ออกจากอุปกรณ์นี้'
      ),
    },
  ],
  thanks: [{ from: 'mascot', text: b('Anytime! 😊', '不客氣！😊', 'Không có gì! 😊', '언제든지! 😊', 'Sama-sama! 😊', 'ยินดีเสมอ! 😊') }],
  blocked: [
    {
      from: 'mascot',
      text: b(
        "Let's keep it kind. I'm happy to chat about hobbies or how your day is going.",
        '我們好好說話吧。我很樂意聊聊興趣，或你今天過得如何。',
        'Mình nói chuyện tử tế nhé. Mình rất vui được nói về sở thích hoặc ngày hôm nay của bạn.',
        '다정하게 이야기해요. 취미나 오늘 하루 어땠는지 이야기하는 건 언제든 좋아요.',
        'Ayo tetap sopan. Aku senang ngobrol tentang hobi atau harimu.',
        'มาคุยกันดี ๆ นะ ฉันยินดีคุยเรื่องงานอดิเรกหรือวันนี้ของคุณเป็นยังไงบ้าง'
      ),
    },
  ],
  fallback: [
    {
      from: 'mascot',
      text: b(
        'I only understand a few things so far. Try one of the buttons below!',
        '我目前只聽得懂一些事情。試試下面的按鈕吧！',
        'Hiện mình mới hiểu được vài thứ thôi. Hãy thử một trong các nút bên dưới nhé!',
        '아직은 몇 가지만 이해할 수 있어요. 아래 버튼 중 하나를 눌러 보세요!',
        'Aku baru mengerti beberapa hal untuk sekarang. Coba salah satu tombol di bawah!',
        'ตอนนี้ฉันเข้าใจได้แค่บางอย่าง ลองกดปุ่มด้านล่างดูนะ!'
      ),
    },
  ],
  crisis: [
    {
      from: 'mascot',
      text: b(
        "I'm really glad you told me. That sounds heavy, and you deserve support from a real person. Please talk to a trusted adult, like a parent, a teacher or a school counsellor, as soon as you can. If you are in danger right now, contact your local emergency services.",
        '很高興你願意說出來。這聽起來很沉重，你值得有真人來陪伴你。請盡快跟信任的大人談談，例如家長、老師或學校輔導老師。如果你現在有危險，請聯絡當地的緊急服務。',
        'Mình rất biết ơn vì bạn đã nói ra. Điều đó nghe có vẻ rất nặng nề, và bạn xứng đáng được một người thật sự hỗ trợ. Hãy nói chuyện với người lớn bạn tin tưởng, như cha mẹ, giáo viên hoặc cố vấn học đường càng sớm càng tốt. Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy liên hệ dịch vụ khẩn cấp tại địa phương.',
        '말해 줘서 정말 고마워. 많이 힘들었겠다. 너는 진짜 사람에게서 도움을 받을 자격이 있어. 부모님, 선생님, 학교 상담 선생님처럼 믿을 수 있는 어른에게 가능한 한 빨리 이야기해 줘. 지금 위험한 상황이라면 가까운 긴급 서비스에 연락해.',
        'Aku senang kamu mau cerita. Itu terdengar berat, dan kamu pantas mendapat dukungan dari orang sungguhan. Tolong bicara dengan orang dewasa yang kamu percaya, seperti orang tua, guru, atau konselor sekolah, sesegera mungkin. Jika kamu dalam bahaya sekarang, hubungi layanan darurat setempat.',
        'ฉันดีใจมากที่คุณบอกฉัน มันฟังดูหนักมาก และคุณสมควรได้รับการช่วยเหลือจากคนจริง ๆ โปรดคุยกับผู้ใหญ่ที่คุณไว้ใจ เช่น พ่อแม่ ครู หรือที่ปรึกษาของโรงเรียน ให้เร็วที่สุด ถ้าตอนนี้คุณตกอยู่ในอันตราย ให้ติดต่อบริการฉุกเฉินในพื้นที่ของคุณ'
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
        'Cảm ơn bạn đã thành thật. Những ngày khó khăn là chuyện có thể xảy ra. Nếu cảm giác nặng nề cứ kéo dài, nói chuyện với người lớn tin cậy hoặc cố vấn học đường có thể giúp ích rất nhiều.',
        '솔직하게 말해 줘서 고마워. 힘든 날은 누구에게나 있어. 계속 마음이 무겁다면 믿을 수 있는 어른이나 학교 상담 선생님과 이야기해 보는 게 정말 도움이 될 수 있어.',
        'Terima kasih sudah jujur. Hari-hari sulit memang bisa terjadi. Kalau perasaan berat ini terus berlanjut, bicara dengan orang dewasa yang dipercaya atau konselor sekolah bisa sangat membantu.',
        'ขอบคุณที่พูดตรง ๆ วันที่ยากลำบากเกิดขึ้นได้ ถ้าความรู้สึกหนักอึ้งยังอยู่ต่อ การคุยกับผู้ใหญ่ที่ไว้ใจหรือที่ปรึกษาของโรงเรียนอาจช่วยได้มาก'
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
        'Ổn cũng là ổn rồi. Một việc nhỏ ngoài màn hình có thể làm ngày của bạn khác đi. Bạn muốn một gợi ý không?',
        '그냥 그런 날도 괜찮아요. 화면 밖에서 작은 일을 하나 해 보면 하루가 달라질 수 있어요. 아이디어 하나 줄까?',
        'Biasa saja juga tidak apa-apa. Hal kecil di luar layar bisa mengubah harimu. Mau satu ide?',
        'โอเคก็โอเคนะ ทำอะไรเล็ก ๆ นอกหน้าจออาจทำให้วันนี้เปลี่ยนไปได้ อยากได้ไอเดียไหม?'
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
        'Tuyệt quá! Bạn muốn dùng năng lượng tích cực này để làm gì đó cùng mọi người không?',
        '좋다! 그 기분 좋은 에너지를 다른 사람들과 함께 하는 일에 써 볼래?',
        'Senang dengarnya! Mau pakai mood bagus ini untuk melakukan sesuatu bersama orang lain?',
        'ดีจัง! อยากใช้ความรู้สึกดี ๆ นี้ไปทำอะไรกับคนอื่นไหม?'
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
export function detectIntent(raw) {
  const s = raw.toLowerCase();
  if (CRISIS.some((w) => s.includes(w))) return 'crisis';
  if (isBlocked(s)) return 'blocked';
  if (/bored|boring|nothing to do|無聊|沒事做|chán|심심|bosan|เบื่อ/.test(s)) return 'bored';
  if (/hobby|hobbies|try something|興趣|嗜好|sở thích|취미|hobi|งานอดิเรก/.test(s)) return 'hobby';
  if (/friend|people|club|lonely|同好|朋友|社團|bạn bè|câu lạc bộ|친구|클럽|teman|klub|เพื่อน|คลับ|เหงา/.test(s)) return 'people';
  if (/mood|feel|check.?in|sad|anxious|stress|心情|難過|焦慮|壓力|tâm trạng|buồn|기분|우울|불안|perasaan|sedih|cemas|อารมณ์|เศร้า|เครียด/.test(s)) return 'mood';
  if (/help|what can you|幫助|你能做什麼|giúp|도움|뭘 할 수|bantuan|ช่วย|ทำอะไรได้/.test(s)) return 'help';
  if (/thank|謝|cảm ơn|고마|terima kasih|ขอบคุณ/.test(s)) return 'thanks';
  if (/^(hi|hello|hey)\b|^(嗨|你好|哈囉)|^xin chào|^안녕|^halo|^hai\b|^สวัสดี/.test(s)) return 'greeting';
  return 'fallback';
}
