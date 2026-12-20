# 粒子礼物的制作笔记

这些做法可以独立借用。真正决定观感的是形状、运动和停顿。选一两个适合用户故事的细节就够了。

## 树为什么像个圆锥

只按高度线性递减半径会沿外壳排出一个锥体。试着生成一圈圈不对齐的枝条，再把小枝和松针撒在枝条两侧。保留一些空隙，亮起来的灯串才有前后遮挡。示意中 h 是 0 到 1 的层高，u 是从枝根到尖端的进度，j 是本层的分支编号。

```js
const theta = layer*2.39996 + 2*Math.PI*j/count
const length = 3.6*(1-h)**.86*(.87+.22*r())
const d = length*u
const y = 8*h + .38*(1-u)**2 + .09*u*u
const tip = [d*Math.cos(theta), y, d*Math.sin(theta)]
```

先画不发光的剪影。检查底层有重量、中间透气、顶部收尖，然后让枝尖带薄霜。大部分光点要小而暗，只有灯泡和几个高光叠加柔光。把最亮的瞬间留给点亮或揭晓。粒子同时闪烁时，用每颗稳定的 seed 偏移相位。

## 粒子怎么写字、变形、回家

把每个点的家和目的地只算一次。中文排进离屏画布，等字体就绪后再取透明度。沿笔画分布未必需要字体文件。下面的 c 是已画好白字的画布，g 是上下文。

```js
const data=g.getImageData(0,0,c.width,c.height).data, points=[]
for(let y=0;y<c.height;y+=2) for(let x=0;x<c.width;x+=2)
  if(data[(y*c.width+x)*4+3]>100) points.push([x,y])
```

用实际笔画包围盒居中，屏幕 y 轴向下，三维目标 y 轴向上。空白蒙版先换默认字或退回普通文字。长句可拆成两次揭晓。大量重叠会让字变成白块，先减亮度再调点数。让每粒子的位移沿弧线展开，回程反向改变 u 即可。

```js
const u=Math.max(0,Math.min(1,progress))
const p=u*u*(3-2*u)
const bend=Math.sin(Math.PI*p)*radius
const x=home.x+(goal.x-home.x)*p+bend*Math.cos(seed)
const y=home.y+(goal.y-home.y)*p+bend*Math.sin(seed)
```

想做心跳时先生成轮廓，再给不同光点不同填充半径。一个常用轮廓是 x=sin³(a)，y=(13cos(a)−5cos(2a)−2cos(3a)−cos(4a))/16。缩放时叠两次短脉冲，第二次更轻，中间留出静止。不要让文字跟着心脏一起缩放。

## 烟花有重量，镜头有落点

火箭先快后慢地升空，炸开后把发光粒子投到球面方向上。半径采用阻力衰减，重力沿屏幕 y 轴向下累积。t 是爆炸后的秒数。

```js
const travel=v*(1-Math.exp(-drag*t))/drag
const x=cx+dirX*travel
const y=cy+dirY*travel+.5*gravity*t*t
```

用 t 和稍早一刻的坐标连成尾迹，寿命错开。先检查明暗背景上都能看清烟花，再加水面碎光。不要在读字时把最亮的烟花盖在笔画上。

镜头只需跟一次明确的动作。升树时跟一颗光点，揭晓时拉开并停住。仅星河需要俯拍，名字和心形应朝向观看者。不同宽高按短边缩放，转屏别重置故事。点击与拖动按实际位移分离。音乐依赖用户手势，动画时钟独立于音频。聊天附件禁脚本时应提示下载后从浏览器打开。
