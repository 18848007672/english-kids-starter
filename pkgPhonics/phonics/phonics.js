Page({
  data: {
    letters: [
      { letter: 'A', sound: 'eɪ', word: 'apple', cn: '苹果', image: '../images/字母拼读/Aa.jpg' },
      { letter: 'B', sound: 'biː', word: 'ball', cn: '球', image: '../images/字母拼读/Bb.jpg' },
      { letter: 'C', sound: 'siː', word: 'cat', cn: '猫', image: '../images/字母拼读/Cc.jpg' },
      { letter: 'D', sound: 'diː', word: 'dog', cn: '狗', image: '../images/字母拼读/Dd.jpg' },
      { letter: 'E', sound: 'iː', word: 'egg', cn: '鸡蛋', image: '../images/字母拼读/Ee.jpg' },
      { letter: 'F', sound: 'ef', word: 'fish', cn: '鱼', image: '../images/字母拼读/Ff.jpg' },
      { letter: 'G', sound: 'dʒiː', word: 'goat', cn: '山羊', image: '../images/字母拼读/Gg.jpg' },
      { letter: 'H', sound: 'eɪt͡ʃ', word: 'hat', cn: '帽子', image: '../images/字母拼读/Hh.jpg' },
      { letter: 'I', sound: 'aɪ', word: 'ice', cn: '冰', image: '../images/字母拼读/Ii.jpg' },
      { letter: 'J', sound: 'dʒeɪ', word: 'juice', cn: '果汁' },
      { letter: 'K', sound: 'keɪ', word: 'kite', cn: '风筝' },
      { letter: 'L', sound: 'el', word: 'lion', cn: '狮子' },
      { letter: 'M', sound: 'em', word: 'milk', cn: '牛奶' },
      { letter: 'N', sound: 'en', word: 'nose', cn: '鼻子' },
      { letter: 'O', sound: 'oʊ', word: 'orange', cn: '橙子' },
      { letter: 'P', sound: 'piː', word: 'pig', cn: '小猪' },
      { letter: 'Q', sound: 'kjuː', word: 'queen', cn: '女王' },
      { letter: 'R', sound: 'ɑːr', word: 'rabbit', cn: '兔子' },
      { letter: 'S', sound: 'es', word: 'sun', cn: '太阳' },
      { letter: 'T', sound: 'tiː', word: 'table', cn: '桌子' },
      { letter: 'U', sound: 'juː', word: 'umbrella', cn: '雨伞' },
      { letter: 'V', sound: 'viː', word: 'van', cn: '小货车' },
      { letter: 'W', sound: 'ˈdʌbəl.juː', word: 'water', cn: '水' },
      { letter: 'X', sound: 'eks', word: 'box', cn: '盒子' },
      { letter: 'Y', sound: 'waɪ', word: 'yo-yo', cn: '溜溜球' },
      { letter: 'Z', sound: 'ziː', word: 'zoo', cn: '动物园' }
    ],
    currentIndex: 0,
    currentLetter: null
  },

  onLoad() {
    this.updateCurrentLetter(0);
  },

  playLetter() {
    wx.showToast({
      title: '这里可以播放字母发音',
      icon: 'none'
    });
  },

  playWord() {
    wx.showToast({
      title: '这里可以播放示例单词发音',
      icon: 'none'
    });
  },

  updateCurrentLetter(index) {
    const letter = this.data.letters[index] || null;
    this.setData({
      currentIndex: index,
      currentLetter: letter
    });
  },

  selectLetter(e) {
    const index = e.currentTarget.dataset.index;
    this.updateCurrentLetter(index);
  }
});


