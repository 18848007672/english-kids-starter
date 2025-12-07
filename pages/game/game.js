Page({
  data: {
    round: 1,
    totalRounds: 3,
    currentQuestion: null, // 当前题目数据

    // 题库数据（实际开发中可能从服务器获取）
    questions: [
      {
        round: 1,
        answerId: 1, // 正确答案是 id:1 (苹果)
        audio: '/audio/apple.mp3',
        options: [
          { id: 1, image: '/images/apple.jpg' },
          { id: 2, image: '/images/banana.jpg' },
          { id: 3, image: '/images/watermelon.jpg' },
          { id: 4, image: '/images/strawberry.jpg' }
        ]
      },
      {
        round: 2,
        answerId: 3, // 正确答案是 id:3 (猫)
        audio: '/audio/cat.mp3',
        options: [
          { id: 1, image: '/images/dog.jpg' },
          { id: 2, image: '/images/bird.jpg' },
          { id: 3, image: '/images/cat.jpg' },
          { id: 4, image: '/images/fish.jpg' }
        ]
      }
    ]
  },



  onLoad() {
    this.loadQuestion(1);
  },

  // 加载指定关卡的题目
  loadQuestion(roundNum) {
    const question = this.data.questions.find(q => q.round === roundNum);
    if (question) {
      this.setData({
        round: roundNum,
        currentQuestion: question
      });
      // 自动播放题目音频
      this.playQuestionAudio();
    } else {
      wx.showToast({ title: '通关啦！', icon: 'success' });
    }
  },

  playQuestionAudio() {
    // 播放当前题目的音频
    if(this.data.currentQuestion) {
       console.log("Play:", this.data.currentQuestion.audio);
       // 实际代码: const audio = wx.createInnerAudioContext(); ...
    }
  },

  chooseOption(e) {
    const id = e.currentTarget.dataset.id;
    const isRight = id === this.data.currentQuestion.answerId;

    if (isRight) {
      wx.showToast({ title: '答对啦！', icon: 'success' });
      setTimeout(() => {
        // 延迟 1 秒进入下一关
        this.loadQuestion(this.data.round + 1);
      }, 1000);
    } else {
      wx.showToast({ title: '再试试看哦~', icon: 'none' });
    }
  }
});
