# html-ppt-generator

**作者** 小程数字实验室 · **版本** [v1.2.0](https://github.com/jiangcwit/html-ppt-generator/tree/v1.2.0)

**用 AI 生成电影级 HTML PPT 演示。**

把一个主题、一份提纲、一篇公众号文章或一堆项目材料交给 Agent，它产出一个浏览器直接打开就能讲的演示：自动播放、空格暂停、方向键翻页、F 全屏、手机滑动，从封面到落幕是一条完整的叙事线。四套风格模板任选，同一份内容还能一次出四种讲法；需要交付时再导出 GIF、PNG、PDF 或整页图片型 PPTX。

这是一个 Agent Skill（`SKILL.md` + 模板 + 脚本），Claude Code / Codex / Cursor / Gemini CLI / WorkBuddy 等支持 skills 目录的客户端都能直接用。

<p>
<img alt="license" src="https://img.shields.io/badge/license-MIT-e8b45a">
<img alt="node" src="https://img.shields.io/badge/node-18%2B-3fb98a">
<img alt="styles" src="https://img.shields.io/badge/styles-4-7aa2ff">
<img alt="offline" src="https://img.shields.io/badge/build-offline%20%C2%B7%20no%20npm-9aa3b2">
</p>

## 卡片编排与页内动画

[试看四套风格的 20 页卡片](https://jiangcwit.github.io/html-ppt-generator/demo/cards.html) · [五页输入](references/cards.json) · [配置表](references/content.md#卡片编排与页内动画)

每套模板都支持 5 种布局、5 种卡片进场和 5 组元素动画。三项可分别组合。例如 `"layout":3, "cardMotion":1, "elementMotion":2` 让三张卡排成阶梯，依次上升，图形逐层放大。杂志风用几何套印，科技风用信号高光，Bento 用弹性图形，极简发布会用金色线稿。

```bash
node scripts/build.cjs references/cards.json card-output all
```

## 动效设计

每套有 5 种可单独选择的转场。六页示例按 1、2、3、4、2、5 播放，第二次图文页复用同一种转场，呼应前面的问题。

| 模板 | 1 封面 | 2 图文 | 3 案例 | 4 数据 | 5 收束 |
| --- | --- | --- | --- | --- | --- |
| 极简杂志风 | 斜切揭封 | 折页展开 | 套印归位 | 栏线扩展 | 抽出底稿 |
| 科技发布会风 | 光圈启动 | 扫描成像 | 双向接通 | 频段锁定 | 纵深穿越 |
| Bento Grid 卡片风 | 圆角开箱 | 侧滑回弹 | 卡片翻面 | 底托升起 | 叠卡铺开 |
| 极简发布会风 | 宽银幕开幕 | 柔焦显影 | 暗场曝光 | 镜头拉远 | 地平线升起 |

例如在单页添加 `"transition": 3`，四套模板会各自调用第三种动效。可用 `"tech": {"transition": 2}` 单独调整科技版。默认按页型选择，`"transition": "classic"` 恢复旧版进场。页内标题、图表和场景动画独立保留。`motion` 为 `soft`、`none` 或系统开启减少动态效果时停用这些转场。

## 效果展示

[在线演示](https://jiangcwit.github.io/html-ppt-generator/demo/showreel.html) · [新版分镜](references/showcase.json) · [设计方法](references/design.md) · [扩展模块](references/content.md#添加新模块)

新版每套六页，共 13 张可选主视觉，新增图文场景和数据比较。按空格播放，数字键 1–4 切换风格。下面的 GIF 保留原三页短版。


同一份内容《AI 时代程序员的归宿》，四种讲法。下面四张是技能自带的 `export.cjs` 从 HTML 实录的循环动图，不是设计稿。

想自己翻着看：克隆仓库后直接用浏览器打开 `docs/demo/showreel.html`（四套 24 页连播），或 `docs/demo/magazine.html` / `tech.html` / `bento.html` / `cinema.html`。都是离线单文件，不需要起服务，也不需要联网。

<table>
<tr>
<td width="50%">
<img src="docs/demo/gifs/magazine.gif" alt="极简杂志风">
<b>极简杂志风 <code>magazine</code></b><br>
米白纸面、朱红几何块，标题揭幕与纸张叠印。适合观点表达、编辑叙事。
</td>
<td width="50%">
<img src="docs/demo/gifs/tech.gif" alt="科技发布会风">
<b>科技发布会风 <code>tech</code></b><br>
深蓝近黑、冷光扫过，双路汇流与波形推进。适合技术路径、架构与流程。
</td>
</tr>
<tr>
<td width="50%">
<img src="docs/demo/gifs/bento.gif" alt="Bento Grid 卡片风">
<b>Bento Grid 卡片风 <code>bento</code></b><br>
错峰翻入、指针点击、结果卡落位。适合操作演示、前后对比。
</td>
<td width="50%">
<img src="docs/demo/gifs/cinema.gif" alt="极简发布会风">
<b>极简发布会风 <code>cinema</code></b><br>
光影慢推、双涟漪、远景收束。适合讲故事、开场与落幕。
</td>
</tr>
</table>

## 安装

克隆到你的 Agent 的 skills 目录即可。统一放 `~/.agents/skills/` 可以被多个客户端共享：

```bash
mkdir -p ~/.agents/skills
git clone https://github.com/jiangcwit/html-ppt-generator.git ~/.agents/skills/html-ppt-generator
```

只要某一个客户端用（按需选其一，或做成软链）：

```bash
ln -s ~/.agents/skills/html-ppt-generator ~/.codex/skills/html-ppt-generator
ln -s ~/.agents/skills/html-ppt-generator ~/.claude/skills/html-ppt-generator
```

装好后在对话里直接说「用 html-ppt-generator 把这份材料做成四套演示」，或显式调用 `$html-ppt-generator`。

## 使用示例

准备一份 `deck.json`（字段见 [`references/content.md`](references/content.md)，完整示例见 [`references/example.json`](references/example.json)）：

```json
{
  "brand": "你的品牌",
  "slides": [
    { "type": "cover", "label": "THE FUTURE OF CODE", "title": ["AI 时代", "程序员的归宿"], "subtitle": "从写出代码，到解决问题。", "tags":["领域认知","工程能力","AI 协同"] },
    { "type": "scene", "title": ["接口写好了，", "谁来定规则？"], "message":"同一次报修，为什么提交了两次？" }
  ]
}
```

构建（无需联网、无需 npm 包）：

```bash
S="${SKILL_DIR:-$HOME/.agents/skills/html-ppt-generator}"
node "$S/scripts/build.cjs" deck.json output all
```

单风格把 `all` 换成 `magazine`、`tech`、`bento` 或 `cinema`，多风格用逗号：`tech,bento`。重新生成同名产物加 `--replace`。

复现上面四张动图：

```bash
node "$S/scripts/build.cjs" "$S/references/example.json" output all
```

## 预览与导出

```bash
node "$S/scripts/export.cjs" "output/连播.html" check --png
node "$S/scripts/export.cjs" "output/连播.html" exports --png --pdf --pptx
node "$S/scripts/export.cjs" "output/04 极简发布会风.html" exports --gif
```

- PNG：逐页 1920×1080 定格，用于逐页审稿。
- PDF：走浏览器打印布局，保留文字，省略 Canvas 动态层。
- PPTX：整页图片型（视觉还原优先）；要原生可编辑的文本框和表格，用 Markdown 演示工具另做。
- GIF：默认 720×405 / 10 fps，按时间录制动画后接回封面，原例每套约 16 秒。文件过大可加 `GIF_WIDTH=640`。

导出是可选步骤，需要 Chrome 与若干依赖：

```bash
npm install --prefix "$HOME/.cache/html-ppt-generator" --no-audit --no-fund --ignore-scripts playwright-core pptxgenjs
```

GIF 另需支持 `palettegen` / `paletteuse` 的 FFmpeg（可选 Gifsicle 压缩）。`CHROME_PATH`、`FFMPEG`、`GIFSICLE` 可指定可执行文件。细节与排查见 [`references/export.md`](references/export.md)。

## 目录结构

```
.
├── SKILL.md                  # 技能说明：何时用、怎么选风格、构建与校验流程
├── agents/openai.yaml        # 客户端展示信息
├── references/
│   ├── content.md            # deck.json 字段、版式选择与主视觉规范
│   ├── example.json          # 可复现的四风格示例
│   └── export.md             # 导出参数、依赖与排查
├── templates/                 # 每种风格独立维护
│   ├── magazine/
│   ├── tech/
│   ├── bento/
│   └── cinema/
├── assets/                    # 共享网格、播放器、图文页和比较页
├── scripts/
│   ├── build.cjs             # 按风格把 deck.json 渲染成离线 HTML
│   └── export.cjs            # 截帧校验，导出 PNG / PDF / PPTX / GIF
├── docs/                     # 示例落地页 + 四套演示 HTML + 录屏动图（浏览器直接打开）
└── ci/build.yml.example      # 构建自检，复制到 .github/workflows/build.yml 即启用
```

## 构建自检

`ci/build.yml.example` 是 GitHub Actions 的构建自检：用内置示例跑 `all`，再核对产物数量。启用时复制到 `.github/workflows/build.yml` 再提交。这一步用网页编辑器做最省事——直接 push 该路径需要 token 带 `workflow` 权限，否则 GitHub 会拒绝。

本机也可以直接用一行命令自查，不需要 CI：

```bash
node "$S/scripts/build.cjs" "$S/references/example.json" /tmp/ppt-check all && ls /tmp/ppt-check
```

## 环境要求

- Node.js 18+
- 现代浏览器（播放）；Chrome（导出）
- FFmpeg（仅 GIF 导出）

## 说明

- 生成的 HTML 内嵌图片（base64），**单个文件即可分发**，不依赖构建产物目录。
- 内置主视觉为示范素材，换主题请换成自己的图；不要沿用旧主题的图硬套新内容。
- 模板以「复制并扩展」为原则修改：需要地图、交互图表等模板没有的页，在本项目里加，不要把这个项目的专用改动写回全局技能。

## 项目署名

**小程数字实验室** · Software · AI · Data · Visualization

公众号同名「小程数字实验室」，持续折腾，持续记录。

## License

MIT，见 [LICENSE](LICENSE)。
