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
    name: { en: 'Ping pong', 'zh-TW': '桌球' },
    tagline: {
      en: 'Fast, social, and playable almost anywhere.',
      'zh-TW': '節奏快、容易交朋友,幾乎哪裡都能玩。',
    },
    topics: ['sports'],
    searchTerms: { en: 'table tennis', 'zh-TW': '桌球' },
    youtubeSearch: {
      en: 'table tennis for beginners',
      'zh-TW': '桌球 初學者 教學',
    },
    videos: [],
    tryIt: {
      minutes: 10,
      title: { en: 'Paddle bounce challenge', 'zh-TW': '球拍顛球挑戰' },
      steps: {
        en: [
          'Borrow a paddle and a ball (a school club, PE class or a friend).',
          'Hold the paddle like you are shaking hands with it (the "shakehand" grip).',
          'Bounce the ball straight up off the paddle and count how many times in a row you can do it.',
          'Write down your best score. Try to beat it tomorrow.',
        ],
        'zh-TW': [
          '向學校社團、體育課或朋友借一支球拍和一顆球。',
          '像跟球拍握手一樣握住球拍(直拍和橫拍之外最常見的「橫握」)。',
          '讓球在拍面上往上彈,數數看你能連續顛幾下。',
          '記下你的最佳紀錄,明天挑戰打破它。',
        ],
      },
    },
  },
  {
    id: 'origami',
    emoji: '🦢',
    hue: 330,
    name: { en: 'Origami', 'zh-TW': '摺紙' },
    tagline: {
      en: 'Turn one sheet of paper into something you made yourself.',
      'zh-TW': '把一張紙變成你親手做的作品。',
    },
    topics: ['art'],
    searchTerms: { en: 'origami', 'zh-TW': '摺紙' },
    youtubeSearch: {
      en: 'easy origami for beginners',
      'zh-TW': '簡單摺紙 初學者',
    },
    videos: [],
    tryIt: {
      minutes: 15,
      title: { en: 'Your first fold', 'zh-TW': '第一次摺紙' },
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
      },
    },
  },
  {
    id: 'coding',
    emoji: '💻',
    hue: 140,
    name: { en: 'Coding', 'zh-TW': '程式設計' },
    tagline: {
      en: 'Tell a computer what to do and watch it happen.',
      'zh-TW': '告訴電腦該做什麼,然後看它照做。',
    },
    topics: ['coding', 'technology'],
    searchTerms: { en: 'computer programming', 'zh-TW': '程式設計' },
    youtubeSearch: {
      en: 'python for beginners',
      'zh-TW': 'Python 初學者 教學',
    },
    videos: [],
    tryIt: {
      minutes: 15,
      title: { en: 'A program that greets you', 'zh-TW': '會跟你打招呼的程式' },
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
      },
    },
  },
];

export function getHobbyById(id) {
  return HOBBIES.find((hobby) => hobby.id === id);
}