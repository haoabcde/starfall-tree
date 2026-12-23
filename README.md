# 送你一棵圣诞树 🎄

轻触信封，跟着流星飞过冰湖。等音乐变成八音盒，点一下树，灯光会散成一片旋转的星河。

<img src="preview/front.jpg" width="31%" alt="墨绿色信封与驯鹿火漆印"> <img src="preview/tree.jpg" width="31%" alt="湖边点亮的圣诞树"> <img src="preview/galaxy.jpg" width="31%" alt="圣诞树展开成旋转的星河">

**[下载圣诞贺卡](https://github.com/haoabcde/starfall-tree/releases/latest/download/christmas.html)**　·　[下载 Skill](https://github.com/haoabcde/starfall-tree/releases/latest/download/starfall-tree.zip)　·　[查看 SKILL.md](SKILL.md)

根目录的 `index.html` 和上面的成品下载是同一份贺卡。下载后用浏览器打开，音乐和动画都能离线播放。如果聊天软件里点不动，请先保存到设备再用浏览器打开。

- **直接送人**　拆信后会播放约 27 秒的演出。结束后可以点树、拖动旋转、缩放、换灯光颜色或重播。
- **想藏名字**　用下面的指令或脚本生成自己的版本，点树时才会显示名字。
- **想找「一起看雪吧」**　[下载原版贺卡](https://github.com/haoabcde/starfall-tree/releases/download/v1.0.0/christmas.html)。

## 想把一个人的名字藏进去

把下面这段发给能读取 GitHub 项目、运行代码和交付文件的 AI。

> 帮我把 GitHub 上 haoabcde 的 starfall-tree 下载到本地，先读根目录的 SKILL.md，用项目里的拆信示例做一棵互动圣诞树。先问我想藏什么名字。等对方点一下树，星光才拼出我给你的名字，再变回圣诞树，远处放几朵烟花。树下用金色手写体写 Happy Christmas。最后给我一个能在手机上离线打开的 HTML 文件。

可以接着告诉 AI 你想换什么场景、灯光或镜头。比如「把镜头放低，从湖面上的倒影慢慢抬起来，等树顶亮了再拉远」。

如果 AI 读不到 GitHub，可以下载上面的 Skill 压缩包，作为附件发给能解压和执行脚本的工具，请它先读包里的 SKILL.md。

## 在电脑上直接生成

下载整个仓库，进入项目目录。只需 Python 3.8 或更新版本，不用安装第三方包。

```sh
python3 scripts/gift.py "想藏的名字"
```

把引号里的文字换成你们平时用的昵称，建议 2～6 个字。用浏览器打开生成的 `out/christmas.html`，先点一下试试。送人时只需要发这一个文件。

- 再做一份可以加 `-o out/gift.html` 指定新文件名。已有文件不会被覆盖。
- 加 `--wish "明年也一起吧"` 能在树下写一句话。加 `--no-fireworks` 可以关掉烟花。
- 名字会保存在 HTML 源码里。生成的私人贺卡留在本地即可。

## 想自己调动画

[拆信示例](examples/letter.json) 控制粒子、灯光和文字。用 [制作说明](references/delivery.md) 调整配置，或参考 [动画接口](references/art.md) 添加新效果。单独下载的 Skill 包可以用下面这条命令，快捷脚本 `scripts/gift.py` 随完整仓库提供。

```sh
python3 scripts/make.py examples/letter.json gift.html --art examples/letter.js
```

把 `words` 换成要在点击后显示的文字，`auto` 保持为 `false`。想保留惊喜，记得别把名字提前写在信封、祝福或文件名里。

[创作参考与字体说明](references/influences.md) · [Three.js](THREE-LICENSE.txt) · [封面花体 Great Vibes](GREAT-VIBES-OFL.txt)。网页内嵌龙藏手写体及其许可。成品开场配乐含松下優也《Mr. Broken Heart》片段，演出后切换为本地合成的八音盒。Skill 的拆信示例使用合成八音盒。
