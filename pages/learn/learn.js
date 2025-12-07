const innerAudioContext = wx.createInnerAudioContext();

Page({
  data: {
    // 当前场景 id（和首页的 scene id 保持一致）
    scene: 'house',
    // 各个场景下的单词列表
    wordsByScene: {
      house: [
        {
          id: 1,
          en: 'chair',
          phonetic: 'tʃeər',
          cn: '椅子',
          image: '/images/我的家/chair.jpg',
          sentenceEn: 'Sit on the chair.',
          sentenceCn: '坐在椅子上。',
          audio: ''
        },
        {
          id: 2,
          en: 'table',
          phonetic: 'ˈteɪbl',
          cn: '桌子',
          image: '/images/我的家/table.jpg',
          sentenceEn: 'This is a table.',
          sentenceCn: '这是一张桌子。',
          audio: ''
        },
        {
          id: 3,
          en: 'sofa',
          phonetic: 'ˈsoʊfə',
          cn: '沙发',
          image: '/images/我的家/sofa.jpg',
          sentenceEn: 'The sofa is comfortable.',
          sentenceCn: '这张沙发很舒服。',
          audio: ''
        },
        {
          id: 4,
          en: 'lamp',
          phonetic: 'læmp',
          cn: '台灯',
          image: '/images/我的家/lamp.jpg',
          sentenceEn: 'Turn on the lamp.',
          sentenceCn: '把台灯打开。',
          audio: ''
        },
        {
          id: 5,
          en: 'bed',
          phonetic: 'bed',
          cn: '床',
          image: '/images/我的家/bed.jpg',
          sentenceEn: 'The bed is soft.',
          sentenceCn: '床很柔软。',
          audio: ''
        },
        {
          id: 6,
          en: 'mirror',
          phonetic: 'ˈmɪrər',
          cn: '镜子',
          image: '/images/我的家/mirror.jpg',
          sentenceEn: 'Look in the mirror.',
          sentenceCn: '照照镜子。',
          audio: ''
        },
        {
          id: 7,
          en: 'desk',
          phonetic: 'desk',
          cn: '书桌',
          image: '/images/我的家/desk.jpg',
          sentenceEn: 'Do homework at the desk.',
          sentenceCn: '在书桌上做作业。',
          audio: ''
        },
        {
          id: 8,
          en: 'clock',
          phonetic: 'klɒk',
          cn: '时钟',
          image: '/images/我的家/clock.jpg',
          sentenceEn: 'The clock goes tick-tock.',
          sentenceCn: '时钟滴答作响。',
          audio: ''
        },
        {
          id: 9,
          en: 'wardrobe',
          phonetic: 'ˈwɔːrdroʊb',
          cn: '衣柜',
          image: '/images/我的家/wardrobe.jpg',
          sentenceEn: 'Clothes are in the wardrobe.',
          sentenceCn: '衣服在衣柜里。',
          audio: ''
        },
        {
          id: 10,
          en: 'refrigerator',
          phonetic: 'rɪˈfrɪdʒəˌreɪtər',
          cn: '冰箱',
          image: '/images/我的家/refrigerator.jpg',
          sentenceEn: 'Milk is in the refrigerator.',
          sentenceCn: '牛奶在冰箱里。',
          audio: ''
        },
        {
          id: 11,
          en: 'stove',
          phonetic: 'stoʊv',
          cn: '炉子',
          image: '/images/我的家/stove.jpg',
          sentenceEn: 'Be careful near the stove.',
          sentenceCn: '靠近炉子要小心。',
          audio: ''
        },
        {
          id: 12,
          en: 'bathtub',
          phonetic: 'ˈbæθtʌb',
          cn: '浴缸',
          image: '/images/我的家/bathtub.jpg',
          sentenceEn: 'The baby is in the bathtub.',
          sentenceCn: '宝宝在浴缸里。',
          audio: ''
        },
        {
          id: 13,
          en: 'shower',
          phonetic: 'ˈʃaʊər',
          cn: '淋浴',
          image: '/images/我的家/shower.jpg',
          sentenceEn: 'Take a shower.',
          sentenceCn: '去洗个澡。',
          audio: ''
        },
        {
          id: 14,
          en: 'toilet',
          phonetic: 'ˈtɔɪlət',
          cn: '马桶',
          image: '/images/我的家/toilet.jpg',
          sentenceEn: 'The toilet is clean.',
          sentenceCn: '马桶很干净。',
          audio: ''
        },
        {
          id: 15,
          en: 'television',
          phonetic: 'ˈtelɪˌvɪʒn',
          cn: '电视',
          image: '/images/我的家/television.jpg',
          sentenceEn: 'Turn off the television.',
          sentenceCn: '把电视关掉。',
          audio: ''
        },
        {
          id: 16,
          en: 'drawer',
          phonetic: 'drɔːr',
          cn: '抽屉',
          image: '/images/我的家/drawer.jpg',
          sentenceEn: 'Open the drawer.',
          sentenceCn: '把抽屉打开。',
          audio: ''
        },
        {
          id: 17,
          en: 'bookshelf',
          phonetic: 'ˈbʊkʃelf',
          cn: '书架',
          image: '/images/我的家/bookshelf.jpg',
          sentenceEn: 'Books are on the bookshelf.',
          sentenceCn: '书在书架上。',
          audio: ''
        }
      ],
      animals: [
        {
          id: 1,
          en: 'bear',
          phonetic: 'beə',
          cn: '熊',
          image: '/images/小动物/bear.jpg',
          sentenceEn: 'The bear is big.',
          sentenceCn: '这只熊很大。',
          audio: ''
        },
        {
          id: 2,
          en: 'cow',
          phonetic: 'kaʊ',
          cn: '奶牛',
          image: '/images/小动物/cow.jpg',
          sentenceEn: 'The cow eats grass.',
          sentenceCn: '奶牛在吃草。',
          audio: ''
        },
        {
          id: 3,
          en: 'duck',
          phonetic: 'dʌk',
          cn: '鸭子',
          image: '/images/小动物/duck.jpg',
          sentenceEn: 'The duck swims fast.',
          sentenceCn: '这只鸭子游得很快。',
          audio: ''
        },
        {
          id: 4,
          en: 'elephant',
          phonetic: 'ˈelɪfənt',
          cn: '大象',
          image: '/images/小动物/elephant.jpg',
          sentenceEn: 'The elephant has a long nose.',
          sentenceCn: '大象有长鼻子。',
          audio: ''
        },
        {
          id: 5,
          en: 'fox',
          phonetic: 'fɒks',
          cn: '狐狸',
          image: '/images/小动物/fox.jpg',
          sentenceEn: 'The fox runs quickly.',
          sentenceCn: '狐狸跑得很快。',
          audio: ''
        },
        {
          id: 6,
          en: 'horse',
          phonetic: 'hɔːrs',
          cn: '马',
          image: '/images/小动物/horse.jpg',
          sentenceEn: 'The horse can jump.',
          sentenceCn: '马会跳。',
          audio: ''
        },
        {
          id: 7,
          en: 'pig',
          phonetic: 'pɪɡ',
          cn: '小猪',
          image: '/images/小动物/pig.jpg',
          sentenceEn: 'The pig is cute.',
          sentenceCn: '小猪很可爱。',
          audio: ''
        },
        {
          id: 8,
          en: 'sheep',
          phonetic: 'ʃiːp',
          cn: '绵羊',
          image: '/images/小动物/sheep.jpg',
          sentenceEn: 'The sheep has white wool.',
          sentenceCn: '绵羊有白色的毛。',
          audio: ''
        },
        {
          id: 9,
          en: 'tiger',
          phonetic: 'ˈtaɪɡər',
          cn: '老虎',
          image: '/images/小动物/tiger.jpg',
          sentenceEn: 'The tiger is strong.',
          sentenceCn: '老虎很强壮。',
          audio: ''
        }
      ],
      food: [
        {
          id: 1,
          en: 'apple',
          phonetic: 'ˈæpl',
          cn: '苹果',
          image: '/images/水果/apple.jpg',
          sentenceEn: 'I have a red apple.',
          sentenceCn: '我有一个红苹果。',
          audio: ''
        },
        {
          id: 2,
          en: 'banana',
          phonetic: 'bəˈnænə',
          cn: '香蕉',
          image: '/images/水果/banana.jpg',
          sentenceEn: 'The banana is yellow.',
          sentenceCn: '香蕉是黄色的。',
          audio: ''
        },
        {
          id: 3,
          en: 'cherry',
          phonetic: 'ˈtʃeri',
          cn: '樱桃',
          image: '/images/水果/cherry.jpg',
          sentenceEn: 'Cherries are sweet.',
          sentenceCn: '樱桃很甜。',
          audio: ''
        },
        {
          id: 4,
          en: 'lemon',
          phonetic: 'ˈlemən',
          cn: '柠檬',
          image: '/images/水果/lemon.jpg',
          sentenceEn: 'Lemon juice is sour.',
          sentenceCn: '柠檬汁很酸。',
          audio: ''
        },
        {
          id: 5,
          en: 'mango',
          phonetic: 'ˈmæŋɡoʊ',
          cn: '芒果',
          image: '/images/水果/mango.jpg',
          sentenceEn: 'I like mango.',
          sentenceCn: '我喜欢芒果。',
          audio: ''
        },
        {
          id: 6,
          en: 'peach',
          phonetic: 'piːtʃ',
          cn: '桃子',
          image: '/images/水果/peach.jpg',
          sentenceEn: 'The peach is soft.',
          sentenceCn: '桃子很软。',
          audio: ''
        },
        {
          id: 7,
          en: 'pear',
          phonetic: 'per',
          cn: '梨',
          image: '/images/水果/pear.jpg',
          sentenceEn: 'The pear is juicy.',
          sentenceCn: '梨很多汁。',
          audio: ''
        },
        {
          id: 8,
          en: 'pineapple',
          phonetic: 'ˈpaɪnˌæpl',
          cn: '菠萝',
          image: '/images/水果/pineapple.jpg',
          sentenceEn: 'Pineapple is tasty.',
          sentenceCn: '菠萝很好吃。',
          audio: ''
        },
        {
          id: 9,
          en: 'strawberry',
          phonetic: 'ˈstrɔːˌberi',
          cn: '草莓',
          image: '/images/水果/strawberry.jpg',
          sentenceEn: 'I love strawberries.',
          sentenceCn: '我喜欢草莓。',
          audio: ''
        },
        {
          id: 10,
          en: 'watermelon',
          phonetic: 'ˈwɔːtərˌmelən',
          cn: '西瓜',
          image: '/images/水果/watermelon.jpg',
          sentenceEn: 'Watermelon is cool and sweet.',
          sentenceCn: '西瓜又凉又甜。',
          audio: ''
        }
      ],
      colors: [
        { id: 1, en: 'red', phonetic: 'red', cn: '红色', image: '/images/颜色/red.jpg', sentenceEn: 'The apple is red.', sentenceCn: '苹果是红色的。', audio: '' },
        { id: 2, en: 'blue', phonetic: 'bluː', cn: '蓝色', image: '/images/颜色/blue.jpg', sentenceEn: 'The sky is blue.', sentenceCn: '天空是蓝色的。', audio: '' },
        { id: 3, en: 'green', phonetic: 'ɡriːn', cn: '绿色', image: '/images/颜色/green.jpg', sentenceEn: 'The leaf is green.', sentenceCn: '叶子是绿色的。', audio: '' },
        { id: 4, en: 'yellow', phonetic: 'ˈjel.oʊ', cn: '黄色', image: '/images/颜色/yellow.jpg', sentenceEn: 'The banana is yellow.', sentenceCn: '香蕉是黄色的。', audio: '' },
        { id: 5, en: 'pink', phonetic: 'pɪŋk', cn: '粉色', image: '/images/颜色/pink.jpg', sentenceEn: 'The flower is pink.', sentenceCn: '花是粉色的。', audio: '' },
        { id: 6, en: 'purple', phonetic: 'ˈpɜːrpl', cn: '紫色', image: '/images/颜色/purple.jpg', sentenceEn: 'The bag is purple.', sentenceCn: '包是紫色的。', audio: '' },
        { id: 7, en: 'orange', phonetic: 'ˈɔːrɪndʒ', cn: '橙色', image: '/images/颜色/orange.jpg', sentenceEn: 'The ball is orange.', sentenceCn: '球是橙色的。', audio: '' },
        { id: 8, en: 'black', phonetic: 'blæk', cn: '黑色', image: '/images/颜色/black.jpg', sentenceEn: 'The cat is black.', sentenceCn: '猫是黑色的。', audio: '' },
        { id: 9, en: 'white', phonetic: 'waɪt', cn: '白色', image: '/images/颜色/white.jpg', sentenceEn: 'The snow is white.', sentenceCn: '雪是白色的。', audio: '' },
        { id: 10, en: 'brown', phonetic: 'braʊn', cn: '棕色', image: '/images/颜色/brown.jpg', sentenceEn: 'The box is brown.', sentenceCn: '盒子是棕色的。', audio: '' },
        { id: 11, en: 'grey', phonetic: 'ɡreɪ', cn: '灰色', image: '/images/颜色/grey.jpg', sentenceEn: 'The cloud is grey.', sentenceCn: '云是灰色的。', audio: '' },
        { id: 12, en: 'gold', phonetic: 'ɡoʊld', cn: '金色', image: '/images/颜色/gold.jpg', sentenceEn: 'The star is gold.', sentenceCn: '星星是金色的。', audio: '' },
        { id: 13, en: 'silver', phonetic: 'ˈsɪlvər', cn: '银色', image: '/images/颜色/silver.jpg', sentenceEn: 'The coin is silver.', sentenceCn: '硬币是银色的。', audio: '' },
        { id: 14, en: 'violet', phonetic: 'ˈvaɪələt', cn: '紫罗兰色', image: '/images/颜色/violet.jpg', sentenceEn: 'The flower is violet.', sentenceCn: '花是紫罗兰色的。', audio: '' }
      ]
    },
    // 当前实际展示的单词列表（由 scene 决定）
    words: [],
    currentIndex: 0,
    currentWord: null,
    isRecording: false
  },

  onUnload() {
    innerAudioContext.destroy();
  },

  // 根据当前索引更新当前单词
  updateCurrentWord(index) {
    const safeIndex =
      typeof index === 'number' ? index : this.data.currentIndex;
    const word = this.data.words[safeIndex] || null;
    this.setData({
      currentIndex: safeIndex,
      currentWord: word
    });
  },

  playAudio() {
    const current = this.data.currentWord;
    if (!current) {
      return;
    }
    if (!current.audio) {
      wx.showToast({
        title: '暂时用系统发音代替',
        icon: 'none'
      });
      // 这里可以接入微信同声传译 / TTS 能力或你自己的音频地址
      return;
    }
    innerAudioContext.src = current.audio;
    innerAudioContext.play();
  },

  startFollowRead() {
    wx.showToast({
      title: 'AI 伴读在单独页面，稍后可体验',
      icon: 'none'
    });
    wx.switchTab({
      url: '/pages/ai/ai'
    });
  },

  prevWord() {
    const index = this.data.currentIndex;
    if (index > 0) {
      this.updateCurrentWord(index - 1);
    }
  },

  nextWord() {
    const index = this.data.currentIndex;
    if (index < this.data.words.length - 1) {
      this.updateCurrentWord(index + 1);
    }
  },

  // 统一应用场景并刷新数据
  applyScene(scene) {
    const safe = scene && this.data.wordsByScene[scene] ? scene : 'house';
    const words = this.data.wordsByScene[safe] || [];
    this.setData({
      scene: safe,
      words
    }, () => {
      this.updateCurrentWord(0);
    });
  },

  onLoad(options) {
    // switchTab 不能携带参数，优先从 storage 取
    const fromStorage = wx.getStorageSync('selectedScene');
    const fromQuery = options && options.scene;
    const scene = fromStorage || fromQuery || 'house';
    this.applyScene(scene);
    if (fromStorage) wx.removeStorageSync('selectedScene');
  },

  onShow() {
    // 每次回到本页（切换 tab）时检查有没有需要切换的场景
    const fromStorage = wx.getStorageSync('selectedScene');
    if (fromStorage) {
      this.applyScene(fromStorage);
      wx.removeStorageSync('selectedScene');
    }
  }
});

