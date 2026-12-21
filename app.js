const items=[
 {label:"Alan Turing com gorro de Natal",festive:true},
 {label:"Árvore de Natal decorada",festive:true},
 {label:"Máquina eletromecânica sem decoração",festive:false},
 {label:"Presente de Natal",festive:true},
 {label:"Alan Turing com luzes festivas",festive:true},
 {label:"Biscoitos natalinos",festive:true},
 {label:"Computador antigo sem decoração",festive:false},
 {label:"Papai Noel",festive:true},
 {label:"Alan Turing com caneca natalina",festive:true}
];
let selected=new Set(), order=items.map((_,i)=>i);
const grid=document.querySelector('#grid'),status=document.querySelector('#status'),human=document.querySelector('#human');
const challenge=document.querySelector('#challenge'),success=document.querySelector('#success');
function say(message,error=false){status.textContent=message;status.classList.toggle('error',error)}
function draw(){
 grid.replaceChildren();
 for(const i of order){
  const b=document.createElement('button');b.type='button';b.className='tile';b.setAttribute('aria-label',items[i].label);b.setAttribute('aria-pressed','false');
  const photo=document.createElement('span');photo.className='tile-photo';photo.style.backgroundPosition=`${i%3*50}% ${Math.floor(i/3)*50}%`;photo.setAttribute('aria-hidden','true');
  const check=document.createElement('span');check.className='tile-check';check.textContent='✓';check.setAttribute('aria-hidden','true');b.append(photo,check);
  b.addEventListener('click',()=>{if(selected.has(i))selected.delete(i);else selected.add(i);b.setAttribute('aria-pressed',String(selected.has(i)));say(selected.size? `${selected.size} ${selected.size===1?'imagem selecionada':'imagens selecionadas'}.`:'Selecione todas as imagens natalinas para continuar.');});grid.append(b);
 }
}
function reset(shuffle=true){selected.clear();human.checked=false;challenge.hidden=false;success.hidden=true;if(shuffle){for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}draw();say('Selecione todas as imagens natalinas para continuar.')}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const colors=['#d8ad53','#f1e5ca','#b5332b','#379355'];for(let i=0;i<64;i++){const f=document.createElement('i');f.className='confetti';f.style.setProperty('--left',Math.random()*100+'vw');f.style.setProperty('--color',colors[i%4]);f.style.setProperty('--duration',(2+Math.random()*2)+'s');f.style.setProperty('--delay',(Math.random()*.6)+'s');f.style.setProperty('--angle',Math.random()*360+'deg');f.style.setProperty('--drift',(Math.random()*220-110)+'px');document.body.append(f);setTimeout(()=>f.remove(),4800)}}
document.querySelector('#verify').addEventListener('click',()=>{
 if(!selected.size){say('Primeiro, selecione as imagens natalinas.',true);return}
 if(!human.checked){say('Confirme que você não é um robô.',true);human.focus();return}
 if(!items.every((item,i)=>item.festive===selected.has(i))){say('Quase lá! Alan Turing pediu uma nova conferência. 🎅',true);return}
 challenge.hidden=true;success.hidden=false;document.querySelector('#success-title').focus();window.scrollTo({top:0,behavior:'smooth'});confetti();
});
document.querySelector('#reset').addEventListener('click',()=>reset());document.querySelector('#again').addEventListener('click',()=>{reset();grid.querySelector('button').focus()});
human.addEventListener('change',()=>{if(status.classList.contains('error'))say('Pronto! Confira as imagens e clique em verificar.')});
draw();
