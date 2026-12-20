(() => {
const ids=['h0','v0','k','tOpen','vg'], el=Object.fromEntries(ids.map(id=>[id,document.getElementById(id)])), c=document.getElementById('plot'),ctx=c.getContext('2d'),T=120;
const val=()=>Object.fromEntries(ids.map(id=>[id,+el[id].value]));
const free=(t,p)=>p.h0-p.v0*t-p.k*t*t, atOpen=p=>free(p.tOpen,p), glide=(t,p)=>atOpen(p)-p.vg*(t-p.tOpen);
const f=(n,d=1)=>n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
function draw(){
 const p=val(),ho=atOpen(p),intercept=ho+p.vg*p.tOpen;
 const units={h0:' m',v0:' m/s',k:'',tOpen:' s',vg:' m/s'};
 ids.forEach(id=>document.getElementById('o-'+id).textContent=(id==='h0'||id==='tOpen'?p[id]:f(p[id],id==='k'?2:1))+units[id]);
 document.getElementById('openH').textContent=f(ho,0)+' m';
 document.getElementById('endH').textContent=f(glide(T,p),0)+' m';
 document.getElementById('eq1').textContent=`h(t) = ${f(p.h0,0)} − ${f(p.v0)}t − ${f(p.k,2)}t²`;
 document.getElementById('eq2').textContent=`h(t) = ${f(intercept)} − ${f(p.vg)}t`;
 const r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;c.width=Math.max(1,r.width*d);c.height=Math.max(1,r.height*d);ctx.setTransform(d,0,0,d,0,0);
 const W=r.width,H=r.height,L=60,R=17,U=17,B=42,pw=W-L-R,ph=H-U-B;
 const ymin=Math.floor(Math.min(0,glide(T,p),ho)/500)*500,ymax=Math.ceil((p.h0+300)/500)*500;
 const X=t=>L+t/T*pw,Y=h=>U+(ymax-h)/(ymax-ymin)*ph;
 ctx.clearRect(0,0,W,H);ctx.fillStyle='#fbfcfe';ctx.fillRect(L,U,pw,ph);ctx.strokeStyle='#e8edf4';ctx.lineWidth=1;ctx.fillStyle='#8390a3';ctx.font='10px sans-serif';
 for(let t=0;t<=T;t+=10){let x=X(t);ctx.beginPath();ctx.moveTo(x,U);ctx.lineTo(x,U+ph);ctx.stroke();ctx.textAlign='center';ctx.fillText(t,x,H-18)}
 for(let h=Math.ceil(ymin/500)*500;h<=ymax;h+=500){let y=Y(h);ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(L+pw,y);ctx.stroke();ctx.textAlign='right';ctx.fillText(h,L-9,y+3)}
 ctx.strokeStyle='#aab5c5';ctx.beginPath();ctx.moveTo(L,U);ctx.lineTo(L,U+ph);ctx.lineTo(L+pw,U+ph);ctx.stroke();ctx.fillStyle='#59677c';ctx.textAlign='center';ctx.fillText('Zeit t (s)',L+pw/2,H-2);
 ctx.save();ctx.translate(13,U+ph/2);ctx.rotate(-Math.PI/2);ctx.fillText('Höhe h (m)',0,0);ctx.restore();
 ctx.strokeStyle='#4668e8';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=240;i++){let t=p.tOpen*i/240,x=X(t),y=Y(free(t,p));i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
 ctx.strokeStyle='#079b91';ctx.beginPath();ctx.moveTo(X(p.tOpen),Y(ho));ctx.lineTo(X(T),Y(glide(T,p)));ctx.stroke();
 ctx.save();ctx.setLineDash([5,5]);ctx.strokeStyle='#e69a35';ctx.beginPath();ctx.moveTo(X(p.tOpen),U);ctx.lineTo(X(p.tOpen),U+ph);ctx.stroke();ctx.restore();
 ctx.fillStyle='#e69a35';ctx.beginPath();ctx.arc(X(p.tOpen),Y(ho),5,0,Math.PI*2);ctx.fill();ctx.fillStyle='#a86a12';ctx.font='600 10px sans-serif';ctx.textAlign=X(p.tOpen)>W-135?'right':'left';ctx.fillText('Fallschirmöffnung',X(p.tOpen)+(X(p.tOpen)>W-135?-8:8),Math.max(U+12,Y(ho)-12));
 if(ho<=0)document.getElementById('openH').textContent='unter 0 m – Parameter anpassen';
}
ids.forEach(id=>el[id].addEventListener('input',draw));
document.getElementById('reset').addEventListener('click',()=>{Object.entries({h0:4000,v0:5,k:.45,tOpen:35,vg:3}).forEach(([id,v])=>el[id].value=v);draw()});
if('ResizeObserver'in window)new ResizeObserver(draw).observe(c.parentElement);else window.addEventListener('resize',draw);draw();
})();