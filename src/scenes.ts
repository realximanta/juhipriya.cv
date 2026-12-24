import {alt} from './content';
const img=(k:string,c:string,x='')=>`<img src="cutouts/${k}.webp" alt="${alt[k]}" class="cut ${c}" ${x} decoding="async">`;
const title=(t:string,c:string)=>`<h2 class="giant absolute z-10 ${c}">${t}</h2>`;
export const scenes=`
<section id="open" class="scene h-svh bg-[radial-gradient(circle_at_50%_45%,#e0246f,#6d0d42_40%,#1c0a20_75%)]">
<canvas data-fx="dust"></canvas>
<h1 class="giant absolute inset-x-0 top-[13svh] text-center text-[21vw] text-gold" data-drift>Juhipriya</h1>
${img('hero-portrait','bottom-0 left-1/2 -translate-x-1/2 h-[76svh] w-[96vw] z-10','data-zoom fetchpriority="high"')}
<a href="#red" class="absolute bottom-6 right-5 z-20 flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-plum">Begin <i data-lucide="arrow-down" class="size-4"></i></a>
<div class="bar absolute inset-x-0 top-0 z-20 h-[6svh] bg-black"></div></section>

<section id="red" class="scene h-svh bg-gold text-plum">
${title('Red<br>and gold','left-[5vw] top-[8svh] text-[15vw] md:text-[10vw]')}
${img('traditional-outdoors','bottom-0 right-0 h-[72svh] w-full md:w-[65vw]')}
<div data-iris class="absolute inset-0 z-20 bg-plum [clip-path:circle(13svh_at_18%_78%)]">${img('traditional-detail','bottom-0 left-1/2 -translate-x-1/2 h-[92svh] w-screen')}</div></section>

<section id="blue" class="scene h-svh bg-sky text-[#0d3440]">
<div data-track class="flex h-svh w-max motion-reduce:w-full motion-reduce:overflow-x-auto">
${['lakeside','flower-selfie','open-sky','about-portrait'].map((k,i)=>`<div class="relative h-svh w-[86vw] md:w-[55vw] shrink-0">
<div class="absolute inset-x-[8%] ${i%2?'top-[8svh] bottom-[22svh] rounded-b-full':'top-[24svh] bottom-0 rounded-t-full'} bg-paper/60"></div>
${img(k,`${i%2?'bottom-[14svh]':'bottom-0'} left-0 w-full ${k==='lakeside'?'h-[68svh]':'h-[76svh]'}`)}</div>`).join('')}</div>
${title('In blue','left-[5vw] top-[4svh] text-[17vw] md:text-[9vw] pointer-events-none')}</section>

<section id="close" class="scene grid h-svh grid-rows-2 md:grid-cols-2 md:grid-rows-1">
${[['smiling-selfie','bg-rani','-1'],['sunny-selfie','bg-paper','1']].map(([k,b,d])=>`<div data-half="${d}" class="relative overflow-hidden ${b}">${img(k,'bottom-0 left-0 h-[96%] w-full')}</div>`).join('')}
<h2 class="sr-only">Close-ups</h2></section>

<section id="black" class="scene bg-black">
<div data-light class="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,65%)_var(--y,40%),#5b4650,transparent_45%)]"></div>
${title('In black','left-[5vw] top-[9svh] text-[18vw] md:text-[11vw] italic')}
${img('black-outfit','bottom-0 right-0 h-[80svh] w-full md:w-[62vw]','data-rise')}</section>

<section id="evening" class="scene h-[115svh] bg-[linear-gradient(#090b2b,#2b1857_60%,#8a3d62)]">
<div class="absolute left-1/2 bottom-[-10svh] h-[95svh] w-[min(80vw,34rem)] -translate-x-1/2 rounded-t-full border-2 border-gold shadow-[0_0_80px_#f4b84488,inset_0_0_60px_#f4b84466]"></div>
${title('Evening out','inset-x-0 top-[7svh] text-center text-[12vw] md:text-[8vw] text-gold')}
${img('evening-out','bottom-[4svh] left-1/2 -translate-x-1/2 h-[82svh] w-[90vw]','data-rise')}
<img src="evening-butterfly.svg" alt="" data-fallback class="absolute right-[8vw] top-[30svh] z-20 w-24 motion-safe:animate-bounce"><canvas data-fx="wings" class="z-20"></canvas></section>

<section id="pink" class="scene bg-rani">
<div data-sun class="absolute left-[calc(50%-90vmax)] top-[calc(55%-90vmax)] size-[180vmax] bg-[repeating-conic-gradient(#ffffff22_0_6deg,transparent_6deg_18deg)]"></div>
${title('In pink','left-[5vw] top-[8svh] text-[20vw] md:text-[12vw]')}
${img('pink-in-sunlight','bottom-0 left-1/2 md:left-[65%] -translate-x-1/2 h-[82svh] w-[90vw]','data-rise')}</section>

<section id="hall" class="scene flex flex-col justify-center gap-6 py-10">
<h2 class="giant px-[5vw] text-[13vw] md:text-[7vw]">All twelve</h2>
<div class="strip flex snap-x snap-mandatory gap-5 overflow-x-auto px-[18vw] py-8">
${Object.keys(alt).map(k=>`<button data-k="${k}" aria-label="Open: ${alt[k]}" class="frame relative h-[56svh] w-[64vw] md:w-[24vw] shrink-0 snap-center cursor-zoom-in border-[10px] border-paper bg-[linear-gradient(#5a2352,#2a102f)] shadow-2xl">${img(k,'bottom-0 left-0 size-full','loading="lazy"')}</button>`).join('')}</div>
<div class="flex justify-center gap-4">${['left','right'].map((d,i)=>`<button data-go="${i?1:-1}" aria-label="${i?'Next':'Previous'}" class="rounded-full border border-paper/50 p-4"><i data-lucide="arrow-${d}">${i?'›':'‹'}</i></button>`).join('')}</div></section>`;
