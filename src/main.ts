import {scenes} from './scenes';
import {alt} from './content';
import {fx} from './fx';
declare const gsap:any,ScrollTrigger:any,Lenis:any,lucide:any;
const $=<T extends HTMLElement=HTMLElement>(s:string)=>document.querySelector<T>(s)!;
const all=(s:string)=>[...document.querySelectorAll<HTMLElement>(s)];
$('#film').innerHTML=scenes;
(window as any).lucide?.createIcons();
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// gallery: depth tilt, arrows, lightbox
const strip=$('.strip'),frames=all('.frame'),box=$<HTMLDialogElement>('#box'),keys=Object.keys(alt);
const tilt=()=>{if(still)return;const mid=innerWidth/2;frames.forEach(f=>{const b=f.parentElement!.getBoundingClientRect(),x=f.offsetLeft-strip.offsetLeft-strip.scrollLeft+f.offsetWidth/2+b.left,d=Math.max(-1,Math.min(1,(x-mid)/mid));f.style.transform=`rotateY(${-d*35}deg) scale(${1-Math.abs(d)*.12})`;});};
strip.addEventListener('scroll',tilt,{passive:true});addEventListener('resize',tilt);tilt();
all('[data-go]').forEach(b=>b.onclick=()=>strip.scrollBy({left:+b.dataset.go!*frames[0].offsetWidth,behavior:still?'auto':'smooth'}));
let at=0;
const show=(i:number)=>{at=(i+keys.length)%keys.length;const k=keys[at];
 box.innerHTML=`<img src="cutouts/${k}.webp" alt="${alt[k]}" class="mx-auto max-h-[78svh] object-contain"><div class="mt-3 flex justify-center gap-6 text-sm"><button data-s="-1">Previous</button><a class="underline" href="photos/${k}.webp" target="_blank">Original photo</a><button data-s="1">Next</button><button data-s="0">Close</button></div>`;
 if(!box.open)box.showModal();};
frames.forEach((f,i)=>f.onclick=()=>show(i));
box.onclick=e=>{const s=(e.target as HTMLElement).dataset.s;if(s==='0'||e.target===box)box.close();else if(s)show(at+ +s);};
box.onkeydown=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1);};

$('#black').onpointermove=e=>{const l=$('[data-light]'),r=l.getBoundingClientRect();l.style.setProperty('--x',e.clientX-r.left+'px');l.style.setProperty('--y',e.clientY-r.top+'px');};

const animate=!still&&!!(window as any).gsap&&!!(window as any).ScrollTrigger;
if(!animate){
 $('#red').classList.remove('h-svh');Object.assign($('[data-iris]').style,{position:'relative',height:'100svh',clipPath:'none'});
 const t=$('[data-track]');t.style.width='100%';t.style.overflowX='auto';
}
if(!still){
 if((window as any).THREE)all('[data-fx]').forEach(c=>{if(fx(c as HTMLCanvasElement,c.dataset.fx!)&&c.dataset.fx==='wings')$('[data-fallback]').remove();});
 if(animate){
  gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
  if((window as any).Lenis){const l=new Lenis({anchors:true});l.on('scroll',ScrollTrigger.update);gsap.ticker.add((t:number)=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);}
  const pin=(id:string,end='+=130%')=>gsap.timeline({scrollTrigger:{trigger:id,start:'top top',end,scrub:.6,pin:true,invalidateOnRefresh:true}});
  gsap.from('.bar',{height:'50svh',duration:1.4,ease:'expo.inOut'});
  gsap.from('[data-zoom]',{scale:1.25,opacity:0,duration:1.8,delay:.4,ease:'power3.out'});
  pin('#open','+=80%').to('[data-drift]',{scale:1.7,opacity:0},0).to('[data-zoom]',{scale:1.18,transformOrigin:'50% 30%'},0);
  pin('#red').to('[data-iris]',{clipPath:'circle(150% at 50% 50%)',ease:'power1.inOut'}).to({}, {duration:.3});
  const track=$('[data-track]'),dist=()=>track.scrollWidth-innerWidth;
  pin('#blue',`+=${dist()}`).to(track,{x:()=>-dist(),ease:'none'});
  gsap.utils.toArray('[data-half]').forEach((h:HTMLElement)=>gsap.from(h,{xPercent:+h.dataset.half!*100,ease:'none',scrollTrigger:{trigger:'#close',start:'top 90%',end:'top 10%',scrub:true}}));
  gsap.utils.toArray('[data-rise]').forEach((e:HTMLElement)=>gsap.fromTo(e,{yPercent:14},{yPercent:0,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'top top',scrub:true}}));
  gsap.to('[data-sun]',{rotation:70,ease:'none',scrollTrigger:{trigger:'#pink',scrub:true,start:'top bottom',end:'bottom top'}});
 }
}
