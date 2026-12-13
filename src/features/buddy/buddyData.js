// Everything Buddy shows. Ids must match the allowed lists inside save_buddy_profile() in the SQL.
// b(en, zh-TW, vi, id, ko)
const b = (en, zh, vi, id, ko) => ({
  en,
  'zh-TW': zh,
  vi: vi ?? en,
  id: id ?? en,
  ko: ko ?? en,
});

export const MAX_INTERESTS = 5;
export const MAX_GOALS = 3;
export const MAX_TIMES = 3;

export const INTERESTS = [
  { id: 'crafts', emoji: '✂️', label: b('Arts & crafts', '手作藝術', 'Thủ công & nghệ thuật', 'Seni & kerajinan', '미술·공예') },
  { id: 'media', emoji: '🎬', label: b('Film & photo', '影像創作', 'Phim & ảnh', 'Film & foto', '영상·사진') },
  { id: 'music', emoji: '🎵', label: b('Music', '音樂', 'Âm nhạc', 'Musik', '음악') },
  { id: 'language', emoji: '🗣️', label: b('Languages', '語言', 'Ngôn ngữ', 'Bahasa', '언어') },
  { id: 'nature', emoji: '🌿', label: b('Nature', '大自然', 'Thiên nhiên', 'Alam', '자연') },
  { id: 'tech', emoji: '💻', label: b('Tech & coding', '科技程式', 'Công nghệ & lập trình', 'Teknologi & coding', '기술·코딩') },
  { id: 'games', emoji: '🎲', label: b('Games', '遊戲', 'Trò chơi', 'Permainan', '게임') },
  { id: 'sports', emoji: '⚽', label: b('Sports', '運動', 'Thể thao', 'Olahraga', '스포츠') },
  { id: 'food', emoji: '🍜', label: b('Food', '美食', 'Ẩm thực', 'Kuliner', '음식') },
  { id: 'culture', emoji: '🏛️', label: b('Culture', '文化', 'Văn hóa', 'Budaya', '문화') },
];

export const GOALS = [
  { id: 'friends', emoji: '🤝', label: b('Make friends', '交朋友', 'Kết bạn', 'Cari teman', '친구 사귀기') },
  { id: 'skill', emoji: '📚', label: b('Learn a skill', '學一項技能', 'Học một kỹ năng', 'Belajar keterampilan', '기술 배우기') },
  { id: 'less_screen', emoji: '📵', label: b('Use my phone less', '少滑手機', 'Dùng điện thoại ít hơn', 'Kurangi pakai ponsel', '휴대폰 덜 쓰기') },
  { id: 'active', emoji: '🏃', label: b('Move more', '多動一動', 'Vận động nhiều hơn', 'Lebih banyak bergerak', '더 많이 움직이기') },
  { id: 'creative', emoji: '🎨', label: b('Be creative', '發揮創意', 'Sáng tạo hơn', 'Lebih kreatif', '창의적으로 지내기') },
  { id: 'team', emoji: '👥', label: b('Join a team', '加入團隊', 'Tham gia một đội', 'Gabung tim', '팀에 참여하기') },
];

export const LEVELS = [
  { id: 'beginner', emoji: '🌱', label: b('Just starting', '剛開始', 'Mới bắt đầu', 'Baru mulai', '이제 막 시작') },
  { id: 'some', emoji: '🌿', label: b('Some experience', '有一點經驗', 'Có chút kinh nghiệm', 'Cukup berpengalaman', '어느 정도 경험 있음') },
  { id: 'experienced', emoji: '🌳', label: b('Experienced', '很有經驗', 'Có nhiều kinh nghiệm', 'Berpengalaman', '경험 많음') },
];

export const TIMES = [
  { id: 'lunch', emoji: '🍱', label: b('Lunch break', '午休', 'Giờ nghỉ trưa', 'Istirahat siang', '점심시간') },
  { id: 'after_school', emoji: '🏫', label: b('After school', '放學後', 'Sau giờ học', 'Sepulang sekolah', '방과 후') },
  { id: 'weekends', emoji: '🌤️', label: b('Weekends', '週末', 'Cuối tuần', 'Akhir pekan', '주말') },
];

export const STYLES = [
  { id: 'one_on_one', emoji: '👤', label: b('One-on-one', '一對一', 'Một đối một', 'Satu lawan satu', '1:1') },
  { id: 'small_group', emoji: '👥', label: b('Small group', '小組', 'Nhóm nhỏ', 'Kelompok kecil', '소그룹') },
];

export const UI = {
  intro: b(
    'Find people at your school who like the same things. You only share the topics you tap, never anything you type.',
    '找找學校裡和你有相同興趣的人。你只會分享你點選的主題，不會分享任何自己輸入的內容。',
    'Tìm những bạn cùng trường có chung sở thích với bạn. Bạn chỉ chia sẻ các chủ đề mà bạn chọn, không bao giờ chia sẻ nội dung bạn tự gõ.',
    'Temukan teman di sekolahmu yang punya minat sama. Kamu hanya membagikan topik yang kamu pilih, tidak pernah apa pun yang kamu ketik.',
    '우리 학교에서 나와 관심사가 같은 친구를 찾아보세요. 직접 고른 주제만 공유되고, 직접 입력한 내용은 절대 공유되지 않아요.'
  ),
  setupTitle: b('What are you into?', '你喜歡什麼？', 'Bạn thích gì?', 'Kamu suka apa?', '무엇에 관심이 있나요?'),
  pickInterests: b('Pick 1 to 5 interests', '選 1 到 5 個興趣', 'Chọn từ 1 đến 5 sở thích', 'Pilih 1 sampai 5 minat', '관심사를 1~5개 골라 주세요'),
  pickGoals: b(
    'What do you want from it? (up to 3, optional)',
    '你想從中得到什麼？（最多 3 個，可不選）',
    'Bạn muốn đạt được điều gì? (tối đa 3, không bắt buộc)',
    'Apa yang kamu inginkan? (maksimal 3, opsional)',
    '무엇을 얻고 싶나요? (최대 3개, 선택 사항)'
  ),
  pickLevel: b('Your level (optional)', '你的程度（可不選）', 'Trình độ của bạn (không bắt buộc)', 'Tingkat kemampuanmu (opsional)', '나의 수준 (선택 사항)'),
  pickTimes: b(
    'When are you free? (up to 3, optional)',
    '你什麼時候有空？（最多 3 個，可不選）',
    'Khi nào bạn rảnh? (tối đa 3, không bắt buộc)',
    'Kapan kamu senggang? (maksimal 3, opsional)',
    '언제 시간이 되나요? (최대 3개, 선택 사항)'
  ),
  pickStyle: b(
    'How do you like to hang out? (optional)',
    '你喜歡怎麼相處？（可不選）',
    'Bạn thích gặp gỡ theo cách nào? (không bắt buộc)',
    'Kamu suka berkumpul seperti apa? (opsional)',
    '어떤 방식으로 어울리는 걸 좋아하나요? (선택 사항)'
  ),
  saveFind: b('Save and find matches', '儲存並尋找同好', 'Lưu và tìm bạn phù hợp', 'Simpan dan cari kecocokan', '저장하고 친구 찾기'),
  saving: b('Saving…', '儲存中…', 'Đang lưu…', 'Menyimpan…', '저장 중…'),
  cancel: b('Cancel', '取消', 'Hủy', 'Batal', '취소'),
  edit: b('Edit my picks', '修改我的選擇', 'Sửa lựa chọn của tôi', 'Ubah pilihanku', '내 선택 수정'),
  yourPicks: b('Your picks', '你的選擇', 'Lựa chọn của bạn', 'Pilihanmu', '내 선택'),
  matches: b('Your matches', '你的配對', 'Những bạn phù hợp với bạn', 'Kecocokanmu', '나와 맞는 친구'),
  filtersTitle: b('Narrow your matches', '縮小配對範圍', 'Thu hẹp kết quả', 'Persempit kecocokanmu', '결과 좁히기'),
  needTime: b('Only people free at the same time', '只看同一時段有空的人', 'Chỉ những bạn rảnh cùng giờ', 'Hanya yang senggang di waktu yang sama', '같은 시간에 시간이 되는 친구만'),
  needLevel: b('Only people at my level', '只看和我程度相同的人', 'Chỉ những bạn cùng trình độ', 'Hanya yang tingkatnya sama denganku', '나와 수준이 같은 친구만'),
  filterNeedsPick: b(
    'Pick your free times or level above (Edit my picks) to use these filters.',
    '先在「修改我的選擇」設定有空時段或程度，才能使用這些篩選。',
    'Hãy chọn thời gian rảnh hoặc trình độ ở phần "Sửa lựa chọn của tôi" để dùng các bộ lọc này.',
    'Pilih waktu senggang atau tingkat kemampuanmu di "Ubah pilihanku" untuk memakai filter ini.',
    '이 필터를 쓰려면 "내 선택 수정"에서 시간이나 수준을 먼저 골라 주세요.'
  ),
  noMatches: b(
    'No matches yet. More people from your school may join soon. Adding another interest, or turning off a filter, can help.',
    '還沒有配對。學校裡可能很快有更多人加入，多選一個興趣或關閉篩選也會有幫助。',
    'Chưa có bạn phù hợp. Có thể sẽ có thêm bạn trong trường tham gia sớm thôi. Thêm một sở thích hoặc tắt bộ lọc có thể giúp ích.',
    'Belum ada kecocokan. Mungkin akan segera ada lebih banyak teman dari sekolahmu yang bergabung. Menambah minat atau mematikan filter bisa membantu.',
    '아직 맞는 친구가 없어요. 곧 우리 학교 친구들이 더 가입할 수도 있어요. 관심사를 하나 더 고르거나 필터를 끄면 도움이 될 수 있어요.'
  ),
  bothLike: b('You both like', '你們都喜歡', 'Hai bạn đều thích', 'Kalian berdua suka', '둘 다 좋아하는 것:'),
  bothWant: b('You both want to', '你們都想', 'Hai bạn đều muốn', 'Kalian berdua ingin', '둘 다 원하는 것:'),
  bothFree: b("You're both free", '你們都有空', 'Hai bạn đều rảnh', 'Kalian berdua senggang', '둘 다 시간이 되는 때:'),
  bothLevel: b("You're both", '你們都是', 'Hai bạn đều ở mức', 'Kalian berdua', '둘 다 수준:'),
  bothStyle: b('You both prefer', '你們都偏好', 'Hai bạn đều thích', 'Kalian berdua lebih suka', '둘 다 선호하는 방식:'),
  privacy: b(
    'Only students from your school can see you. They see your nickname and only the topics you have in common, never your full list. You can leave any time.',
    '只有同校同學看得到你。他們只會看到你的暱稱和你們共同的主題，不會看到你的完整選擇。你可以隨時退出。',
    'Chỉ học sinh cùng trường mới thấy bạn. Họ chỉ thấy biệt danh của bạn và những chủ đề hai bạn có chung, không bao giờ thấy toàn bộ danh sách của bạn. Bạn có thể rời đi bất cứ lúc nào.',
    'Hanya siswa dari sekolahmu yang bisa melihatmu. Mereka hanya melihat nama panggilanmu dan topik yang sama-sama kalian sukai, bukan seluruh daftarmu. Kamu bisa keluar kapan saja.',
    '우리 학교 학생만 나를 볼 수 있어요. 닉네임과 서로 겹치는 주제만 보이고, 내 전체 목록은 보이지 않아요. 언제든지 그만둘 수 있어요.'
  ),
  leave: b('Leave matching', '退出配對', 'Rời khỏi tính năng tìm bạn', 'Keluar dari pencocokan', '매칭 그만두기'),
  leaveConfirm: b(
    'Remove your picks? Nobody will see you in matches until you set them again.',
    '要刪除你的選擇嗎？重新設定之前，其他人不會在配對中看到你。',
    'Xóa các lựa chọn của bạn? Sẽ không ai thấy bạn trong phần ghép cặp cho đến khi bạn chọn lại.',
    'Hapus pilihanmu? Tidak akan ada yang melihatmu di pencocokan sampai kamu mengaturnya lagi.',
    '선택을 삭제할까요? 다시 설정하기 전까지는 아무도 매칭에서 나를 볼 수 없어요.'
  ),
  error: b(
    'Something went wrong. Please try again.',
    '發生錯誤，請再試一次。',
    'Đã xảy ra lỗi. Vui lòng thử lại.',
    'Terjadi kesalahan. Silakan coba lagi.',
    '문제가 발생했어요. 다시 시도해 주세요.'
  ),
  loadError: b(
    'Could not load Buddy. Please try again later.',
    '無法載入夥伴配對，請稍後再試。',
    'Không thể tải Buddy. Vui lòng thử lại sau.',
    'Tidak dapat memuat Buddy. Silakan coba lagi nanti.',
    '버디를 불러오지 못했어요. 나중에 다시 시도해 주세요.'
  ),
  separator: b(', ', '、', ', ', ', ', ', '),
};