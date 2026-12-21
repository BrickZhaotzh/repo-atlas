# AI 教育部署专题

[原始部署总结](AI教育开源项目部署总结.md) · [来源帖子](https://x.com/slashui/status/2116383058735554610) · 2026-12-16 收藏

原总结记录 2026-12-15 部署过六项。当前未找到文档所写的部署目录，端口仅供历史查询。本次在收藏目录单独保存快照，未启动服务。

| 编号 | 项目 | 在线入口 | 本地资料 | 原端口 | 核查说明 |
|---|---|---|---|---|---|
| 01 | WeduLab | [访问](https://wedulab.com/?lang=en) | — | — | 浏览器交互实验，含电路搭建和读数观察。 |
| 02 | 铜匠实验室 | [访问](https://lab.tongjiang.app) | [记录](仓库/sdvch--tongjiang-lab/记录.md) · [文件](仓库/sdvch--tongjiang-lab/源码/catalog.json) | 8601 | 按 catalog.json 的 slug 核对，54 条均有对应 HTML 课件。原部署自制首页未收录。 |
| 03 | 错题本 | — | [记录](仓库/margrop--wrong-notebook/记录.md) · [文件](仓库/margrop--wrong-notebook/源码/docker-compose.yml) | 3000 | Docker 入口脚本涉及数据库初始化与迁移，未启动容器或保存账号数据。 |
| 04 | 中小学知识图谱 | [访问](https://math.pansgo.com) | [记录](仓库/xiaoyang111222--cn-math-taxonomy/记录.md) · [文件](仓库/xiaoyang111222--cn-math-taxonomy/拆分前网站/explore/index.html) · [诊断](仓库/xiaoyang111222--cn-math-taxonomy/拆分前网站/diagnose/index.html) · [数据](仓库/xiaoyang111222--cn-math-taxonomy/源码/data/) | 8602 | 保留已核验的数据版本，另存拆分前的网站。图谱和诊断入口均存在，未测试云功能。 |
| 05 | 从恐龙到鸟类 | [访问](https://iamtechartist.com/dinosaurs-to-birds/) | — | — | 通过化石证据讲解演化。 |
| 06 | 人体呼吸系统 | [访问](https://iamtechartist.com/breathing-and-respiration/) | — | — | 跟踪氧气从空气进入人体的过程。 |
| 07 | Every Joule | [访问](https://iamtechartist.com/every-joule/) | [记录](仓库/iamtechartist--every-joule-lesson1/记录.md) · [文件](仓库/iamtechartist--every-joule-lesson1/源码/index.html) | 8603 | 本地仅有第一课的构建文件，完整课程见在线版。 |
| 08 | Teachable Figures | [访问](https://ywedai.github.io/teachable-figures/) | [记录](仓库/ywedai--teachable-figures/记录.md) · [文件](仓库/ywedai--teachable-figures/源码/examples/index.html) | 8604 | 可从月相、齿轮等示例观察如何引导预测和操作，未安装技能。 |
| 09 | Sael | — | — | — | 原帖未给演示链接。按 AI 消息处理、分词与推理可视化主题留档，未确认对应站点。 |
| 10 | 词光 Word Atlas | [访问](https://0xlei.tech/words/) | [记录](仓库/designfuchen--word-atlas/记录.md) · [文件](仓库/designfuchen--word-atlas/源码/data/word-atlas.json) | 5188 | 解析词库 JSON 得到 7,298 条记录。稀疏检出源码与词库，未下载 atlas 下的插图、缩略图及音频。 |

知识图谱网站取自 pre-split-2026-11-25。原总结列出的数据量与收藏库已核验版本不同，具体数字按各自版本查看。原总结末尾的 RNN 草稿仅有路径，未随文提供。
