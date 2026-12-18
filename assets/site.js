'use strict';
const $=s=>document.querySelector(s), names=['Rigel','Sütun','Diafraqma'];
const plans="[\"max\",\"Solo Max Pro\",329,150,80,0,60],[\"max\",\"Team Max Pro\",699,200,100,189,80],[\"max\",\"Team Max Plus\",1149,500,250,269,180], [\"rigel\",\"Solo\",39,100,0],[\"rigel\",\"Solo Pro\",109,150,0],[\"rigel\",\"Team Pro\",229,200,0,65],[\"rigel\",\"Team Plus\",409,500,0,85], [\"column\",\"Solo\",39,0,50],[\"column\",\"Solo Pro\",119,0,80],[\"column\",\"Team Pro\",249,0,100,69],[\"column\",\"Team Plus\",447,0,250,89], [\"wall\",\"Solo Pro\",179,0,0,0,60],[\"wall\",\"Team Pro\",389,0,0,99,80],[\"wall\",\"Team Plus\",649,0,0,149,180]";
function toggle(id,fn){
 const buttons=[...document.querySelectorAll('#'+id+' button')];
 const pick=i=>{buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));fn(i)};
 buttons.forEach((b,i)=>b.onclick=()=>pick(i));pick(0)
}
function model(i){
 const [L,B,H]=[[425,95,152],[130,106,285],[305,49,230]][i];
 const P=(x,y,z)=>[330+(x-L/2)+(y-B/2),211-(x-L/2)*.35+(y-B/2)*.48+(z-H/2)];
 let out='';
 const path=(p,c,w=1,fill='none',extra='')=>out+='<path d="M'+p.map(v=>P(...v).join(',')).join(' L')+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" '+extra+'/>';
 const face=(p,fill,opacity)=>path([...p,p[0]],'#b7d9c8',1,fill,'opacity="'+opacity+'"');
 const box=(a,b,alpha)=>{
 face([[a,0,0],[a,B,0],[a,B,H],[a,0,H]],'#406257',alpha);
 face([[a,B,0],[b,B,0],[b,B,H],[a,B,H]],'url(#side)',alpha);
 face([[a,0,0],[b,0,0],[b,B,0],[a,B,0]],'url(#top)',alpha);
 face([[b,0,0],[b,B,0],[b,B,H],[b,0,H]],'#224337',alpha)
 };
 const bar=(p,w=4)=>{
 path(p,'#0b2117',w+2);path(p,'#7ea85d',w);path(p.map(([x,y,z])=>[x-0.6,y,z-0.8]),'#d6ff9b',w*.48);
 if(w>=4)path(p,'#588042',w,'none','stroke-dasharray=".7 4.5" stroke-linecap="butt" opacity=".75"')
 };
 const dim=(a,b,t,dy=-10)=>{
 const [x,y]=P(...a),[u,v]=P(...b),r=Math.atan2(v-y,u-x)*180/Math.PI;
 out+='<g transform="translate('+(x+u)/2+' '+(y+v)/2+') rotate('+r+')"><path stroke="#a3c9ac" stroke-width="1" d="M-'+Math.hypot(u-x,v-y)/2+' -7v14m0 -7h'+Math.hypot(u-x,v-y)+'m0 -7v14"/><text y="'+dy+'" fill="#d5ecda" font-family="monospace" font-size="15" text-anchor="middle">'+t+'</text></g>'
 };
 const ax='#aed9b475';
 for(const x of [0,L])path([[x,0,-22],[x,0,H+20]],ax,1,'none','stroke-dasharray="5 6"');
 box(0,L,.13);
 if(!i){
 for(const z of [15,H-15])for(const y of [13,36,59,82])bar([[1,y,z],[L-1,y,z]],5);
 for(let x=11;x<L;x+=x<105||x>315?13:26)bar([[x,9,10],[x,B-9,10],[x,B-9,H-10],[x,9,H-10],[x,9,10]],2.7);
 box(0,114,.85);box(114,L,.12);
 dim([0,B,H+35],[L,B,H+35],'6 000',19);dim([L+27,B,0],[L+27,B,H],'500');dim([0,-30,0],[L,-30,0],'MR-1  /  4Ø20');
 }else{
 for(const y of [10,B-10]){
 for(let x=10;x<=L-9;x+=(L-20)/(i===1?3:12))bar([[x,y,-17],[x,y,H-9]],i===1?5:3.6);
 if(i===2)for(let z=11;z<H;z+=19)bar([[7,y,z],[L-7,y,z]],2.4)
 }
 if(i===1)for(let z=9;z<H;z+=z<60||z>218?11:20)bar([[7,7,z],[L-7,7,z],[L-7,B-7,z],[7,B-7,z],[7,7,z]],2.7);
 box(0,L,.21);dim([0,B,H+24],[L,B,H+24],i===1?'400':'3 000',18);dim([L+35,B,0],[L+35,B,H],'3 200')
 }
 $('#art').innerHTML='<defs><linearGradient id="top" x2="1" y2="1"><stop stop-color="#acc2b5"/><stop offset="1" stop-color="#6d907b"/></linearGradient><linearGradient id="side" x2="0" y2="1"><stop stop-color="#597970"/><stop offset="1" stop-color="#294139"/></linearGradient></defs><g class="model" stroke-linejoin="round" stroke-linecap="round">'+out+'</g>';
 $('#fig').textContent='0'+(i+1)+' / '+names[i].toLocaleUpperCase('az');
 $('#desc').textContent=['Rigel açılışı, kəsiklər və sərf cədvəlləri','Mərtəbələr üzrə sütun açılışı və kəsiklər','Hazırlanır · Diafraqma açılışı və kəsiklər'][i];
}
toggle('views',model);
const rows=JSON.parse('['+plans+']');
let mod=0,team=0,annual=0;
const cost=n=>Number(n.toFixed(2)).toLocaleString('az-AZ')+' ₼';
function render(){
 const custom=mod===4,year=annual?10:1,unit=annual?'il':'ay';
 $('#filters').hidden=custom;
 $('#hint').textContent=custom?'Minimum 200 ₼ / iş yeri. Balans seçdiyiniz müddət ərzində istifadə olunur.':(mod>=2?'Diafraqma hazırlanır. Aktivləşmə tarixini bizdən dəqiqləşdirin. ':'')+(annual?'İllik ödənişdə 2 ay hədiyyə. ':'')+'Aylıq limit hər istifadəçi üçün ayrıca hesablanır.';
 const target=$('#planCards');
 if(custom){
 target.innerHTML='<div class="calc"><div>'+names.map((n,i)=>'<label>'+n+' · '+cost([.9,1.8,3][i])+'<output></output><input type="range" min="0" max="1000" step="5" value="'+[150,50,0][i]+'"></label>').join('')+'</div><div><label>Müddət<select id="months">'+[1,3,6,12].map(m=>'<option value="'+m+'">'+m+' ay</option>').join('')+'</select></label><label>İş yerləri<input type="number" id="qty" min="1" max="100" value="1"></label></div><p>Hər əlavə ay üçün generasiya dəyərinin 20%-i, ən azı 19 ₼ hesablanır. Qiymət ilkin hesablamadır.</p><div><strong class="amount" id="total"></strong><a class="btn" href="#contact" id="order">Təklif istə ↗</a></div></div>';
 const calc=()=>{
 const vals=[...target.querySelectorAll('[type=range]')].map(b=>{b.previousElementSibling.textContent=b.value;return +b.value});
 const v=vals.reduce((a,b,i)=>a+b*[90,180,300][i],0),m=+$('#months').value,s=+$('#qty').value;
 const valid=v&&s>=1&&s<=100&&Number.isInteger(s);
 $('#total').textContent=valid?cost((Math.max(20000,v)+(m-1)*Math.max(1900,Math.round(v/5)))*s/100):'Seçimi yoxlayın';
 $('#order').hidden=!valid;$('#order').dataset.ask='Fərdi paket · '+m+' ay · '+s+' iş yeri · '+vals.map((n,i)=>names[i]+' '+n).join(', ')
 };target.querySelector('.calc').oninput=calc;calc();return
 }
 target.innerHTML=rows.filter(([k,n])=>k===['rigel','column','wall','max'][mod]&&n.startsWith(team?'Team':'Solo')).map(([,n,p,r,c,x,w])=>{
 const label=(mod===3?'':names[mod]+' · ')+n;
 return '<article><h3>'+label+'</h3><div class="amount">'+cost(p*year)+' <small>/ '+unit+'</small></div><p>'+(team?'3 iş yeri daxildir · əlavə yer +'+cost(x*year)+' / '+unit:'1 iş yeri')+'</p><ul>'+[r,c,w].map((v,i)=>v?'<li>'+names[i]+' · '+v+' generasiya / ay</li>':'').join('')+'<li>'+(n==='Solo'?'Açılış':'Açılış, kəsiklər və hesabat')+'</li></ul><a class="btn outline" href="#contact" data-ask="'+label+' · '+(annual?'illik':'aylıq')+'">Müraciət et ↗</a></article>'
 }).join('')
}
toggle('products',v=>{mod=v;render()});toggle('branches',v=>{team=v;render()});toggle('cycleControls',v=>{annual=v;render()});
const menu=$('#menu');menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
document.addEventListener('click',e=>{
 if(!menu.contains(e.target)){$('#nav').classList.remove('open');menu.setAttribute('aria-expanded','false')}
 const a=e.target.closest('[data-ask]');if(a)$('#subject').value=a.dataset.ask
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open'))menu.click()});
$('#contactForm').onsubmit=e=>{
 e.preventDefault();const d=new FormData(e.target);
 location.href='mailto:bextiyar@proton.me?subject='+encodeURIComponent('Aura Digital · '+d.get('subject'))+'&body='+encodeURIComponent(d.get('name')+' '+d.get('company')+'\n\n'+d.get('message'));
 $('#formStatus').textContent='E-poçt tətbiqi açılmadısa, bextiyar@proton.me ünvanına yazın.'
};
async function latest(){
 const res=await fetch('updates/studio.json',{cache:'no-store'});
 if(!res.ok)return;
 const envelope=await res.json();
 const r=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(envelope.payload),c=>c.charCodeAt(0))));
 if(r.product!=='aura-studio'||!/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(r.version)||r.version.split('.').reduce((a,n)=>a*1000+Number(n),0)<=1004003)return;
 const path='downloads/AuraStudioSetup-'+r.version+'.exe';
 if(r.download_url!=='https://cadaura.github.io/aura-studio-web/'+path)return;
 document.querySelectorAll('[data-download]').forEach(link=>link.href=path);
 $('.tag span').textContent='v'+r.version
}
if(location.protocol==='https:')latest().catch(()=>{});
