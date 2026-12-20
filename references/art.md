# 给原来的树加一种从未出现过的效果

当想保留松树、雪景和原来的镜头时，只写一个本地 art.js，配合 scripts/make.py 的 --art 参数。它是插入页面的普通浏览器脚本，在页面元素创建之后、主程序启动之前执行。扩展全放在 window.starfallArt 里。没有必填的钩子，按需挑选。不要另开动画循环。若需要完全不同的场景，请参考 craft.md 独立写。

## 先做形状

将 effects 设成 ["custom"]，定义 point(i,r,card) 返回 [x,y,z]。约二十万颗粒子会各调用一次，i 是序号，r() 是有种子的 0～1 随机数。中心是 0,0，向右向上为正，1 个单位约等于短边的一半。z 是深度，正值远离镜头。用 ±0.85 以内留出边界。先在函数外生成曲线、文字蒙版或几何表。避免每粒子创建画布或访问 DOM。示例为有前后起伏的五瓣花，改 5 可以改花瓣数。

```js
window.starfallArt = {
  label: '花开',
  point(i,r) {
    const a=r()*2*Math.PI
    const edge=.55+.27*Math.cos(5*a)
    const radius=edge*(i%5===0?.99:Math.sqrt(r()))
    return [radius*Math.cos(a),radius*Math.sin(a),.2*Math.sin(5*a)*radius]
  }
}
```

只要写目标形状。模板会保存每粒子的树上坐标，负责解散、旋转、插值、回程和 WebGL 不可用时的 Canvas 投影。要显示名字再变花，设 effects 为 ["text","custom"]。需要多个原创目标、任意图片纹理或不同运动模型时，直接改场景源码或独立创作。

## 再做动作

- draw({ctx,w,h,t,age,weights,open,pointer,card}) 每帧绘制透明前景。宽高是实际画布像素，原点在左上。每帧自动清空，默认与场景滤色混合。t 是场景秒数，age 是本次变形内的秒数，未触发时 -1。open 从树的 0 到完全展开的 1 再回 0。weights 依次对应星河、爱心、文字、原创形状。让附属物的不透明度乘以 open * weights[3]，避免树还没变就露出图案。pointer 为归一化指针偏移。
- tap({x,y,t,age,card,burst}) 处理轻点，中心为 0，右上角为 1,1。返回 true 表示消费本次点击；也可以调用 burst() 开始演出。用闭包记住点击位置和时间，在 draw 中画出余晖。enter(card) 在点亮后执行一次。
- frame(state,card) 返回改过的状态副本，可改变 zoom、yaw、tilt、palette 等。zoom 小于 1 是推近。palette 是松绿、冰蓝、玫瑰的混合权重，建议非负且总和为 1。只操作传入的副本，避免每帧累积。需要完全换色可在此脚本添加 CSS 滤镜或单独画图。
- start 最早 12.95 秒。holds 是每个造型站稳后停留的秒数数组，例如 [4.35,3] 让鲸有足够时间入水，再读三秒祝福。默认按造型和字数分配。两个稳定区间之间预留 1.94 秒过渡。pace 只改变自动演出的时间倍率，越大越慢。invitation 可改点亮前显示的邀请语。
- pose({age,t,aspect,card,beats,weights,part,local}) 返回 {x,y,scale,angle,bend}，平移用造型坐标，角度用弧度，逆时针为正。以 age 为准写绝对位置，避免靠累加速度导致重播漂移。draw 同样可以读取 beats、part、local。beats[i] 的 enter 和 exit 是造型完全成形和开始解体的时刻。变形过渡时 part 仍指向前一个造型，local 是距其 enter 的秒数。
- point 可多给三个值，写成 [x,y,z,flex,tint,energy]。flex 乘 bend 后叠加到局部 y，再旋转缩放。尾巴用较大的 flex，躯干取 0，鳍用负值。tint 是 shadow 到 light 的混合量，取 0～1，负值表示沿用主题。energy 调整亮度。shadow、light、ink 分别给暗面、亮面和粒子字指定三个 0～1 的线性 RGB 值。Canvas 轻量模式保留运动，用主题色近似。纯三坐标写法仍然兼容。
- shells 是烟花数组。每项 [起飞延时秒,水平比例,高度位置比例,半径占短边比例,颜色序号]，例如 [[0,.22,.32,.18,0],[1.3,.75,.24,.19,1]]。爆炸比起飞晚 .72 秒，烟花段约 4.3 秒，起飞放在前 2 秒。tones 可传三个主题分别对应的三种 RGB 字符串，顺序对应 0、1、2，如 "255,168,99"。
- 新文字、图案、配色参数可放在 card.json 的额外字段，再由自编代码读取。只把名字和祝福交给 textContent 或 fillText。不要向浏览器注入用户给出的任意脚本。

完整例子见 examples/saturn.js。它先将球面和环带上采样的三维点倾斜，再按深度隐藏远侧星环，用 draw 让一颗卫星沿轨道绕行。原理可迁移到蝴蝶双翼、雪花分叉、城市剪影。别强行复刻例子的构图。

## 看画面再交付

打开成品文件时加 ?at=18&age=3.6 查看第一种形状，其他造型用 window.starfallBeats 对应段落的中间值。&lite 走轻量渲染。去掉查询参数才能正常播放。调试时若退回轻量模式，先看首条着色器错误。默认渲染帧只验证构图，还要点一次正常开场。带脚本的扩展必须另查异常、重播和触摸。
