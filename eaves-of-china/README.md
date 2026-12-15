# 檐下中国 · 中国古建筑营造笔记

课程作业静态网站。以「中国古建筑」为题，从屋顶、斗拱、园林三个切口讲营造：五种屋顶形制、一座斗拱的六个零件、园林里的框景与借景。全站 5 个页面，原生 HTML / CSS / JavaScript，没有任何第三方框架、字体或图库依赖。

- 首页：`index.html`
- 屋顶：`roofs.html`
- 斗拱：`dougong.html`
- 园林：`garden.html`
- 附记：`about.html`

## 快速打开

直接双击 `index.html` 即可，所有资源都是相对路径，断网也能正常显示。

也可以双击 `Start-Site.bat`，或在本目录执行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 目录结构

```
eaves-of-china/
├─ index.html            首页
├─ roofs.html            第一章 · 五种屋顶
├─ dougong.html          第二章 · 斗拱与榫卯
├─ garden.html           第三章 · 园林借景
├─ about.html            附记 · 设计说明与留言
├─ ai.txt                全部生成提示词（插画、文案、配乐、视频脚本）
├─ README.md             本文件
├─ Start-Site.bat        一键打开
├─ css/
│  └─ style.css          全站样式（变量、布局、响应式、打印样式）
├─ js/
│  ├─ site-config.js     姓名/学号/学校/联系方式（改这一处，全站生效）
│  └─ main.js            交互脚本（标签页、构件高亮、榫卯试装、表单校验等）
├─ images/               14 张插图 + favicon
├─ audio/
│  └─ ting-yan.mp3       《听檐》古琴风配乐（代码合成，42 秒）
└─ videos/
   └─ demo.mp4           页面导览演示（63 秒，1280×720，约 6.5 MB）
```

## 改成自己的信息

打开 `js/site-config.js`，修改 `SITE_INFO` 里的字段即可：

```js
window.SITE_INFO = {
  author: "【姓名：徐杰】",
  studentId: "【学号：243817311724】",
  className: "【班级：17】",
  school: "文理",
  email: "【邮箱：徐杰@1234】",
  phone: "【电话：177-0000-0000】",
  year: "2026",
  updated: "2026-12"
};
```

页面上所有带 `data-info="author"` 之类属性的位置会自动替换，包括页脚、关于页、留言表单提示。若想彻底改掉占位符，也可以全局搜索 `【姓名】`、`【学号】`、`【班级】`、`【邮箱】`、`【电话】`。

## 演示视频

`videos/demo.mp4` 目前是用页面截图做的「页面导览」：片头 → 首页 → 三章卡片 → 屋顶 → 斗拱 → 榫卯 → 园林 → 设计说明 → 片尾，63 秒，带配乐，约 6.5 MB。它满足「3 分钟内、10 MB 以内、嵌入网页」的要求，但**没有真人讲解**。

如果老师要求本人出镜或口播，建议自己录一版替换：

1. 用 OBS / Windows 自带录屏，录 1280×720 或 1920×1080，2–3 分钟；
2. 讲清「选题—结构—技术点—原创素材」四件事；
3. 导出 H.264 MP4，控制在 10 MB 以内（码率 500–800 kbps 即可）；
4. 覆盖 `videos/demo.mp4`，首页的视频区会自动使用新文件。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `eaves-of-china`；
2. 把本文件夹里的**内容**上传到仓库根目录（`index.html` 必须在根目录，不要多套一层文件夹）；
3. 打开仓库 `Settings → Pages`；
4. `Source` 选 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`，保存；
5. 等 1–2 分钟，访问 `https://你的用户名.github.io/eaves-of-china/`。

命令行方式：

```bash
cd eaves-of-china
git init
git add .
git commit -m "檐下中国：中国古建筑营造笔记"
git branch -M main
git remote add origin https://github.com/你的用户名/eaves-of-china.git
git push -u origin main
```

提交时记得把仓库地址和 Pages 地址补进作业说明。

## 技术点对照

| 考核要求 | 实现位置 |
| --- | --- |
| 首页 + 2 个以上子页面 | 5 个页面，导航栏互通 |
| 导航栏、图文、卡片、图片排版 | 全站 `header` / `.cards` / `.split` / `.strip` |
| 传统文化配色 | 宣纸、墨、朱砂、黛青、石绿、赭金，定义在 `css/style.css` 顶部变量 |
| CSS 选择器、盒模型 | 全站；`box-sizing: border-box` 统一盒模型 |
| 浮动布局 | 屋顶页 `.float-figure`（脊兽图右浮动，段落绕排并清除浮动） |
| 弹性 / 网格布局 | 导航、卡片、分栏、图集、表单均为 Flex / Grid |
| 背景、边框、hover | 纸纹背景（CSS 渐变 + 内联 SVG 噪点）、分隔线、卡片与按钮 hover |
| 表格 | 屋顶页「形制对照表」、关于页「技术点对照表」 |
| 有序 / 无序列表 | 屋脊走兽（有序）、斗拱工序（有序）、造园要素（无序） |
| 表单控件 | 关于页留言表单：文本、邮箱、下拉、多行文本、单选、复选、按钮 |
| 音频 | 首页《听檐》，`<audio controls>` + 波形动画 |
| 视频 | 首页 `<video controls>`，嵌入 `videos/demo.mp4` |
| 动画 | 滚动显现、标签切换、构件高亮、榫卯试装、波形、进度条 |
| JavaScript 交互 | `js/main.js`：标签页键盘操作、构件联动、试装、图集滚动、表单校验 |
| 代码注释与编码 | 各文件分节注释；统一 UTF-8，无乱码 |
| 原创素材 | 14 张 AI 生成插画、代码合成配乐、手绘 SVG 示意图 |

## 素材与版权

- 插图：14 张，使用 AI 图像模型生成，提示词全部记录在 `ai.txt`，无第三方图库素材；
- 配乐：用 Python 合成（五声音阶、古琴指法模拟、卷积混响），无版权采样；
- 示意图：屋顶五式、斗拱分解、榫卯试装均为手写 SVG；
- 文字：参考《营造法式》《园冶》及公开建筑史资料后自行撰写，引用处已标注出处与年代；
- 字体：只使用系统自带宋体 / 黑体 / 楷体，不加载网络字体。

## 已验证

- Chrome / Edge 桌面端 1440、1280、1080 宽度；
- 720、520 宽度下的单列布局与汉堡菜单；
- 双击 `index.html` 本地打开（file://）音视频可播放；
- 五个页面相互跳转无空链接。

如遇字体或音视频不显示，先确认 `images/`、`audio/`、`videos/` 三个目录与 HTML 同级，且文件名大小写一致。
