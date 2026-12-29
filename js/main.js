/* ===== CONFIG — replace these values to go live (see README) ===== */
const CONFIG={
 FORM:'https://formspree.io/f/myewbejj',        // lead form / CRM endpoint (Formspree, Make, Zapier, HubSpot…)
 WHATSAPP:'237600000000',                        // WhatsApp Business number, international format, no "+"
 PAY:{starter:'',sprint:'',partner:''}           // payment-link URL per plan (Flutterwave, PayPal, Paddle, Lemon Squeezy…)
};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const wa='https://wa.me/'+CONFIG.WHATSAPP+'?text='+encodeURIComponent('Hi Selvage Studio, I would like to discuss a project.');
$('#wa').href=wa;$('#fab').href=wa;
/* mobile nav */
const bg=$('#bg'),lk=$('#links');bg.onclick=()=>{const o=lk.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
$$('#links a').forEach(a=>a.onclick=()=>{lk.classList.remove('open');bg.setAttribute('aria-expanded',false)});
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e));
/* send to CRM / email */
async function send(data,msgEl,okText){
 msgEl.className='msg';msgEl.textContent='Sending…';
 try{const r=await fetch(CONFIG.FORM,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
  if(!r.ok)throw 0;msgEl.className='msg ok';msgEl.textContent=okText;return true}
 catch(e){msgEl.className='msg er';msgEl.textContent='Something went wrong. Please try again or message us on WhatsApp.';return false}}
const okMail=v=>/^\S+@\S+\.\S+$/.test(v);
/* booking module */
let day=null,slot=null;const days=[];const d=new Date();
while(days.length<8){d.setDate(d.getDate()+1);if(d.getDay()%6)days.push(new Date(d))}
const times=['09:00','10:30','13:00','14:30','16:00','17:30'],fmt=(x,o)=>x.toLocaleDateString('en-GB',o);
$('#days').innerHTML=days.slice(0,4).map((x,i)=>`<button type="button" class="d" data-i="${i}">${fmt(x,{weekday:'short'})}<small>${fmt(x,{day:'numeric',month:'short'})}</small></button>`).join('');
function slots(){$('#slots').innerHTML=times.map((t,i)=>`<button type="button" class="sl" data-t="${t}" ${(day.getDate()+i)%4===0?'disabled':''}>${t}</button>`).join('')}
$('#days').onclick=e=>{const b=e.target.closest('.d');if(!b)return;$$('.d').forEach(x=>x.classList.remove('on'));b.classList.add('on');day=days[b.dataset.i];slot=null;slots()};
$('#slots').onclick=e=>{const b=e.target.closest('.sl');if(!b||b.disabled)return;$$('.sl').forEach(x=>x.classList.remove('on'));b.classList.add('on');slot=b.dataset.t};
$('.d').click();
$('#bf').onsubmit=async e=>{e.preventDefault();const m=$('#bm'),n=$('#bn').value.trim(),em=$('#be').value.trim();
 if(!slot){m.className='msg er';m.textContent='Please choose a time slot.';return}
 if(!n||!okMail(em)){m.className='msg er';m.textContent='Please enter your name and a valid email.';return}
 const when=fmt(day,{weekday:'long',day:'numeric',month:'long'})+' at '+slot;
 if(await send({type:'booking',name:n,email:em,when},m,'Booked for '+when+'. A confirmation email is on its way.'))e.target.reset()};
/* contact form */
$('#cf').onsubmit=async e=>{e.preventDefault();const m=$('#cmg'),em=$('#cn').value.trim(),t=$('#cm').value.trim();
 if(!okMail(em)||!t){m.className='msg er';m.textContent='Please enter a valid email and a message.';return}
 if(await send({type:'contact',email:em,message:t},m,'Thanks! We will reply within 2 hours.'))e.target.reset()};
/* payment */
let plan=null;const dl=$('#pay');
$$('[data-plan]').forEach(b=>b.onclick=()=>{plan=b.dataset.plan;$('#pt').textContent=b.dataset.name;$('#pa').textContent='Total: '+b.dataset.amt+(plan==='partner'?' / month':'');$('#pm').textContent='';dl.showModal()});
$('#pc').onclick=()=>dl.close();
$('#pf').onsubmit=e=>{e.preventDefault();const m=$('#pm'),em=$('#pe').value.trim();if(!okMail(em)){m.className='msg er';m.textContent='Please enter a valid email.';return}
 send({type:'order',plan,email:em},m,'');const url=CONFIG.PAY[plan];
 if(url){location.href=url}else{m.className='msg ok';m.textContent='Demo mode: add your payment link in CONFIG.PAY to enable real payments.'}};
