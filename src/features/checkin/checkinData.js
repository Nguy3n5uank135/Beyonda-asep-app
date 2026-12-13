// Everything the 8-9-10 check-in shows. Strings are { en, 'zh-TW', vi, ko, id, th } objects,
// the same shape the rest of the app uses, so `localize()` works on them.
const b = (en, zh, vi = en, ko = en, id = en, th = en) => ({ en, 'zh-TW': zh, vi, ko, id, th });

export const STORAGE_KEY = 'asep.checkin';

// One tap answers. `hours` is only used for the little summary in the history list.
export const SLEEP_OPTIONS = [
  { id: '5', label: b('5', '5', '5', '5', '5', '5') },
  { id: '6', label: b('6', '6', '6', '6', '6', '6') },
  { id: '7', label: b('7', '7', '7', '7', '7', '7') },
  { id: '8', label: b('8', '8', '8', '8', '8', '8') },
  { id: '9', label: b('9+', '9+', '9+', '9+', '9+', '9+') },
];

export const YES_NO = [
  { id: 'yes', label: b('Yes', '有', 'Có', '네', 'Ya', 'ใช่') },
  { id: 'no', label: b('Not yet', '還沒有', 'Chưa', '아직요', 'Belum', 'ยังไม่') },
];

// An answer counts as "met" when sleep is 8 or 9+, or the yes/no tap is "yes".
export const MET = {
  sleep: ['8', '9'],
  talk: ['yes'],
  read: ['yes'],
};

// The three habits, in order. `number` is the 8 / 9 / 10 shown in the card.
export const QUESTIONS = [
  {
    id: 'sleep',
    number: 8,
    title: b(
      'How many hours did you sleep?',
      '你睡了幾個小時？',
      'Bạn đã ngủ bao nhiêu giờ?',
      '몇 시간 잤나요?',
      'Berapa jam kamu tidur?',
      'คุณนอนกี่ชั่วโมง?'
    ),
    hint: b(
      'Aim for 8. No wrong answer.',
      '以 8 小時為目標，沒有標準答案。',
      'Hướng tới 8 giờ. Không có câu trả lời sai.',
      '8시간을 목표로 해 보세요. 정답은 없어요.',
      'Targetkan 8 jam. Tidak ada jawaban salah.',
      'ตั้งเป้าไว้ที่ 8 ชั่วโมง ไม่มีคำตอบที่ผิด'
    ),
    options: SLEEP_OPTIONS,
  },
  {
    id: 'talk',
    number: 9,
    title: b(
      'Did you have a 9-minute talk with someone?',
      '你有和別人聊 9 分鐘嗎？',
      'Bạn đã trò chuyện 9 phút với ai đó chưa?',
      '누군가와 9분 동안 이야기했나요?',
      'Apakah kamu ngobrol 9 menit dengan seseorang?',
      'คุณได้คุยกับใครสักคน 9 นาทีไหม?'
    ),
    hint: b(
      'Face to face, phones down.',
      '面對面，手機放下。',
      'Nói chuyện trực tiếp, để điện thoại xuống.',
      '얼굴을 마주 보고, 휴대폰은 내려놓아요.',
      'Tatap muka, letakkan ponsel.',
      'คุยกันตัวต่อตัว วางโทรศัพท์ลง'
    ),
    options: YES_NO,
  },
  {
    id: 'read',
    number: 10,
    title: b(
      'Did you read for 10 minutes?',
      '你有閱讀 10 分鐘嗎？',
      'Bạn đã đọc sách 10 phút chưa?',
      '10분 동안 책을 읽었나요?',
      'Apakah kamu membaca selama 10 menit?',
      'คุณได้อ่านหนังสือ 10 นาทีไหม?'
    ),
    hint: b(
      'Paper or screen, a book you chose.',
      '紙本或螢幕都可以，選你自己想讀的書。',
      'Giấy hay màn hình đều được, một cuốn bạn tự chọn.',
      '종이책도 화면도 좋아요. 직접 고른 책으로 읽어 보세요.',
      'Buku atau layar, pilih bacaan yang kamu suka.',
      'กระดาษหรือหน้าจอก็ได้ เลือกหนังสือที่คุณอยากอ่าน'
    ),
    options: YES_NO,
  },
];

export const TIPS = {
  general: b(
    'Try one 9-minute talk at lunch, screen down.',
    '午餐時試著聊 9 分鐘，螢幕放下。',
    'Thử trò chuyện 9 phút vào bữa trưa, không dùng màn hình.',
    '점심시간에 휴대폰을 내려놓고 9분 동안 이야기해 보세요.',
    'Coba ngobrol 9 menit saat makan siang, tanpa layar.',
    'ลองคุย 9 นาทีตอนพักกลางวัน โดยวางหน้าจอลง'
  ),
  sleep: b(
    'Try lights out 30 minutes earlier tonight.',
    '今晚試試提早 30 分鐘關燈。',
    'Thử tắt đèn sớm hơn 30 phút tối nay.',
    '오늘 밤에는 30분 더 일찍 불을 꺼 보세요.',
    'Coba matikan lampu 30 menit lebih awal malam ini.',
    'คืนนี้ลองปิดไฟเร็วขึ้น 30 นาที'
  ),
  talk: b(
    'Try one 9-minute talk at lunch, screen down.',
    '午餐時試著聊 9 分鐘，螢幕放下。',
    'Thử trò chuyện 9 phút vào bữa trưa, không dùng màn hình.',
    '점심시간에 휴대폰을 내려놓고 9분 동안 이야기해 보세요.',
    'Coba ngobrol 9 menit saat makan siang, tanpa layar.',
    'ลองคุย 9 นาทีตอนพักกลางวัน โดยวางหน้าจอลง'
  ),
  read: b(
    'Leave a book where you can see it, and read 10 minutes before bed.',
    '把書放在看得見的地方，睡前讀 10 分鐘。',
    'Để một cuốn sách ở nơi dễ thấy và đọc 10 phút trước khi ngủ.',
    '책을 잘 보이는 곳에 두고, 자기 전에 10분 읽어 보세요.',
    'Taruh buku di tempat yang mudah terlihat, lalu baca 10 menit sebelum tidur.',
    'วางหนังสือไว้ในที่ที่มองเห็น แล้วอ่าน 10 นาทีก่อนนอน'
  ),
  allMet: b(
    'You hit 8-9-10. Do it again tomorrow, and invite a friend.',
    '你達成了 8-9-10。明天再做一次，也邀請朋友一起。',
    'Bạn đã đạt 8-9-10. Làm lại vào ngày mai nhé, và rủ thêm một người bạn.',
    '8-9-10을 달성했어요! 내일도 해 보고 친구도 초대해 보세요.',
    'Kamu mencapai 8-9-10. Lakukan lagi besok, dan ajak temanmu.',
    'คุณทำครบ 8-9-10 แล้ว พรุ่งนี้ทำอีกนะ และชวนเพื่อนมาด้วย'
  ),
};

export const UI = {
  save: b("Save today's check-in", '儲存今天的紀錄', 'Lưu điểm danh hôm nay', '오늘 체크인 저장', 'Simpan check-in hari ini', 'บันทึกการเช็กอินวันนี้'),
  update: b("Update today's check-in", '更新今天的紀錄', 'Cập nhật điểm danh hôm nay', '오늘 체크인 수정', 'Perbarui check-in hari ini', 'อัปเดตการเช็กอินวันนี้'),
  saved: b('Saved today ✓', '今天已儲存 ✓', 'Đã lưu hôm nay ✓', '오늘 저장됨 ✓', 'Tersimpan hari ini ✓', 'บันทึกวันนี้แล้ว ✓'),
  savedNote: b(
    'Saved on this device. You can change it any time today.',
    '已存在這台裝置，今天隨時都能修改。',
    'Đã lưu trên thiết bị này. Bạn có thể thay đổi bất cứ lúc nào trong hôm nay.',
    '이 기기에 저장되었어요. 오늘은 언제든지 수정할 수 있어요.',
    'Tersimpan di perangkat ini. Kamu bisa mengubahnya kapan saja hari ini.',
    'บันทึกไว้ในอุปกรณ์นี้แล้ว คุณแก้ไขได้ตลอดวันนี้'
  ),
  incomplete: b(
    'Answer all three to save. Nothing here is graded.',
    '三項都回答後就能儲存，這裡不打分數。',
    'Trả lời cả ba câu để lưu. Không có gì ở đây bị chấm điểm.',
    '세 가지 모두 답하면 저장할 수 있어요. 점수는 매기지 않아요.',
    'Jawab ketiganya untuk menyimpan. Tidak ada yang dinilai di sini.',
    'ตอบให้ครบทั้งสามข้อเพื่อบันทึก ที่นี่ไม่มีการให้คะแนน'
  ),
  tipTitle: b('Tip for tomorrow', '給明天的建議', 'Gợi ý cho ngày mai', '내일을 위한 팁', 'Tips untuk besok', 'เคล็ดลับสำหรับพรุ่งนี้'),
  footer1: b('Voluntary · No score · No leaderboard', '自由參加 · 不打分數 · 沒有排行榜', 'Tự nguyện · Không chấm điểm · Không có bảng xếp hạng', '자발적 참여 · 점수 없음 · 순위표 없음', 'Sukarela · Tanpa nilai · Tanpa papan peringkat', 'สมัครใจ · ไม่มีคะแนน · ไม่มีกระดานอันดับ'),
  footer2: b('Never shown to other students.', '絕對不會顯示給其他同學。', 'Không bao giờ hiển thị cho học sinh khác.', '다른 학생에게는 절대 보이지 않아요.', 'Tidak akan pernah ditampilkan ke siswa lain.', 'จะไม่แสดงให้เพื่อนคนอื่นเห็น'),
  historyTitle: b('Your recent check-ins', '你最近的紀錄', 'Các lần điểm danh gần đây', '최근 체크인 기록', 'Check-in terbarumu', 'การเช็กอินล่าสุดของคุณ'),
  historyNote: b('Kept on this device only. Nothing is sent anywhere.', '只保存在這台裝置，不會傳送到任何地方。', 'Chỉ lưu trên thiết bị này. Không gửi đi đâu cả.', '이 기기에만 저장돼요. 어디에도 전송되지 않아요.', 'Hanya disimpan di perangkat ini. Tidak dikirim ke mana pun.', 'เก็บไว้ในอุปกรณ์นี้เท่านั้น ไม่ได้ส่งไปไหน'),
  historyEmpty: b('Your saved check-ins will show up here.', '儲存後的紀錄會顯示在這裡。', 'Các lần điểm danh đã lưu sẽ hiện ở đây.', '저장한 체크인이 여기에 표시돼요.', 'Check-in yang kamu simpan akan muncul di sini.', 'การเช็กอินที่บันทึกไว้จะแสดงที่นี่'),
  clear: b('Clear history', '清除紀錄', 'Xóa lịch sử', '기록 지우기', 'Hapus riwayat', 'ล้างประวัติ'),
  clearConfirm: b('Delete all your saved check-ins from this device?', '要從這台裝置刪除所有已儲存的紀錄嗎？', 'Xóa tất cả các lần điểm danh đã lưu khỏi thiết bị này?', '이 기기에 저장된 모든 체크인 기록을 삭제할까요?', 'Hapus semua check-in yang tersimpan dari perangkat ini?', 'ลบการเช็กอินที่บันทึกไว้ทั้งหมดออกจากอุปกรณ์นี้ไหม?'),
  hoursShort: b('h', '小時', 'giờ', '시간', 'jam', 'ชม.'),
  talkShort: b('talk', '交談', 'trò chuyện', '대화', 'ngobrol', 'คุย'),
  readShort: b('read', '閱讀', 'đọc', '독서', 'baca', 'อ่าน'),
  sleepAnswer: b('{hours} hours of sleep', '{hours} 小時睡眠', '{hours} giờ ngủ', '{hours}시간 수면', '{hours} jam tidur', 'นอน {hours} ชั่วโมง'),
  yesAnswer: b('Yes', '有', 'Có', '네', 'Ya', 'ใช่'),
  noAnswer: b('Not yet', '還沒有', 'Chưa', '아직요', 'Belum', 'ยังไม่'),
};

// "2026-12-09" in the device's own time zone, so a check-in never lands on the wrong day.
export function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Localized short date for the history list.
export function formatDate(key, language) {
  const localeMap = {
    'zh-TW': 'zh-TW',
    vi: 'vi-VN',
    ko: 'ko-KR',
    id: 'id-ID',
    th: 'th-TH',
  };
  const locale = localeMap[language] || 'en-GB';
  return parseDateKey(key).toLocaleDateString(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function isMet(id, value) {
  return MET[id]?.includes(value) ?? false;
}

// The first habit still open today decides the tip. Nothing answered -> a general nudge.
export function pickTip(answers) {
  if (!answers.sleep && !answers.talk && !answers.read) return TIPS.general;
  if (!isMet('sleep', answers.sleep)) return TIPS.sleep;
  if (!isMet('talk', answers.talk)) return TIPS.talk;
  if (!isMet('read', answers.read)) return TIPS.read;
  return TIPS.allMet;
}
