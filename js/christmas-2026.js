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
const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const small=window.matchMedia&&window.matchMedia('(max-width: 900px)').matches;
if(!reduce&&!small){const snow=document.createElement('div');snow.className='ng-xmas-snow';snow.setAttribute('aria-hidden','true');let seed=2026;const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);for(let i=0;i<12;i++){const dot=document.createElement('i');dot.className='ng-xmas-flake';dot.style.setProperty('--x',(rnd()*100).toFixed(1)+'%');dot.style.setProperty('--s',(2+rnd()*3).toFixed(1)+'px');dot.style.setProperty('--o',(0.2+rnd()*0.38).toFixed(2));dot.style.setProperty('--d',(12+rnd()*15).toFixed(1)+'s');dot.style.setProperty('--delay',(-rnd()*27).toFixed(1)+'s');snow.append(dot)}hero.append(snow)}
const footer=document.querySelector('.site-footer .footer-brand');if(footer){const p=document.createElement('p');p.className='ng-xmas-footer';p.textContent='SEASON\'S GREETINGS · BEST WISHES FOR 2027';footer.append(p)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
