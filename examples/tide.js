// A moonlit breach. The silhouette, motion and sea all share the same clock.
;(()=>{
 const {sin,cos,PI,sqrt,exp,min,max,pow}=Math
 const smooth=(a,b,t)=>{const q=min(1,max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
 const bez=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*(1-t)*t*t+d*t**3
 const seed=n=>{const f=sin(12.531*n+44.2)*19047.77;return f-Math.floor(f)}
 // Sample bands between paired Bézier contours. A narrow lit lip runs down each edge.
 function fin(a,b,u,r,z,bend){
   const at=(curve,j)=>bez(curve[0][j],curve[1][j],curve[2][j],curve[3][j],u)
   const p=r(),v=p<.09?.01:p>.91?.99:p
   const x=at(a,0)*(1-v)+at(b,0)*v, y=at(a,1)*(1-v)+at(b,1)*v
   return [x,y,z+.023*sin(v*PI)*sin(u*PI),bend*(.53+.47*u),v>.95?.82:.31,v<.06||v>.95?.99:.56]
 }
 const fluke=[[-.58,-.048],[-.75,-.104],[-.88,.096],[-.89,.252]]
 const flukeCut=[[-.58,-.12],[-.75,-.052],[-.71,.098],[-.89,.252]]
 const far=[[-.58,-.09],[-.74,-.2],[-.9,-.18],[-.98,-.085]]
 const farCut=[[-.58,-.04],[-.74,-.08],[-.89,-.035],[-.98,-.085]]
 const wing=[[.29,.038],[.11,-.07],[-.055,-.39],[-.32,-.504]]
 const wingCut=[[.232,-.098],[.032,-.345],[-.08,-.52],[-.32,-.504]]
 const dorsal=[[-.41,.033],[-.34,.04],[-.35,.135],[-.29,.18]]
 const dorsalCut=[[-.15,.11],[-.26,.15],[-.24,.17],[-.29,.18]]
 const profile=[[-.67,-.08,.004],[-.58,-.083,.037],[-.4,-.02,.07],[-.2,.036,.109],[.025,.059,.173],[.255,.057,.213],[.49,.053,.192],[.7,.058,.125],[.81,.103,.061],[.849,.125,0]]
 function body(x,j){
   let n=1
   while(n<profile.length-1&&x>profile[n][0])n++
   const a=profile[n-1],b=profile[n],s=(x-a[0])/(b[0]-a[0])
   const before=profile[max(0,n-2)],after=profile[min(profile.length-1,n+1)]
   const f=(b[0]-a[0])/3
   return bez(a[j],a[j]+(b[j]-before[j])/(b[0]-before[0])*f,b[j]-(after[j]-a[j])/(after[0]-a[0])*f,b[j],s)
 }
 const waves=Array.from({length:1300},(_,i)=>[seed(i),seed(i+1823),seed(i+3329)])
 window.starfallArt={
   invitation:'轻触，等一头鲸浮出星海',label:'鲸跃', holds:[4.35,3.0],shadow:[.012,.22,.51],light:[.99,.84,.55],ink:[.62,.89,1],
   point(i,r){
     const p=r(),u=r()
     if(p<.049)return fin(fluke,flukeCut,u,r,.045,.95)
     if(p<.084)return fin(far,farCut,u,r,-.04,1)
     if(p<.18)return fin(wing,wingCut,u,r,-.126,-.21)
     if(p<.19)return fin(dorsal,dorsalCut,u,r,0,.25)
     const x=-.642+u*1.484,h=body(x,2),mid=body(x,1)
     const theta=PI*2*r(),d=sin(theta), top=cos(theta)
     let y=mid+h*d
     const edge=Math.abs(d)>.982
     const throat=x>.38&&d<-.19
     const lines=throat?pow(max(0,cos(74*d-12*x)),7):0
     const lip=x>.42&&Math.abs(d-(x-.47)*.68+.08)<.018
     let tone=lip?1:edge?.56:throat?.22+lines*.52:.064+.12*r()
     let light=lip?2.7:edge?.72:throat?.14+lines*.62:.32+.3*r()
     if(x<-.44)light*=.55
     if(Math.hypot(x-.428,y-.056)<.036)light*=.015
     if(p>.99945){
       const a=r()*PI*2
       return [.428+.01*sin(a),.056+.007*cos(a),-.17,0,.98,1.35]
     }
     return [x,y,.63*top*h,smooth(.2,-.655,x)*.52,tone,light]
   },
   pose({age}){
     const f=smooth(1.7,7.7,age)
     return {scale:.91,angle:.48-1.07*f,x:-.12+.26*f,y:-.26+.56*sin(f*PI),bend:.11*sin(2.38*age-.47)}
   },
   draw({ctx:g,w,h,age,weights,open}){
     if(age<0||open<.005)return
     const size=min(w,h),o=open*(.46+.54*weights[3])
     g.translate(w/2,h/2);g.scale(size,size);g.globalCompositeOperation='lighter'
     const moonX=.27,moonY=-min(.35,.30*h/size)
     const c=g.createRadialGradient(moonX,moonY,0,moonX,moonY,.194)
     c.addColorStop(0,'#ffe2a6b5');c.addColorStop(.34,'#ffdfa434');c.addColorStop(1,'#cab47700')
     g.globalAlpha=o;g.fillStyle=c;g.fillRect(moonX-.21,moonY-.21,.42,.42)
     const moon=g.createRadialGradient(moonX-.015,moonY-.018,.002,moonX,moonY,.044)
     moon.addColorStop(0,'#fff3cd');moon.addColorStop(1,'#b47843')
     g.globalAlpha=o*.86;g.beginPath();g.arc(moonX,moonY,.041,0,2*PI);g.fillStyle=moon;g.fill()
     for(const [a,b,c] of waves){
       const y=b*b*.167
       const x=(a-.5)*w/size
       const lunar=exp(-((x-moonX)**2)/(.001+.067*y))
       const l=.001+.019*y+.008*c*c
       g.fillStyle=lunar>.29?'#ffdba5':'#77cdfa'
       g.globalAlpha=o*min(1,.08+.18*c+lunar*.69)
       g.fillRect(x,.295+y+.005*sin(33*x+94*y-age*1.7),l,.0006+.0009*c)
     }
     const splash=age-6.86
     if(splash>0)for(let k=0;k<3;k++){
       const q=splash-.19*k
       if(q<=0)continue
       g.globalAlpha=o*.7*(1-smooth(.12,1.62,q))
       g.strokeStyle=k===0?'#ffd692':'#80cdef'
       g.lineWidth=.0014
       g.beginPath();g.ellipse(.324,.301,.28*Math.sqrt(q),.036*Math.sqrt(q),0,0,2*PI);g.stroke()
     }
     if(splash>0)for(const [a,b,c] of waves){
       const t=splash-.48*c
       if(t<0)continue
       const x=.324+(a-.54)*(.053+.74*t),y=.296-(.12+.56*b)*t+.76*t*t
       if(y>.298)continue
       g.globalAlpha=o*(1-smooth(.28,.88,t))*(.2+.8*c)
       g.fillStyle=c>.8?'#ffdfa1':'#a2ebff'
       g.fillRect(x,y,.0011+.0015*c,.0027)
     }
   }
 }
})()
