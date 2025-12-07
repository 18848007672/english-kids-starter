const recorderManager = wx.getRecorderManager();

const SCORE_API = 'http://127.0.0.1:3000/score';

Page({
  data: {
    sentences: [
      { en: 'I have a red apple.', cn: '我有一个红苹果。' },
      { en: 'The cat is cute.', cn: '这只猫咪真可爱。' }
    ],
    currentIndex: 0,
    currentSentence: null,
    isRecording: false,
    score: null,
    comment: ''
  },

  onLoad() {
    this.updateCurrentSentence();
    // 录音回调只需绑定一次
    recorderManager.onStop((res) => {
      const { tempFilePath } = res || {};
      console.log('录音文件路径：', tempFilePath);
      // 优先调用后端评分，失败则回退到本地模拟
      this.uploadAndScore(tempFilePath).catch(() => this.simulateAIScoring());
    });
    recorderManager.onError((e) => {
      console.error('录音错误：', e);
      wx.showToast({ title: '录音失败', icon: 'none' });
      this.setData({ isRecording: false });
    });
  },



  updateCurrentSentence() {
    const current = this.data.sentences[this.data.currentIndex] || null;
    this.setData({ currentSentence: current });
  },

  playDemo() {
    wx.showToast({
      title: '这里可以播放示范音频',
      icon: 'none'
    });
  },

  // 录音开关：开始 -> 停止；停止后在 onStop 内打分
  toggleRecord() {
    const willStart = !this.data.isRecording;
    if (willStart) {
      this.ensureRecordAuth().then((ok) => {
        if (!ok) return;
        this.setData({ isRecording: true });
        wx.showToast({ title: '正在录音...', icon: 'none' });
        recorderManager.start({
          format: 'mp3',
          duration: 60 * 1000,
          sampleRate: 16000,
          numberOfChannels: 1,
          encodeBitRate: 48000
        });
      });
    } else {
      this.setData({ isRecording: false });
      recorderManager.stop();
    }
  },

  // 权限申请：已授权直接通过，未授权弹窗引导去设置
  ensureRecordAuth() {
    return new Promise((resolve) => {
      wx.getSetting({
        success: (res) => {
          if (res && res.authSetting && res.authSetting['scope.record']) return resolve(true);
          wx.authorize({
            scope: 'scope.record',
            success: () => resolve(true),
            fail: () => {
              wx.showModal({
                title: '需要录音权限',
                content: '请在设置中开启录音权限后再试',
                confirmText: '去设置',
                cancelText: '取消',
                success: (ret) => {
                  if (ret.confirm) {
                    wx.openSetting({
                      success: (s) => resolve(!!(s.authSetting && s.authSetting['scope.record'])),
  // 上传到后端进行评分（开发模式：本地 127.0.0.1:3000）
  uploadAndScore(filePath) {
    return new Promise((resolve, reject) => {
      if (!filePath) return reject(new Error('no_file'));
      wx.showLoading({ title: 'AI 评分中...' });
      wx.uploadFile({
        url: SCORE_API,
        filePath,
        name: 'audio',
        formData: {
          text: (this.data.currentSentence && this.data.currentSentence.en) || ''
        },
        success: (res) => {
          wx.hideLoading();
          let data = {};
          try {
            data = typeof res.data === 'string' ? JSON.parse(res.data) : (res.data || {});
          } catch (e) {
            console.warn('parse score response failed', e, res.data);
          }
          const score = typeof data.score === 'number' ? data.score : Math.floor(Math.random() * 20) + 80;
          const comment = data.comment || (score > 90 ? '太棒了！发音很标准！' : '不错哦，多练习会更好！');
          this.setData({ isRecording: false, score, comment });
          resolve(data);
        },
        fail: (err) => {
          wx.hideLoading();
          console.error('upload score failed', err);
          wx.showToast({ title: '评分失败，使用本地模拟', icon: 'none' });
          reject(err);
        }
      });
    });
  },
                      fail: () => resolve(false)
                    });
                  } else {
                    resolve(false);
                  }
                }
              });
            }
          });
        },
        fail: () => resolve(false)
      });
    });
  },

  onHide() {
    if (this.data.isRecording) {
      this.setData({ isRecording: false });
      try { recorderManager.stop(); } catch (e) {}
    }
  },

  onUnload() {
    if (this.data.isRecording) {
      this.setData({ isRecording: false });
      try { recorderManager.stop(); } catch (e) {}
    }
  },

  nextSentence() {
    const nextIndex =
      this.data.currentIndex + 1 < this.data.sentences.length
        ? this.data.currentIndex + 1
        : 0;
    this.setData({
      currentIndex: nextIndex,
      score: null,
      comment: ''
    }, () => {
      this.updateCurrentSentence();
    });
  }
});