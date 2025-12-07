const books = [
  {
    id: 'benny',
    title: "Benny's Rainbow Seeds",
    cover: "cover.jpg",
    pagesCount: 10
  },
  {
    id: 'gabby',
    title: "Gabby's Tall Treats",
    cover: "cover.jpg",
    pagesCount: 8
  },
  {
    id: 'mouse',
    title: "Little Mouse’s Adventure",
    cover: "cover.jpg",
    pagesCount: 6
  },
  {
    id: 'sammy',
    title: "Sammy Snake’s Silly Song",
    cover: "cover.jpg",
    pagesCount: 6
  }
];

Page({
  data: {
    list: []
  },

  onShow() {
    this.buildList();
  },

  getBookResourceUrl(bookId, fileName) {
    return `/images/books/${bookId}/${fileName}`;
  },

  buildList() {
    const list = books.map(b => {
      const key = `book_progress:${b.id}`;
      const p = wx.getStorageSync(key);
      let progressText = 'NEW';
      if (p && typeof p.index === 'number' && b.pagesCount) {
        const percent = Math.max(0, Math.min(100, Math.round(((p.index + 1) / b.pagesCount) * 100)));
        progressText = percent >= 100 ? '已读 100%' : `已读 ${percent}%`;
      }
      const fullCoverUrl = this.getBookResourceUrl(b.id, b.cover);
      return {
        ...b,
        progressText,
        _cover: fullCoverUrl
      };
    });
    this.setData({ list });
  },

  onCoverError(e) {
    const { index } = e.currentTarget.dataset;
    const key = `list[${index}]._cover`;
    this.setData({ [key]: '/images/Group.jpg' });
  },

  openBook(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pkgBook/book/book?id=${id}` });
  }
});

