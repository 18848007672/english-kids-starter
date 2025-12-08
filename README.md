# english-kids-starter

WeChat Mini Program for kids learning English. Includes 4 picture books with robust loading (cover.jpg, page01.jpg ...), reading progress, and a clean repo ready for GitHub.

## 1. 环境要求
- 微信开发者工具（基础库建议 ≥ 3.10，当前调试为 3.12.0）
- Node.js ≥ 18（仅用于运行脚本，可选）

## 2. 如何运行（在微信开发者工具）
1) 打开微信开发者工具 → 小程序 → 选择项目根目录。
2) AppID：使用你的 AppID（本项目之前使用过：wx203f7d729e8fb5a6）。
3) 打开后点击“编译”。
4) 入口为 tabBar 首页（pages/home/home）。在首页中进入“AI伴读”或其他功能页；绘本位于 分包 pkgBook：
   - 书架：pkgBook/shelf/shelf
   - 阅读：pkgBook/book/book

若想直接打开书架，可在开发者工具地址栏输入：/pkgBook/shelf/shelf

## 3. 项目结构（节选）
- app.js / app.json / app.wxss
- pages/* ...
- pkgBook/
  - shelf/ 书架页（展示 4 本绘本）
  - book/  阅读页（翻页、显示文字、计算进度）
- images/books/
  - benny|gabby|mouse|sammy/
    - cover.jpg
    - page01.jpg, page02.jpg, ...
    - 注意：sammy 含 jpg + png 混合，代码已处理
- scripts/（图片工具脚本，选用）

## 4. 绘本数据与规则
- 书架（pkgBook/shelf/shelf.js）
  - 使用统一封面文件名 cover.jpg
  - 展示阅读进度（本地缓存 key：book_progress:{id}）
- 阅读页（pkgBook/book/book.js）
  - BOOKS_DB 内置 4 本书的标题与文本
  - 图片按 /images/books/{id}/pageNN.jpg 规则；sammy 使用 customImages 兼容 png
  - 进入/翻页时保存进度（index + time）

## 5. 常见问题
- Page route 错误：通常为 JS 语法错误或某页 JSON 配置错误。已修复历史问题；如遇此类问题，先“清缓存并重启”开发者工具。
- 封面不显示：确保 images/books/{id}/cover.jpg 存在。若不存在会回退为 /images/Group.jpg。
- 只显示一本：已修正书架循环（wx:for 直接写在卡片 view 上）。
- 真机调试 fork timeout：开发者工具环境问题，重启/清缓存/重启电脑。

## 6. 脚本（可选）
- 安装依赖：
  npm ci
- 压缩图片：
  npm run compress
  (使用 scripts/compress-images.js 与 sharp)

## 7. GitHub
- 仓库地址：https://github.com/18848007672/english-kids-starter
- 常用命令：
  git add .
  git commit -m "feat: ..."
  git push

## 8. License
- 私有项目（Private）或按你的需要添加 LICENSE。

