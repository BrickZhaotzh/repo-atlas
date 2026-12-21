# AI 教育开源项目部署总结

> 来源：洛克船长 @slashui 推文《10 个 AI 教育开源项目》（2026-10-31）
> https://x.com/slashui/status/2116383058735554610
> 部署日期：2026-12-15
> 本地代码目录：`~/Documents/ai-edu-projects/`

## 一、已部署成功（6 个）

### 02｜铜匠实验室 Tongjiang Lab · 高中 3D 理化生地实验
- **仓库**：https://github.com/sdvch/tongjiang-lab
  （推文中的 `smithjohn78390/tongjiang-lab` 已失效，按项目名找到这个仓库，README 指向同一在线站，应为迁移后的地址）
- **在线版**：https://lab.tongjiang.app
- **介绍**：54 门高中科学 3D 互动课件（化学 25、地理 14、物理 10、生物 5），对齐人教版 2019 教材。每门课是一个约 1MB 的独立 HTML，可离线、投影、电子白板使用；左讲义、中 3D 场景、右中控台、顶部步骤条，老师按「下一步」讲完整节课。
- **本地**：`tongjiang-lab/`，http://127.0.0.1:8601 （首页 `index.html` 是我按 `catalog.json` 生成的目录页，不在原仓库里）
- **启动**：`python3 -m http.server 8601 --bind 127.0.0.1 --directory ~/Documents/ai-edu-projects/tongjiang-lab`
- **协议**：见仓库 LICENSE

### 03｜错题本 Wrong Notebook · AI 智能错题本
- **仓库**：https://github.com/margrop/wrong-notebook
- **介绍**：AI 拍照识题、自动解答、知识点分类、举一反三、组卷打印、掌握度跟踪。支持 GLM、DeepSeek、Kimi、通义千问、豆包、MiniMax、Ollama 等多家模型（拍照识题需选支持图片的模型）。Next.js + SQLite。
- **本地**：Docker 容器 `wrong-notebook`，http://localhost:3000 ；数据在 `wrong-notebook-run/data`、`wrong-notebook-run/config`
- **账号**：无默认账号，首次通过一次性初始化链接创建管理员（已完成）；AI 渠道在网页安装向导/设置里配置
- **启动/停止**：需先打开 Docker Desktop；`docker start wrong-notebook` / `docker stop wrong-notebook`
- **协议**：MIT

### 04｜中小学知识图谱 cn-math-taxonomy · 13 学科知识点 + 先修关系 + 诊断
- **仓库**：https://github.com/xiaoyang111222/cn-math-taxonomy
- **在线版**：https://math.pansgo.com
- **介绍**：13 学科知识图谱数据集，4,422 个知识点、7,077 条先修关系、17,856 道题，对齐国家课标与人教/统编版教材。答错可沿先修边回溯到具体薄弱的基础知识点，规划补习路径。
- **注意**：网站源码已迁至私有仓，主分支只有数据。本地部署的是拆分前的 tag `pre-split-2026-11-25`（网站 + 当时的数据）。知识图谱、诊断可用；登录、孩子档案、云同步依赖 Cloudflare 后端，本地不可用。
- **本地**：
  - 网站：`cn-math-taxonomy-site/`，http://127.0.0.1:8602 （图谱 `/explore/`，诊断 `/diagnose/`）
  - 最新数据：`cn-math-taxonomy/data/`
- **启动**：`python3 -m http.server 8602 --bind 127.0.0.1 --directory ~/Documents/ai-edu-projects/cn-math-taxonomy-site`
- **协议**：CC BY-NC 4.0（非商业；商用需联系作者授权）

### 07｜Every Joule · GCSE 3D 能量物理（第 1 课）
- **仓库**：https://github.com/iamtechartist/every-joule-lesson1
- **在线版（全部课时）**：https://iamtechartist.com/every-joule/
- **介绍**：英国 GCSE 能量主题的交互式 3D 物理教材，第 1 课「能量储存」。仓库只公开了第 1 课的构建产物。
- **本地**：`every-joule-lesson1/`，http://127.0.0.1:8603
- **启动**：`python3 -m http.server 8603 --bind 127.0.0.1 --directory ~/Documents/ai-edu-projects/every-joule-lesson1`
- **协议**：仓库未声明开源协议，仅限自己学习研究，不可再发布或商用

### 08｜Teachable Figures · AI 生成 2D/3D 交互课件（Agent Skill）
- **仓库**：https://github.com/ywEdAi/teachable-figures
- **在线示例**：https://ywedai.github.io/teachable-figures
- **介绍**：一个 AI Agent Skill，按「预测 → 动手 → 解释」生成交互教学图。附 15 个中英双语示例（齿轮传动比、圆锥截面、四冲程发动机、月相、四季、自然选择、人体胸腔、火箭、Transformer 等）。
- **本地**：
  - 示例站：`teachable-figures/examples/`，http://127.0.0.1:8604
  - Claude Code Skill：已软链接到 `~/.claude/skills/teachable-figures`，输入 `/teachable-figures` 使用；更新在项目目录执行 `git pull`
- **启动**：`python3 -m http.server 8604 --bind 127.0.0.1 --directory ~/Documents/ai-edu-projects/teachable-figures/examples`
- **协议**：代码 MIT，内容 CC BY 4.0

### 10｜词光 Word Atlas · 可视化雅思词汇
- **仓库**：https://github.com/designfuchen/word-atlas
- **在线版**：https://0xlei.tech/words/
- **介绍**：7,298 个雅思词条，每词配插画、原创例句、英美发音，FSRS 间隔复习，19 个话题组成 3D 词汇星图。无需注册，进度存在本机浏览器（换设备前需导出）。React + Vite。仓库约 1.4GB（含全部图片与音频）。
- **本地**：`word-atlas/`，http://127.0.0.1:5188
- **启动**：`cd ~/Documents/ai-edu-projects/word-atlas && npm run dev`
- **协议**：代码 MIT，词库/插画/录音 CC BY 4.0

## 二、未能部署（4 个）

| # | 项目 | 原因 | 在线地址 |
|---|---|---|---|
| 01 | WeduLab 六大学科交互实验室 | 未公开源码 | https://wedulab.com/?lang=en |
| 05 | Dinosaurs to Birds 从恐龙到鸟类 | 作者未公开源码 | https://iamtechartist.com/dinosaurs-to-birds/ |
| 06 | Breathing and Respiration 人体呼吸系统 | 作者未公开源码 | https://iamtechartist.com/breathing-and-respiration/ |
| 09 | Sael AI 工作原理可视化 | 推文写「待补充」，GitHub 和网络均未找到 | — |

## 三、端口速查

| 端口 | 项目 |
|---|---|
| 8601 | 铜匠实验室 |
| 3000 | 错题本（Docker） |
| 8602 | 知识图谱 |
| 8603 | Every Joule |
| 8604 | Teachable Figures 示例 |
| 5188 | 词光 |

> 除错题本的 Docker 容器外，其余服务关闭终端或重启电脑后会停止，需用上面的启动命令重新运行。

## 四、相关产出

- `ai-edu-projects/rnn-step-final.html`：仿铜匠实验室布局的 RNN 循环神经网络课件（草稿，Three.js 从 CDN 加载，需联网）
