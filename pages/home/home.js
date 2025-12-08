Page({
  data: {
    // 轮播图或 Hero 区域数据（如果有动态需求）
    heroTitle: '每天10分钟\n英语启蒙好伙伴',

    // 首页推荐场景数据
    scenes: [
      { id: 'house', name: '我的家', emoji: '🏠', image: '/images/hero/我的家.jpg', count: 17 },
      { id: 'animals', name: '小动物', emoji: '🐻', image: '/images/hero/小动物.png', count: 9 },
      { id: 'food', name: '好吃的', emoji: '🍎', image: '/images/hero/好吃的.jpg', count: 10 },
      { id: 'colors', name: '颜色', emoji: '🌈', image: '/images/hero/颜色.jpg', count: 14 }
    ]
  },

  onLoad() {
    // 这里可以请求后端获取最新的推荐场景
  },



  // === 核心跳转逻辑 ===

  // 1. 绘本点读 (进入书架，选择 4 本之一)
  goBookRead() {
    wx.navigateTo({
      url: '/pkgBook/shelf/shelf',
      fail: (err) => {
        console.error('跳转失败，请检查 app.json 分包配置', err);
        wx.showToast({ title: '功能即将上线', icon: 'none' });
      }
    });
  },

  // 2. 绘本馆 (进入分包页面)
  goBook() {
    wx.navigateTo({
      url: '/pkgBook/shelf/shelf'
    });
  },

  // 3. 字母拼读 (进入分包页面)
  goPhonics() {
    wx.navigateTo({
      url: '/pkgPhonics/phonics/phonics'
    });
  },

  // 4. 更多玩法 (进入分包页面)
  goMore() {
    wx.navigateTo({
      url: '/pkgMore/more/more'
    });
  },

  // === TabBar 跳转 (核心功能) ===

  // 跳转到“学习”Tab
  goLearn() {
    // 清除之前的选择，默认显示全部或上次状态
    wx.removeStorageSync('selectedScene');
    wx.switchTab({
      url: '/pages/learn/learn'
    });
  },

  // 跳转到“游戏”Tab
  goGame() {
    wx.switchTab({
      url: '/pages/game/game'
    });
  },

  // 跳转到“AI伙伴”Tab
  goAI() {
    wx.switchTab({
      url: '/pages/ai/ai'
    });
  },

  // === 带参数的 TabBar 跳转 ===

  // 特殊入口：从「我的家」卡片进入
  goHouse() {
    // 1. 存参数
    wx.setStorageSync('selectedScene', 'house');
    // 2. 切 Tab
    wx.switchTab({
      url: '/pages/learn/learn'
    });
  },

  // 特殊入口：从「今日推荐」列表进入
  goScene(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;

    console.log('即将跳转场景:', id);

    // 1. 存参数
    wx.setStorageSync('selectedScene', id);
    // 2. 切 Tab
    wx.switchTab({
      url: '/pages/learn/learn'
    });
  },

  // 分享给好友
  onShareAppMessage() {
    return {
      title: '我家宝贝在用这个学英语，很有趣！',
      path: '/pages/index/index'
    };
  }
});
