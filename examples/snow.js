// Two pinpoints begin on opposite slopes. One brief shared pulse is the reveal.
;(()=>{
  const {min,max,exp,cos,sin,PI}=Math
  const clamp=x=>max(0,min(1,x))
  const ease=x=>{const v=clamp(x);return v*v*(3-2*v)}
  window.starfallArt={
    invitation:'轻触，接住今年的初雪',holds:[2.85,3.15],ink:[1,.77,.39],
    shells:[[.05,.19,.28,.158,0],[.8,.82,.23,.183,2],[1.7,.29,.18,.116,0]],
    draw({ctx:g,w,h,age,open,beats,weights}){
      if(!open||age<0)return
      const size=min(w,h)
      const timing=beats[0],u=(age-timing.enter+.45)/(timing.exit-timing.enter+.08)
      const fade=open*weights[1]*ease(u*5)*(1-ease((u-.99)*5))
      if(fade<=0)return
      g.translate(w/2,h/2);g.scale(size,size);g.globalCompositeOperation='lighter'
      const flash=exp(-(((u-1)*19)**2))
      for(const side of [-1,1]){
        for(let j=0;j<66;j++){
          const p=clamp(u-j*.0027)
          const a=PI*(.5+.5*p)
          const x=.35*side*sin(a)**3
          const y=-.35*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+2.55)/16
          g.globalAlpha=fade*exp(-j*.059)
          g.fillStyle=side>0?'#ffce91':'#fdf4e8'
          if(!j){
            const light=g.createRadialGradient(x,y,0,x,y,.061)
            light.addColorStop(0,'#fffbd2');light.addColorStop(.12,'#ffdb99ae')
            light.addColorStop(1,'#ffb38500')
            g.fillStyle=light;g.fillRect(x-.07,y-.07,.14,.14)
            g.fillStyle='#fffadc'
            const s=.018+.028*flash
            g.beginPath()
            for(let i=0;i<8;i++){
              const b=i*PI/4,r=i%2?.0026:s
              g.lineTo(x+cos(b)*r,y+sin(b)*r)
            }
            g.closePath();g.fill()
          }
          g.beginPath();g.arc(x,y,j?.0019:.005,0,2*PI);g.fill()
        }
      }
    }
  }
})()
