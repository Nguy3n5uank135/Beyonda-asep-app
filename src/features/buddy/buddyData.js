// Everything Buddy shows. Ids must match the allowed lists inside save_buddy_profile() in the SQL.
const b = (en, zh, vi = en, ko = en, id = en, th = en) => ({ en, 'zh-TW': zh, vi, ko, id, th });

export const MAX_INTERESTS = 5;
export const MAX_GOALS = 3;
export const MAX_TIMES = 3;
export const MAX_MESSAGE_LENGTH = 500;

export const INTERESTS = [
  { id: 'crafts', emoji: '✂️', label: b('Arts & crafts', '手作藝術', 'Thủ công & nghệ thuật', '공예 & 만들기', 'Kerajinan & seni', 'งานฝีมือ & ศิลปะ') },
  { id: 'media', emoji: '🎬', label: b('Film & photo', '影像創作', 'Phim & ảnh', '영상 & 사진', 'Film & foto', 'ภาพยนตร์ & ภาพถ่าย') },
  { id: 'music', emoji: '🎵', label: b('Music', '音樂', 'Âm nhạc', '음악', 'Musik', 'ดนตรี') },
  { id: 'language', emoji: '🗣️', label: b('Languages', '語言', 'Ngôn ngữ', '언어', 'Bahasa', 'ภาษา') },
  { id: 'nature', emoji: '🌿', label: b('Nature', '大自然', 'Thiên nhiên', '자연', 'Alam', 'ธรรมชาติ') },
  { id: 'tech', emoji: '💻', label: b('Tech & coding', '科技程式', 'Công nghệ & lập trình', '기술 & 코딩', 'Teknologi & coding', 'เทคโนโลยี & โค้ดดิ้ง') },
  { id: 'games', emoji: '🎲', label: b('Games', '遊戲', 'Trò chơi', '게임', 'Game', 'เกม') },
  { id: 'sports', emoji: '⚽', label: b('Sports', '運動', 'Thể thao', '스포츠', 'Olahraga', 'กีฬา') },
  { id: 'food', emoji: '🍜', label: b('Food', '美食', 'Ẩm thực', '음식', 'Makanan', 'อาหาร') },
  { id: 'culture', emoji: '🏛️', label: b('Culture', '文化', 'Văn hóa', '문화', 'Budaya', 'วัฒนธรรม') },
];

export const GOALS = [
  { id: 'friends', emoji: '🤝', label: b('Make friends', '交朋友', 'Kết bạn', '친구 사귀기', 'Berteman', 'หาเพื่อน') },
  { id: 'skill', emoji: '📚', label: b('Learn a skill', '學一項技能', 'Học một kỹ năng', '기술 배우기', 'Belajar keterampilan', 'เรียนรู้ทักษะ') },
  { id: 'less_screen', emoji: '📵', label: b('Use my phone less', '少滑手機', 'Dùng điện thoại ít hơn', '휴대폰 덜 보기', 'Kurangi main HP', 'ใช้มือถือให้น้อยลง') },
  { id: 'active', emoji: '🏃', label: b('Move more', '多動一動', 'Vận động nhiều hơn', '더 많이 움직이기', 'Lebih aktif bergerak', 'ขยับร่างกายมากขึ้น') },
  { id: 'creative', emoji: '🎨', label: b('Be creative', '發揮創意', 'Sáng tạo hơn', '창의적으로 지내기', 'Jadi lebih kreatif', 'สร้างสรรค์มากขึ้น') },
  { id: 'team', emoji: '👥', label: b('Join a team', '加入團隊', 'Tham gia một nhóm', '팀에 참여하기', 'Ikut tim', 'เข้าร่วมทีม') },
];

export const LEVELS = [
  { id: 'beginner', emoji: '🌱', label: b('Just starting', '剛開始', 'Mới bắt đầu', '이제 막 시작', 'Baru mulai', 'เพิ่งเริ่มต้น') },
  { id: 'some', emoji: '🌿', label: b('Some experience', '有一點經驗', 'Có một chút kinh nghiệm', '경험 조금 있음', 'Ada sedikit pengalaman', 'มีประสบการณ์บ้าง') },
  { id: 'experienced', emoji: '🌳', label: b('Experienced', '很有經驗', 'Có kinh nghiệm', '경험 많음', 'Berpengalaman', 'มีประสบการณ์') },
];

export const TIMES = [
  { id: 'lunch', emoji: '🍱', label: b('Lunch break', '午休', 'Giờ nghỉ trưa', '점심시간', 'Istirahat makan siang', 'พักกลางวัน') },
  { id: 'after_school', emoji: '🏫', label: b('After school', '放學後', 'Sau giờ học', '방과 후', 'Sepulang sekolah', 'หลังเลิกเรียน') },
  { id: 'weekends', emoji: '🌤️', label: b('Weekends', '週末', 'Cuối tuần', '주말', 'Akhir pekan', 'สุดสัปดาห์') },
];

export const STYLES = [
  { id: 'one_on_one', emoji: '👤', label: b('One-on-one', '一對一', 'Một kèm một', '일대일', 'Satu lawan satu', 'ตัวต่อตัว') },
  { id: 'small_group', emoji: '👥', label: b('Small group', '小組', 'Nhóm nhỏ', '소그룹', 'Kelompok kecil', 'กลุ่มเล็ก') },
];

export const UI = {
  intro: b(
    'Find people at your school who like the same things. You only share the topics you tap, never anything you type.',
    '找找學校裡和你有相同興趣的人。你只會分享你點選的主題，不會分享任何自己輸入的內容。',
    'Tìm những bạn ở trường có cùng sở thích. Bạn chỉ chia sẻ những chủ đề bạn chọn, không bao giờ chia sẻ những gì bạn tự nhập.',
    '우리 학교에서 같은 것을 좋아하는 사람을 찾아보세요. 직접 입력한 내용은 공유되지 않고, 선택한 주제만 공유돼요.',
    'Temukan orang di sekolahmu yang menyukai hal yang sama. Kamu hanya membagikan topik yang kamu pilih, bukan apa pun yang kamu ketik.',
    'หาคนในโรงเรียนที่ชอบอะไรเหมือนกัน คุณจะแชร์เฉพาะหัวข้อที่คุณแตะเท่านั้น ไม่ใช่สิ่งที่คุณพิมพ์'
  ),
  setupTitle: b('What are you into?', '你喜歡什麼？', 'Bạn thích gì?', '무엇에 관심이 있나요?', 'Kamu suka apa?', 'คุณสนใจอะไร?'),
  pickInterests: b('Pick 1 to 5 interests', '選 1 到 5 個興趣', 'Chọn 1 đến 5 sở thích', '관심사 1~5개 선택', 'Pilih 1 sampai 5 minat', 'เลือกความสนใจ 1 ถึง 5 อย่าง'),
  pickGoals: b('What do you want from it? (up to 3, optional)', '你想從中得到什麼？（最多 3 個，可不選）', 'Bạn muốn đạt được điều gì? (tối đa 3, không bắt buộc)', '무엇을 얻고 싶나요? (최대 3개, 선택)', 'Apa yang ingin kamu dapatkan? (maks. 3, opsional)', 'คุณอยากได้อะไรจากสิ่งนี้? (สูงสุด 3 อย่าง ไม่บังคับ)'),
  pickLevel: b('Your level (optional)', '你的程度（可不選）', 'Trình độ của bạn (không bắt buộc)', '나의 수준 (선택)', 'Level kamu (opsional)', 'ระดับของคุณ (ไม่บังคับ)'),
  pickTimes: b('When are you free? (up to 3, optional)', '你什麼時候有空？（最多 3 個，可不選）', 'Bạn rảnh khi nào? (tối đa 3, không bắt buộc)', '언제 시간이 되나요? (최대 3개, 선택)', 'Kapan kamu senggang? (maks. 3, opsional)', 'คุณว่างเมื่อไร? (สูงสุด 3 อย่าง ไม่บังคับ)'),
  pickStyle: b('How do you like to hang out? (optional)', '你喜歡怎麼相處？（可不選）', 'Bạn thích giao lưu kiểu nào? (không bắt buộc)', '어떤 방식으로 어울리고 싶나요? (선택)', 'Kamu suka nongkrong bagaimana? (opsional)', 'คุณชอบใช้เวลาแบบไหน? (ไม่บังคับ)'),
  saveFind: b('Save and find matches', '儲存並尋找同好', 'Lưu và tìm bạn phù hợp', '저장하고 친구 찾기', 'Simpan dan cari teman', 'บันทึกและหาเพื่อนที่เข้ากัน'),
  saving: b('Saving…', '儲存中…', 'Đang lưu…', '저장 중…', 'Menyimpan…', 'กำลังบันทึก…'),
  cancel: b('Cancel', '取消', 'Hủy', '취소', 'Batal', 'ยกเลิก'),
  edit: b('Edit my picks', '修改我的選擇', 'Chỉnh sửa lựa chọn', '내 선택 수정', 'Edit pilihanku', 'แก้ไขตัวเลือกของฉัน'),
  yourPicks: b('Your picks', '你的選擇', 'Lựa chọn của bạn', '내 선택', 'Pilihanmu', 'ตัวเลือกของคุณ'),
  matches: b('Your matches', '你的配對', 'Những bạn phù hợp', '나와 맞는 친구', 'Teman yang cocok', 'เพื่อนที่เข้ากันกับคุณ'),
  filtersTitle: b('Narrow your matches', '縮小配對範圍', 'Thu hẹp kết quả', '결과 좁히기', 'Persempit hasil', 'จำกัดผลลัพธ์ให้แคบลง'),
  needTime: b('Only people free at the same time', '只看同一時段有空的人', 'Chỉ hiện người rảnh cùng thời gian', '같은 시간에 가능한 사람만', 'Hanya orang yang senggang di waktu yang sama', 'เฉพาะคนที่ว่างเวลาเดียวกัน'),
  needLevel: b('Only people at my level', '只看和我程度相同的人', 'Chỉ hiện người cùng trình độ', '나와 같은 수준의 사람만', 'Hanya orang di level yang sama', 'เฉพาะคนที่อยู่ระดับเดียวกับฉัน'),
  filterNeedsPick: b(
    'Pick your free times or level above (Edit my picks) to use these filters.',
    '先在「修改我的選擇」設定有空時段或程度，才能使用這些篩選。',
    'Hãy chọn thời gian rảnh hoặc trình độ ở trên (Chỉnh sửa lựa chọn) để dùng bộ lọc này.',
    '이 필터를 사용하려면 위에서 가능한 시간이나 수준을 선택하세요 (내 선택 수정).',
    'Pilih waktu luang atau levelmu di atas (Edit pilihanku) untuk memakai filter ini.',
    'เลือกเวลาว่างหรือระดับของคุณด้านบน (แก้ไขตัวเลือกของฉัน) เพื่อใช้ตัวกรองนี้'
  ),
  noMatches: b(
    'No matches yet. More people from your school may join soon. Adding another interest, or turning off a filter, can help.',
    '還沒有配對。學校裡可能很快有更多人加入，多選一個興趣或關閉篩選也會有幫助。',
    'Chưa có bạn phù hợp. Có thể sẽ có thêm bạn ở trường tham gia sớm. Thử thêm một sở thích hoặc tắt bộ lọc có thể giúp bạn.',
    '아직 맞는 친구가 없어요. 곧 학교의 더 많은 친구가 참여할 수 있어요. 관심사를 하나 더 추가하거나 필터를 끄면 도움이 될 수 있어요.',
    'Belum ada yang cocok. Mungkin akan ada lebih banyak orang dari sekolahmu yang bergabung. Menambah minat atau mematikan filter bisa membantu.',
    'ยังไม่มีคนที่เข้ากัน อาจมีคนจากโรงเรียนของคุณเข้าร่วมเร็ว ๆ นี้ ลองเพิ่มความสนใจอีกอย่างหรือปิดตัวกรองอาจช่วยได้'
  ),
  bothLike: b('You both like', '你們都喜歡', 'Cả hai cùng thích', '둘 다 좋아하는 것', 'Kalian sama-sama suka', 'คุณทั้งคู่ชอบ'),
  bothWant: b('You both want to', '你們都想', 'Cả hai cùng muốn', '둘 다 원하는 것', 'Kalian sama-sama ingin', 'คุณทั้งคู่อยาก'),
  bothFree: b("You're both free", '你們都有空', 'Cả hai đều rảnh', '둘 다 가능한 시간', 'Kalian sama-sama senggang', 'คุณทั้งคู่ว่าง'),
  bothLevel: b("You're both", '你們都是', 'Cả hai đều ở mức', '둘 다 같은 수준', 'Kalian sama-sama', 'คุณทั้งคู่เป็น'),
  bothStyle: b('You both prefer', '你們都偏好', 'Cả hai đều thích', '둘 다 선호하는 방식', 'Kalian sama-sama lebih suka', 'คุณทั้งคู่ชอบ'),
  privacy: b(
    'Only students from your school can see you. They see your nickname and only the topics you have in common, never your full list. You can leave any time.',
    '只有同校同學看得到你。他們只會看到你的暱稱和你們共同的主題，不會看到你的完整選擇。你可以隨時退出。',
    'Chỉ học sinh cùng trường mới thấy bạn. Họ chỉ thấy biệt danh và những chủ đề chung, không bao giờ thấy toàn bộ lựa chọn của bạn. Bạn có thể rời bất cứ lúc nào.',
    '같은 학교 학생만 볼 수 있어요. 상대는 내 닉네임과 공통 주제만 볼 수 있고, 전체 목록은 볼 수 없어요. 언제든지 나갈 수 있어요.',
    'Hanya siswa dari sekolahmu yang bisa melihatmu. Mereka hanya melihat nama panggilanmu dan topik yang sama, bukan seluruh daftarmu. Kamu bisa keluar kapan saja.',
    'มีแค่นักเรียนในโรงเรียนเดียวกันที่เห็นคุณ พวกเขาจะเห็นแค่ชื่อเล่นและหัวข้อที่ตรงกัน ไม่เห็นรายการทั้งหมดของคุณ คุณออกได้ทุกเมื่อ'
  ),
  leave: b('Leave matching', '退出配對', 'Rời khỏi ghép bạn', '매칭 나가기', 'Keluar dari pencocokan', 'ออกจากการจับคู่'),
  leaveConfirm: b(
    'Remove your picks? Nobody will see you in matches until you set them again.',
    '要刪除你的選擇嗎？重新設定之前，其他人不會在配對中看到你。',
    'Xóa lựa chọn của bạn? Sẽ không ai thấy bạn trong danh sách ghép cho đến khi bạn thiết lập lại.',
    '내 선택을 삭제할까요? 다시 설정하기 전까지는 아무도 매칭에서 나를 볼 수 없어요.',
    'Hapus pilihanmu? Tidak ada yang akan melihatmu di pencocokan sampai kamu mengaturnya lagi.',
    'ลบตัวเลือกของคุณไหม? จะไม่มีใครเห็นคุณในการจับคู่จนกว่าคุณจะตั้งค่าใหม่'
  ),
  error: b('Something went wrong. Please try again.', '發生錯誤，請再試一次。', 'Đã có lỗi xảy ra. Vui lòng thử lại.', '문제가 발생했어요. 다시 시도해 주세요.', 'Terjadi kesalahan. Silakan coba lagi.', 'เกิดข้อผิดพลาด โปรดลองอีกครั้ง'),
  loadError: b('Could not load Buddy. Please try again later.', '無法載入夥伴配對，請稍後再試。', 'Không thể tải Buddy. Vui lòng thử lại sau.', '버디를 불러오지 못했어요. 나중에 다시 시도해 주세요.', 'Tidak bisa memuat Buddy. Coba lagi nanti.', 'โหลดบัดดี้ไม่ได้ โปรดลองอีกครั้งภายหลัง'),
  separator: b(', ', '、', ', ', ', ', ', ', ', '),

  // Chat
  message: b('Message', '傳訊息', 'Nhắn tin', '메시지', 'Pesan', 'ข้อความ'),
  chatWith: b('Chat with {name}', '和 {name} 聊天', 'Trò chuyện với {name}', '{name}님과 채팅', 'Chat dengan {name}', 'แชตกับ {name}'),
  backToMatches: b('← Back to matches', '← 回到配對', '← Quay lại danh sách ghép bạn', '← 매칭으로 돌아가기', '← Kembali ke kecocokan', '← กลับไปที่การจับคู่'),
  messagePlaceholder: b('Write a friendly message…', '寫一則友善的訊息…', 'Viết một tin nhắn thân thiện…', '친절한 메시지를 써 보세요…', 'Tulis pesan yang ramah…', 'เขียนข้อความที่เป็นมิตร…'),
  send: b('Send', '傳送', 'Gửi', '보내기', 'Kirim', 'ส่ง'),
  sending: b('Sending…', '傳送中…', 'Đang gửi…', '보내는 중…', 'Mengirim…', 'กำลังส่ง…'),
  chatEmpty: b('No messages yet. Say hi!', '還沒有訊息，打個招呼吧！', 'Chưa có tin nhắn nào. Hãy chào nhé!', '아직 메시지가 없어요. 인사해 보세요!', 'Belum ada pesan. Sapa dulu!', 'ยังไม่มีข้อความ ทักทายเลย!'),
  chatError: b('Could not load this chat. Please try again.', '無法載入聊天，請再試一次。', 'Không thể tải cuộc trò chuyện này. Vui lòng thử lại.', '채팅을 불러오지 못했어요. 다시 시도해 주세요.', 'Tidak bisa memuat chat ini. Coba lagi.', 'โหลดแชตนี้ไม่ได้ โปรดลองอีกครั้ง'),
  chatSendError: b('Message not sent. Please try again.', '訊息沒有送出，請再試一次。', 'Tin nhắn chưa được gửi. Vui lòng thử lại.', '메시지가 보내지지 않았어요. 다시 시도해 주세요.', 'Pesan tidak terkirim. Coba lagi.', 'ส่งข้อความไม่สำเร็จ โปรดลองอีกครั้ง'),
  chatNotReady: b(
    'Chat is not set up yet. Ask a teacher or admin to run the Buddy chat setup.',
    '聊天功能尚未設定，請請老師或管理員完成 Buddy 聊天設定。',
    'Tính năng trò chuyện chưa được thiết lập. Hãy nhờ giáo viên hoặc quản trị viên chạy thiết lập Buddy chat.',
    '채팅이 아직 설정되지 않았어요. 선생님이나 관리자에게 Buddy 채팅 설정을 요청하세요.',
    'Chat belum disiapkan. Minta guru atau admin untuk menjalankan pengaturan chat Buddy.',
    'แชตยังไม่ได้ตั้งค่า โปรดขอให้ครูหรือผู้ดูแลระบบตั้งค่าแชตบัดดี้'
  ),
  chatSafety: b(
    'Keep it kind. Never share your real name, phone number, address, or passwords.',
    '保持友善。不要分享真實姓名、電話號碼、住址或密碼。',
    'Hãy giữ thái độ thân thiện. Đừng bao giờ chia sẻ tên thật, số điện thoại, địa chỉ hoặc mật khẩu.',
    '친절하게 대화해요. 실명, 전화번호, 주소, 비밀번호는 절대 공유하지 마세요.',
    'Tetap ramah. Jangan pernah membagikan nama asli, nomor telepon, alamat, atau kata sandi.',
    'พูดคุยกันอย่างเป็นมิตร อย่าแชร์ชื่อจริง เบอร์โทร ที่อยู่ หรือรหัสผ่านเด็ดขาด'
  ),
  you: b('You', '你', 'Bạn', '나', 'Kamu', 'คุณ'),
};
