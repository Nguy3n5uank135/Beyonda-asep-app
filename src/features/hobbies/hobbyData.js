// Starter-kit data. One object per hobby: add a 4th by copying one.
//
// To add curated videos, paste entries into a hobby's `videos` array:
//   {
//     videoId: 'PASTE_ID_HERE',
//     title: { en: 'English title', 'zh-TW': '中文標題' },
//     creator: 'Channel name',
//     topics: ['sports'],
//     durationSec: 600,
//     educationalScore: 0.8,
//     engagementBaitScore: 0.1,
//     publishedAt: '2025-01-01',
//   }
// Test each one first at https://www.youtube-nocookie.com/embed/<videoId>

export const HOBBIES = [
  {
    id: 'pingpong',
    emoji: '🏓',
    hue: 20,
    name: { en: 'Ping pong', 'zh-TW': '桌球', vi: 'Bóng bàn', id: 'Tenis meja', ko: '탁구' },
    tagline: {
      en: 'Fast, social, and playable almost anywhere.',
      'zh-TW': '節奏快、容易交朋友,幾乎哪裡都能玩。',
      vi: 'Nhanh, dễ kết bạn và chơi được ở hầu như mọi nơi.',
      id: 'Cepat, seru untuk bersosialisasi, dan bisa dimainkan hampir di mana saja.',
      ko: '빠르고, 친구를 사귀기 좋고, 거의 어디서나 할 수 있어요.',
    },
    topics: ['sports'],
    searchTerms: { en: 'table tennis', 'zh-TW': '桌球' },
    youtubeSearch: {
      en: 'table tennis for beginners',
      'zh-TW': '桌球 初學者 教學',
      vi: 'bóng bàn cho người mới bắt đầu',
      id: 'tenis meja untuk pemula',
      ko: '탁구 초보 강좌',
    },
    videos: [],
    tryIt: {
      minutes: 10,
      title: {
        en: 'Paddle bounce challenge',
        'zh-TW': '球拍顛球挑戰',
        vi: 'Thử thách tâng bóng',
        id: 'Tantangan memantulkan bola',
        ko: '라켓 리프팅 챌린지',
      },
      steps: {
        en: [
          'Borrow a paddle and a ball (a school club, PE class or a friend).',
          'Hold the paddle like you are shaking hands with it (the "shakehand" grip).',
          'Bounce the ball straight up off the paddle and count how many times in a row you can do it.',
          'Write down your best score. Try to beat it tomorrow.',
        ],
        'zh-TW': [
          '向學校社團、體育課或朋友借一支球拍和一顆球。',
          '像跟球拍握手一樣握住球拍(這就是「橫握」握法)。',
          '讓球在拍面上往上彈,數數看你能連續顛幾下。',
          '記下你的最佳紀錄,明天挑戰打破它。',
        ],
        vi: [
          'Mượn một cây vợt và một quả bóng (từ câu lạc bộ trường, giờ thể dục hoặc bạn bè).',
          'Cầm vợt như đang bắt tay với nó (cách cầm vợt "shakehand").',
          'Tâng bóng thẳng lên bằng mặt vợt và đếm xem bạn tâng liên tiếp được bao nhiêu lần.',
          'Ghi lại kỷ lục của bạn. Ngày mai hãy thử phá nó.',
        ],
        id: [
          'Pinjam satu bet dan satu bola (dari klub sekolah, pelajaran olahraga, atau teman).',
          'Pegang bet seperti sedang berjabat tangan dengannya (genggaman "shakehand").',
          'Pantulkan bola lurus ke atas dengan bet dan hitung berapa kali kamu bisa melakukannya berturut-turut.',
          'Catat skor terbaikmu. Coba kalahkan besok.',
        ],
        ko: [
          '라켓과 공을 빌려 보세요(학교 동아리, 체육 시간, 친구에게서).',
          '라켓과 악수하듯이 잡아 보세요("셰이크핸드" 그립).',
          '라켓으로 공을 똑바로 위로 튕기며 연속으로 몇 번 할 수 있는지 세어 보세요.',
          '최고 기록을 적어 두고 내일 그 기록에 도전해 보세요.',
        ],
      },
    },
  },
  {
    id: 'origami',
    emoji: '🦢',
    hue: 330,
    name: { en: 'Origami', 'zh-TW': '摺紙', vi: 'Gấp giấy Origami', id: 'Origami', ko: '종이접기' },
    tagline: {
      en: 'Turn one sheet of paper into something you made yourself.',
      'zh-TW': '把一張紙變成你親手做的作品。',
      vi: 'Biến một tờ giấy thành tác phẩm do chính tay bạn làm.',
      id: 'Ubah selembar kertas menjadi karya buatanmu sendiri.',
      ko: '종이 한 장을 내 손으로 만든 작품으로 바꿔 보세요.',
    },
    topics: ['art'],
    searchTerms: { en: 'origami', 'zh-TW': '摺紙' },
    youtubeSearch: {
      en: 'easy origami for beginners',
      'zh-TW': '簡單摺紙 初學者',
      vi: 'gấp giấy origami đơn giản cho người mới',
      id: 'origami mudah untuk pemula',
      ko: '쉬운 종이접기 초보',
    },
    videos: [],
    tryIt: {
      minutes: 15,
      title: {
        en: 'Your first fold',
        'zh-TW': '第一次摺紙',
        vi: 'Nếp gấp đầu tiên',
        id: 'Lipatan pertamamu',
        ko: '첫 종이접기',
      },
      steps: {
        en: [
          'Make a square: fold one corner of a printer sheet to the opposite edge to make a triangle, then cut off the leftover strip.',
          'Choose one beginner model, such as a paper boat, from a video or a book.',
          'Fold slowly and press every crease flat with your fingernail.',
          'Make it a second time. The second one will look better, and that is the point.',
        ],
        'zh-TW': [
          '做出正方形紙:把影印紙的一個角對折到對邊形成三角形,再剪掉多出來的長條。',
          '從影片或書中選一個入門作品,例如紙船。',
          '慢慢摺,每一道摺痕都用指甲壓平。',
          '再摺一次。第二個會更漂亮,這就是進步的感覺。',
        ],
        vi: [
          'Tạo hình vuông: gấp một góc tờ giấy in sang cạnh đối diện để tạo thành hình tam giác, rồi cắt bỏ phần dải thừa.',
          'Chọn một mẫu dành cho người mới, ví dụ thuyền giấy, từ video hoặc sách.',
          'Gấp thật chậm và miết phẳng từng nếp gấp bằng móng tay.',
          'Làm lần thứ hai. Sản phẩm thứ hai sẽ đẹp hơn, và đó chính là mục đích.',
        ],
        id: [
          'Buat persegi: lipat satu sudut kertas HVS ke sisi yang berseberangan hingga membentuk segitiga, lalu potong sisa kertas yang berlebih.',
          'Pilih satu model untuk pemula, misalnya perahu kertas, dari video atau buku.',
          'Lipat perlahan dan tekan setiap lipatan hingga rata dengan kuku jarimu.',
          'Buat sekali lagi. Hasil kedua akan terlihat lebih bagus, dan itulah intinya.',
        ],
        ko: [
          '정사각형 만들기: 프린터 용지의 한쪽 모서리를 반대쪽 변에 맞춰 접어 삼각형을 만든 뒤, 남은 띠 부분을 잘라 내세요.',
          '영상이나 책에서 종이배 같은 초보자용 작품을 하나 고르세요.',
          '천천히 접고, 모든 접힌 선을 손톱으로 꼭꼭 눌러 평평하게 만드세요.',
          '한 번 더 만들어 보세요. 두 번째가 더 예쁘게 나올 거예요. 그게 바로 핵심이에요.',
        ],
      },
    },
  },
  {
    id: 'coding',
    emoji: '💻',
    hue: 140,
    name: { en: 'Coding', 'zh-TW': '程式設計', vi: 'Lập trình', id: 'Pemrograman', ko: '코딩' },
    tagline: {
      en: 'Tell a computer what to do and watch it happen.',
      'zh-TW': '告訴電腦該做什麼,然後看它照做。',
      vi: 'Ra lệnh cho máy tính và xem nó thực hiện.',
      id: 'Beri tahu komputer apa yang harus dilakukan dan lihat hasilnya.',
      ko: '컴퓨터에게 할 일을 알려 주고 실행되는 모습을 지켜보세요.',
    },
    topics: ['coding', 'technology'],
    searchTerms: { en: 'computer programming', 'zh-TW': '程式設計' },
    youtubeSearch: {
      en: 'python for beginners',
      'zh-TW': 'Python 初學者 教學',
      vi: 'python cho người mới bắt đầu',
      id: 'python untuk pemula',
      ko: '파이썬 초보 강좌',
    },
    videos: [],
    tryIt: {
      minutes: 15,
      title: {
        en: 'A program that greets you',
        'zh-TW': '會跟你打招呼的程式',
        vi: 'Chương trình chào bạn',
        id: 'Program yang menyapamu',
        ko: '나에게 인사하는 프로그램',
      },
      steps: {
        en: [
          'Open any code editor or online Python editor.',
          'Write a program that asks for your name and then prints "Hello, <name>!".',
          'Extend it: ask for a favourite number and print that number doubled.',
          'Break it on purpose (for example type a word instead of a number) and read the error. Errors are normal and useful.',
        ],
        'zh-TW': [
          '打開任何程式編輯器或線上 Python 編輯器。',
          '寫一個程式:詢問你的名字,然後印出「Hello, 名字!」。',
          '擴充它:詢問最喜歡的數字,並印出那個數字的兩倍。',
          '故意弄壞它(例如輸入文字而不是數字),然後讀讀錯誤訊息。錯誤很正常,也很有用。',
        ],
        vi: [
          'Mở bất kỳ trình soạn thảo mã nào hoặc trình soạn thảo Python trực tuyến.',
          'Viết chương trình hỏi tên bạn rồi in ra "Hello, <tên>!".',
          'Mở rộng: hỏi con số yêu thích và in ra số đó nhân đôi.',
          'Cố tình làm lỗi (ví dụ nhập chữ thay vì số) rồi đọc thông báo lỗi. Lỗi là chuyện bình thường và rất hữu ích.',
        ],
        id: [
          'Buka editor kode apa saja atau editor Python online.',
          'Tulis program yang menanyakan namamu lalu mencetak "Hello, <nama>!".',
          'Kembangkan: tanyakan angka favorit lalu cetak angka itu dikali dua.',
          'Rusak programnya dengan sengaja (misalnya mengetik kata, bukan angka) lalu baca pesan errornya. Error itu normal dan berguna.',
        ],
        ko: [
          '아무 코드 편집기나 온라인 파이썬 편집기를 여세요.',
          '이름을 물어본 뒤 "Hello, <이름>!"을 출력하는 프로그램을 작성하세요.',
          '기능을 늘려 보세요: 좋아하는 숫자를 물어보고 그 숫자의 두 배를 출력하세요.',
          '일부러 오류를 만들어 보세요(예: 숫자 대신 글자 입력). 그리고 오류 메시지를 읽어 보세요. 오류는 자연스럽고 유용해요.',
        ],
      },
    },
  },
];

export function getHobbyById(id) {
  return HOBBIES.find((hobby) => hobby.id === id);
}