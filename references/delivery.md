# 交付一张贺卡

在任务的可写目录创建 UTF-8 的 card.json。姓名和落款没给就留空。按原意填写，超出模板容量时可改版式或将完整祝福放在独立卡片上，勿静默截掉用户原话。

```json
{"to":"小雨","from":"小林","wish":"下次落雪，我来接你。","theme":"pink","music":true,"auto":false,"effects":["heart","text"],"words":"一起看雪","fireworks":true}
```

- to、from 各最多 12 字，wish 最多 36 字，显示在最后的湖面上。words 是粒子拼出的短句，最好 2～6 个字，至多 12 字，可用换行确定断句，默认单行至多 6 字，最多 3 行。文字图案留空时使用收礼人名字或“平安夜”。常用中英文优先，表情符号能否显示取决于字体。
- theme 可取 green、blue、pink。music 开关《平安夜》八音盒的初始状态，播放后仍可切换。auto 为 true 则点亮后自动演出，false 则先停在树前，轻触树身触发。均可重复点树。
- effects 按顺序写粒子形状，galaxy 银河、heart 跳动爱心、text 粒子字、custom 自编形状。没写时只有星河。选一个就能完成作品，多个会连续变形。fireworks 表示收束时的烟花。只放烟花用空数组和 fireworks 为 true。
- 快速示例见 examples/snow.json 和 examples/sky.json。额外数据由 --art 的自编代码读取，不会凭空改变画面。

## 有脚本能力

找到 SKILL.md 同级的 scripts 和 assets。脚本只依赖 Python 3 标准库，不用 npm、密钥或网络。将下面路径换为实际位置，输出另存到可下载目录。

```sh
python3 "<技能目录>/scripts/make.py" "<任务目录>/card.json" "<任务目录>/送你一棵圣诞树.html"
```

增强版鲸跃、初雪、星环示例需同时传入同名 .js 文件。需要原创绘制时末尾增加 `--art "<任务目录>/art.js"`。示例用 examples/saturn.json 配 examples/saturn.js。脚本会拒绝覆盖已有文件。先检查脚本返回，再确认文件存在，读取 card-data 核对文字。回传 HTML 文件，必要时补一句下载后请从浏览器打开。跳过泛泛的代码讲解。

## 只有文件编辑能力

复制 assets/tree.html。按 id="card-data" 定位 application/json 标签，只替换里面的 JSON。用 JSON 序列化，并把文字中的小于号转义为 \u003c。原有默认字段要补齐。自编 JS 可以写入 id="custom-art" 的脚本块代替 /* starfall-art */。不要将不可信输入直接拼进脚本。文件很长，按标记局部修改比重新输出整份压缩代码稳妥。

## 只有聊天能力

如果用户有 v2 定制页而且需求是内置效果，给一段纯 JSON，提醒用“导入配置”。内置定制页接受上述字段，但不会运行自编脚本。如果用户要原创效果，给用户能直接另存的独立 HTML 源码，或他们指定的项目补丁。不要将配置文本说成做好的作品。

## 题字和留白

title 是进入时的中文题字，最多 8 字，建议 2～5 字。lettering 控制落笔，默认 english 为细金线 Happy Christmas，chinese 在树下写 title，none 只留祝福。中文精绘示例用 "title":"初雪有约","lettering":"chinese"。其他中文使用内嵌手写体。避免重复用相同的一句填满 title、words、wish。words 仅用于变形阶段，wish 在最后才出现，短句更容易和倒影共存。
