// pkgBook/book/book.js

// === 书籍内容数据库 ===
const BOOKS_DB = {
  benny: {
    title: "Benny's Rainbow Seeds",
    texts: [
      "Benny the bear had a bag of magic seeds.",
      "He planted one red seed in the soil.",
      "Pop! A giant red lollipop flower grew for Benny!",
      "His friend Squirrel looked sad. ‘I have no seeds.’ she said.",
      "Benny thought for a moment, and gave her a yellow seed.",
      "They planted the seeds together and waited.",
      "Pop! A giant yellow balloon flower grew for Squirrel!",
      "More friends came, looking with wonder.",
      "Benny and Squirrel shared all their magic seeds.",
      "Soon, the whole garden was filled with a rainbow of treats!"
    ],
    imageFormat: (i) => `page${String(i).padStart(2, '0')}.jpg`
  },

  gabby: {
    title: "Gabby's Tall Treats",
    texts: [
      "Gabby is a very tall giraffe.",
      "She loves to bake cookies in her kitchen.",
      "But her long neck always made the kitchen messy!",
      "She tried to reach the top shelf.",
      "Oops! The flour fell down!",
      "Gabby cleaned up the mess.",
      "She made a tall cake for her friends.",
      "Everyone loved Gabby's tall treats!"
    ],
    imageFormat: (i) => `page${String(i).padStart(2, '0')}.jpg`
  },

  mouse: {
    title: "Little Mouse’s Adventure",
    texts: [
      "Little Mouse was looking for a snack.",
      "He found a piece of cheese.",
      "Blue cheese NO! Too stinky!",
      "He kept looking for something yummy.",
      "He found a big red strawberry.",
      "Yum! This is the best snack ever!"
    ],
    imageFormat: (i) => `page${String(i).padStart(2, '0')}.jpg`
  },

  sammy: {
    title: "Sammy Snake’s Silly Song",
    texts: [
      "Sammy the snake loves to sing.",
      "He sings a silly song all day long.",
      "His friends dance to the music.",
      "Sammy's song makes everyone happy.",
      "They all sing together.",
      "What a fun day for Sammy!"
    ],
    customImages: [
      "page01.jpg", "page02.png", "page03.png",
      "page04.jpg", "page05.png", "page06.jpg"
    ]
  }
};

Page({
  data: {
    bookId: null,
    title: '',
    pages: [],
    currentPage: 0,
    currentContent: null,
    isBgmPlaying: false
  },

  bgmContext: null,

  onLoad(options) {
    const { id } = options;
    const bookId = id || 'benny';
    this.setData({ bookId });
    this.loadBookData(bookId);
  },

  onUnload() {
    if (this.bgmContext) {
      this.bgmContext.stop();
      this.bgmContext.destroy();
    }
  },

  loadBookData(id) {
    const bookInfo = BOOKS_DB[id];
    if (!bookInfo) {
      wx.showToast({ title: '未找到该绘本', icon: 'none' });
      return;
    }

    const pages = bookInfo.texts.map((text, index) => {
      let imageName = '';
      if (bookInfo.customImages) {
        imageName = bookInfo.customImages[index] || `page${String(index+1).padStart(2, '0')}.jpg`;
      } else {
        imageName = bookInfo.imageFormat(index + 1);
      }
      return {
        image: `/images/books/${id}/${imageName}`,
        text: text,
        audio: ''
      };
    });

    this.setData({
      title: bookInfo.title,
      pages: pages
    });

    this.renderPage(0);
  },

  renderPage(index) {
    if (index < 0 || index >= this.data.pages.length) return;
    const pageData = this.data.pages[index];
    this.setData({
      currentPage: index,
      currentContent: pageData
    });
    wx.setNavigationBarTitle({ title: `第 ${index + 1} 页` });
    wx.setStorageSync(`book_progress:${this.data.bookId}`, { index: index, time: Date.now() });
  },

  prevPage() {
    this.renderPage(this.data.currentPage - 1);
  },

  nextPage() {
    if (this.data.currentPage < this.data.pages.length - 1) {
      this.renderPage(this.data.currentPage + 1);
    } else {
      wx.showToast({ title: '读完啦！', icon: 'success' });
    }
  },

  playAudio() {
    wx.showToast({ title: '暂无音频', icon: 'none' });
  },

  toggleBgm() {
    wx.showToast({ title: '背景音乐', icon: 'none' });
  }
});
