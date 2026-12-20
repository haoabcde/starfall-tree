// A new silhouette made entirely from the original tree's particles.
// The axis is tilted in the picture plane. Fade the far side of the ring at the globe.
window.starfallArt = {
  label:'星球',
  point(i,random){
    const a=random()*2*Math.PI
    let x,y,z
    if(i%5<3){
      const v=2*random()-1
      const r=.396*(.96+.04*random())*(1+.018*Math.sin(41*v))
      const belt=r*Math.sqrt(1-v*v)
      x=belt*Math.cos(a);y=r*v;z=belt*Math.sin(a)
    }else{
      const r=[.51,.57,.62,.72,.78,.84][Math.floor(random()*6)]+.04*random()
      x=r*Math.cos(a);y=r*Math.sin(a)*.26+.016*(random()-.5);z=.42*Math.sin(a)
      if(z>0 && x*x+y*y<.15){x=-x;y=-y;z=-z}
    }
    const k=.39
    return [x*Math.cos(k)-y*Math.sin(k),x*Math.sin(k)+y*Math.cos(k),z*.42]
  },
  draw({ctx,w,h,t,age,weights,open}){
    if(age<0||weights[3]<=0)return
    const s=Math.min(w,h),angle=t*1.36
    ctx.translate(.5*w,.5*h);ctx.rotate(-.39)
    ctx.globalCompositeOperation='lighter'
    for(let i=0;i<54;i++){
      const a=angle-i*.013,front=Math.sin(a)
      const x=.425*s*Math.cos(a),y=.117*s*front
      if(front<0&&Math.hypot(x,y)<.207*s)continue
      ctx.globalAlpha=weights[3]*open*Math.exp(-i*.093)
      ctx.fillStyle='#ffebbb'
      ctx.beginPath();ctx.arc(x,y,s*(i===0?.009:.004),0,Math.PI*2);ctx.fill()
    }
  }
}
