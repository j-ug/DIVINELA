const flight=document.querySelector('.flight');
if(flight && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const stage=flight.querySelector('.flight-stage'), canvas=stage.querySelector('canvas'), ctx=canvas.getContext('2d'), meter=flight.querySelector('.flight-meter-fill'), counter=flight.querySelector('.flight-counter');
 const frames=Array.from({length:72},()=>null); let current=0,target=0,raf=0,drawn=-1;
 function load(i){if(i<0||i>=72||frames[i])return;const img=new Image();frames[i]=img;img.src='/assets/flight/'+String(i).padStart(3,'0')+'.webp';img.onload=()=>{if(i===Math.round(current))draw(i)}}
 function draw(i){const img=frames[i];if(!img?.complete||!img.naturalWidth)return;const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio,1.5),w=Math.round(r.width*d),h=Math.round(r.height*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}const s=Math.max(w/img.width,h/img.height);ctx.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);stage.classList.add('loaded');drawn=i}
 function tick(){raf=0;current+=(target-current)*.17;const i=Math.round(current);for(let j=i-4;j<=i+5;j++)load(j);if(i!==drawn)draw(i);meter.style.width=(current/71*100)+'%';counter.textContent=String(i+1).padStart(2,'0')+' / 72';if(Math.abs(target-current)>.15)raf=requestAnimationFrame(tick)}
 function scroll(){const r=flight.getBoundingClientRect();target=Math.max(0,Math.min(71,-r.top/Math.max(1,r.height-stage.offsetHeight)*71));if(!raf)raf=requestAnimationFrame(tick)}
 load(0);scroll();addEventListener('scroll',scroll,{passive:true});addEventListener('resize',()=>{drawn=-1;scroll()},{passive:true});
}
