Component({
  data: {
    selected: 0,
    color: "#999999",
    selectedColor: "#FF7A9A",
    list: [
      {
        pagePath: "/pages/home/home",
        text: "首页",
        iconPath: "/images/导航栏/首页.png",
        selectedIconPath: "/images/导航栏/首页.png"
      },
      {
        pagePath: "/pages/learn/learn",
        text: "单词",
        iconPath: "/images/导航栏/单词.png",
        selectedIconPath: "/images/导航栏/单词.png"
      },
      {
        pagePath: "/pages/game/game",
        text: "游戏",
        iconPath: "/images/导航栏/游戏.png",
        selectedIconPath: "/images/导航栏/游戏.png"
      },
      {
        pagePath: "/pages/ai/ai",
        text: "AI伴读",
        iconPath: "/images/导航栏/AI伴读.png",
        selectedIconPath: "/images/导航栏/AI伴读.png"
      }
    ]
  },
  methods: {
    switchTab(e) {
      const { path } = e.currentTarget.dataset;
      if (path) {
        wx.switchTab({ url: path });
      }
    }
  }
});

