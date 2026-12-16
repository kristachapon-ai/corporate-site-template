/* NG Christmas seasonal switch — local Bangkok date; no external requests. */
(()=>{'use strict';
const now=new Date();
const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
const value=Object.fromEntries(parts.map(p=>[p.type,p.value]));
const date=Number(value.year+value.month+value.day);
if(date<20261216||date>20270105)return;
const root=document.documentElement;root.classList.add('ng-xmas');
function mount(){const hero=document.querySelector('#home');if(!hero||hero.querySelector('.ng-xmas-greeting'))return;
const greeting=document.createElement('p');greeting.className='ng-xmas-greeting';greeting.textContent='MERRY CHRISTMAS 2026 · HAPPY NEW YEAR 2027';
const headline=hero.querySelector('.hero-title');if(headline)headline.before(greeting);
const desc=hero.querySelector('.hero-description');if(desc){const wish=document.createElement('p');wish.className='ng-xmas-wish';wish.textContent='ส่งต่อความสุข สร้างพลังทีม และเติบโตไปด้วยกันในปี 2027';desc.after(wish)}
const lights=document.createElement('div');lights.className='ng-xmas-lights';lights.setAttribute('aria-hidden','true');hero.append(lights);
const bulbs=Array.from({length:32},(_,i)=>{const x=i*32+16,y=12+5*Math.sin(i*Math.PI/4);return '<path d="M'+x+' '+(y-4)+'v5" stroke="#a18a53"/><ellipse cx="'+x+'" cy="'+(y+5)+'" rx="3" ry="5" fill="'+['#ffd77c','#e75c59','#8bd3a3','#fff1c9'][i%4]+'"/>'}).join('');
lights.innerHTML='<svg viewBox="0 0 1024 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q64 24 128 5 T256 5 T384 5 T512 5 T640 5 T768 5 T896 5 T1024 5" fill="none" stroke="#8d8254" stroke-width="1.5"/>'+bulbs+'</svg>';
const ns='http://www.w3.org/2000/svg';
function ornament(cls,markup,view){const el=document.createElementNS(ns,'svg');el.setAttribute('class',cls);el.setAttribute('viewBox',view);el.setAttribute('aria-hidden','true');el.innerHTML=markup;hero.append(el)}
const pine=Array.from({length:11},(_,i)=>{const x=i*19,y=8+i*3;return '<g transform="translate('+x+' '+y+') rotate('+(-25+i*4)+')"><path d="M0 0L-13 48L0 37L12 48Z" fill="'+['#174e39','#28704b','#397b53'][i%3]+'"/><path d="M0 0V43" stroke="#71936a" stroke-width="1"/></g>'}).join('');
const corner=pine+'<path d="M42 18v40M103 22v28M157 29v44" stroke="#eac477"/><circle cx="42" cy="66" r="12" fill="#c93443"/><circle cx="103" cy="58" r="10" fill="#eac477"/><circle cx="157" cy="81" r="13" fill="#b72d3b"/><path d="M35 60l5-3M150 75l5-3" stroke="#fff" opacity=".7"/>';
ornament('ng-xmas-corner left',corner,'0 0 230 100');ornament('ng-xmas-corner right',corner,'0 0 230 100');
ornament('ng-xmas-gifts','<path d="M95 3L53 75H75L42 105H145L114 75H135Z" fill="#216044"/><path d="M95 10v95" stroke="#d4ad63" stroke-width="2"/><circle cx="95" cy="4" r="4" fill="#ffe1a0"/><rect x="10" y="83" width="55" height="42" rx="4" fill="#b92e40"/><path d="M37 83v42M10 98h55" stroke="#efc56f" stroke-width="7"/><rect x="108" y="95" width="38" height="30" rx="3" fill="#d5ac62"/><path d="M127 95v30M108 106h38" stroke="#a92b3c" stroke-width="5"/>','0 0 160 130');

const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const small=window.matchMedia&&window.matchMedia('(max-width: 900px)').matches;
if(!reduce&&!small){const snow=document.createElement('div');snow.className='ng-xmas-snow';snow.setAttribute('aria-hidden','true');let seed=2026;const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);for(let i=0;i<12;i++){const dot=document.createElement('i');dot.className='ng-xmas-flake';dot.style.setProperty('--x',(rnd()*100).toFixed(1)+'%');dot.style.setProperty('--s',(2+rnd()*3).toFixed(1)+'px');dot.style.setProperty('--o',(0.2+rnd()*0.38).toFixed(2));dot.style.setProperty('--d',(12+rnd()*15).toFixed(1)+'s');dot.style.setProperty('--delay',(-rnd()*27).toFixed(1)+'s');snow.append(dot)}hero.append(snow)}
const header=document.querySelector('.site-header .header-inner');
if(header){const bank=document.createElement('div');bank.className='ng-xmas-bank';bank.setAttribute('aria-label','Interactive Christmas snow');
const compact=window.matchMedia('(max-width: 900px)').matches;const max=compact?12:23;const count=compact?12:24;const cells=[];let visible=true;let chips=0;
for(let i=0;i<count;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Clear snow section '+(i+1));b.tabIndex=i===0?0:-1;let h=2;let last=0;const paint=()=>b.style.setProperty('--snow',h+'px');paint();
const clear=()=>{if(Date.now()-last<350||h<3)return;last=Date.now();h=0;paint();if(!reduce&&chips<24){for(let k=0;k<3;k++){const p=document.createElement('i');p.className='ng-xmas-chip';p.style.left=(25+k*25)+'%';p.style.bottom='5px';p.style.setProperty('--dx',((k-1)*25)+'px');p.style.setProperty('--dy',(-20-k*8)+'px');b.append(p);chips++;setTimeout(()=>{p.remove();chips--},750)}}};
b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')clear()});b.addEventListener('click',()=>{if(i===0&&document.activeElement===b){cells.forEach(c=>c.clear())}else clear()});cells.push({clear,grow:()=>{h=Math.min(max,h+1+Math.random()*1.4);paint()}});bank.append(b)}
header.append(bank);if(getComputedStyle(header).position==='static')header.style.position='relative';
if('IntersectionObserver'in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;hero.querySelectorAll('.ng-xmas-flake').forEach(f=>f.style.animationPlayState=visible?'running':'paused')}).observe(hero)}
setInterval(()=>{if(document.hidden||!visible)return;for(let i=0;i<3;i++)cells[Math.floor(Math.random()*count)].grow()},800);
}
const footer=document.querySelector('.site-footer .footer-brand');if(footer){const p=document.createElement('p');p.className='ng-xmas-footer';p.textContent='SEASON\'S GREETINGS · BEST WISHES FOR 2027';footer.append(p)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
