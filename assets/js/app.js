/* Dr Manoj Shah Dental Care — app behaviour. Designed & developed by zvyii.com */
{
const PHONE = '917014915508';
const SERVICES = ['Root Canal Treatment','Single Sitting Root Canal','Re-Root Canal (Retreatment)','Digital Smile Designing','Cosmetic Dentistry','Dental Veneers','Teeth Whitening','Dental Fillings','Crown & Bridge','Dental Implants','Clear Aligners','Teeth Cleaning & Scaling','Kids Dentistry','Tooth Extraction','Emergency / Tooth Pain','General Check-up'];
const HOURS = {0:[10,13],1:[10,20],2:[10,20],3:[10,20],4:[10,20],5:[10,20],6:[10,20]};
const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const $ = (s,r=document) => r.querySelector(s), $$ = (s,r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = { get(k){try{return sessionStorage.getItem(k)}catch(e){return null}}, set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}} };

/* Splash, once per visit */
const sp = $('#splash');
if (sp) { if (store.get('sp')) sp.remove(); else { store.set('sp','1'); setTimeout(()=>{sp.classList.add('out');setTimeout(()=>sp.remove(),600)},1100); } }

/* WhatsApp links with prefilled message */
$$('[data-wa]').forEach(a=>{ a.href = wa(a.dataset.wa || 'Hello Dr Manoj Shah Dental Care, I would like to book an appointment.'); a.target='_blank'; a.rel='noopener'; });

/* App bar shadow */
const bar = $('.appbar');
const onScroll = () => bar && bar.classList.toggle('sc', scrollY > 8);
addEventListener('scroll', onScroll, {passive:true}); onScroll();

/* Drawer */
const dr = $('#drawer');
$$('[data-menu]').forEach(b=>b.addEventListener('click',()=>{dr.classList.add('open');dr.setAttribute('aria-hidden','false')}));
$$('#drawer .scrim, #drawer [data-close]').forEach(b=>b.addEventListener('click',()=>{dr.classList.remove('open');dr.setAttribute('aria-hidden','true')}));

/* Reveal on scroll */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}) : null;
$$('.rv').forEach(el=> io ? io.observe(el) : el.classList.add('in'));

/* Word-by-word heading animation */
$$('.split').forEach(h=>{ const w=h.textContent.trim().split(/\s+/); h.innerHTML=w.map((x,i)=>`<span style="animation-delay:${i*70}ms">${esc(x)}</span>`).join(' '); });

/* Typewriter rotating text */
$$('[data-rotate]').forEach(el=>{
  const words = el.dataset.rotate.split('|'); let wi=0, ci=0, del=false;
  const tick = () => { const w=words[wi]; ci += del?-1:1; el.textContent = w.slice(0,ci);
    let d = del?40:85; if(!del && ci===w.length){d=1800;del=true} else if(del && ci===0){del=false;wi=(wi+1)%words.length;d=300}
    setTimeout(tick,d) };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) el.textContent = words[0]; else tick();
});

/* Counters */
const cio = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; const el=e.target, to=parseFloat(el.dataset.count), dec=(el.dataset.count.split('.')[1]||'').length, suf=el.dataset.suf||''; let t0=null;
  const step=ts=>{t0??=ts; const p=Math.min((ts-t0)/1400,1), v=to*(1-Math.pow(1-p,3)); el.textContent=v.toFixed(dec)+suf; if(p<1) requestAnimationFrame(step)}; requestAnimationFrame(step); cio.unobserve(el); }),{threshold:.5}) : null;
$$('[data-count]').forEach(el=> cio ? cio.observe(el) : el.textContent = el.dataset.count + (el.dataset.suf||''));

/* Hero bubbles */
$$('.bubbles').forEach(b=>{ for(let i=0;i<14;i++){ const s=document.createElement('span'), z=6+Math.random()*22; s.style.cssText=`width:${z}px;height:${z}px;left:${Math.random()*100}%;bottom:-20px;animation-duration:${7+Math.random()*8}s;animation-delay:${-Math.random()*10}s`; b.appendChild(s);} });

/* Review carousel */
$$('.rev-wrap').forEach(w=>{ const t=$('.rev-track',w); const go=d=>t.scrollBy({left:d*(t.firstElementChild?.offsetWidth+16||320),behavior:'smooth'});
  $('[data-prev]',w)?.addEventListener('click',()=>go(-1)); $('[data-next]',w)?.addEventListener('click',()=>go(1));
  t.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)}); });

/* Open / closed status + today's row */
const now = new Date(), day = now.getDay(), hr = now.getHours()+now.getMinutes()/60, [o,c] = HOURS[day];
$$('[data-open]').forEach(el=>{ const op = hr>=o && hr<c; el.textContent='Call for clinic timings'; el.classList.toggle('closed',!op); });
$$(`.hours tr[data-d="${day}"]`).forEach(r=>r.classList.add('today'));

/* Year */
$$('[data-year]').forEach(e=>e.textContent=now.getFullYear());

/* Booking widget */
const fmtT = h => { const H=Math.floor(h), m=h%1?'30':'00', ap=H>=12?'PM':'AM'; return `${(H%12)||12}:${m} ${ap}` };
function Booking(root, pre){
  const st = {svc: pre && SERVICES.includes(pre) ? pre : '', date:null, time:''};
  const days = [...Array(14)].map((_,i)=>{const d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()+i); return d});
  root.innerHTML = `
  <form novalidate>
    <div class="bk-step"><span class="lbl">1. Choose treatment</span><div class="chips" data-s></div></div>
    <div class="bk-step"><span class="lbl">2. Pick a date <em>(next 14 days)</em></span><div class="dates" data-d></div></div>
    <div class="bk-step"><span class="lbl">3. Preferred time</span><div class="slots" data-t></div></div>
    <div class="bk-step"><span class="lbl">4. Your details</span>
      <div class="two"><div class="field"><label for="${root.id}-n">Full name</label><input id="${root.id}-n" name="n" autocomplete="name" required placeholder="e.g. Rahul Sharma"></div>
      <div class="field"><label for="${root.id}-p">Mobile number</label><input id="${root.id}-p" name="p" type="tel" inputmode="numeric" autocomplete="tel" required placeholder="10-digit mobile"></div></div>
      <div class="field"><label for="${root.id}-m">Problem / message (optional)</label><textarea id="${root.id}-m" name="m" rows="2" placeholder="e.g. pain in lower left tooth since 3 days"></textarea></div>
    </div>
    <div class="bk-sum" data-sum></div><div class="err" data-err role="alert"></div>
    <button class="btn btn-wa" style="width:100%" type="submit">${icon('wa')} Confirm on WhatsApp</button>
    <p class="src" style="text-align:center;margin:10px 0 0">Prefer to talk? Call <a href="tel:+917014915508">+91 70149 15508</a></p>
  </form>`;
  const S=$('[data-s]',root), D=$('[data-d]',root), T=$('[data-t]',root), sum=$('[data-sum]',root), err=$('[data-err]',root);
  const draw = () => {
    S.innerHTML = SERVICES.map(s=>`<button type="button" class="chip${s===st.svc?' on':''}" data-v="${esc(s)}">${esc(s)}</button>`).join('');
    D.innerHTML = days.map((d,i)=>`<button type="button" class="date${st.date===i?' on':''}" data-i="${i}">${d.toLocaleDateString('en-IN',{weekday:'short'})}<b>${d.getDate()}</b>${d.toLocaleDateString('en-IN',{month:'short'})}</button>`).join('');
    if (st.date===null){ T.innerHTML='<p class="src" style="margin:0">Select a date to see time slots.</p>'; }
    else { const d=days[st.date], [a,b]=HOURS[d.getDay()], isToday=st.date===0, nh=new Date().getHours()+new Date().getMinutes()/60, sl=[];
      for(let h=a; h<b; h+=.5) sl.push(h);
      T.innerHTML = sl.map(h=>{const dis=isToday && h<=nh+.5, t=fmtT(h); return `<button type="button" class="chip${st.time===t?' on':''}" data-t="${t}"${dis?' disabled':''}>${t}</button>`}).join('');
      if (!sl.some(h=>!(isToday && h<=nh+.5))) T.innerHTML='<p class="src" style="margin:0">No slots left today — please pick another date.</p>'; }
    sum.textContent = `${st.svc||'Treatment not selected'} · ${st.date!==null?days[st.date].toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'}):'date not selected'}${st.time?' · '+st.time:''}`;
  };
  root.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||b.disabled) return;
    if(b.dataset.v){st.svc=b.dataset.v;draw()} else if(b.dataset.i){st.date=+b.dataset.i;st.time='';draw()} else if(b.dataset.t){st.time=b.dataset.t;draw()} });
  $('form',root).addEventListener('submit',e=>{ e.preventDefault(); const f=e.target, n=f.n.value.trim(), p=f.p.value.replace(/\D/g,'').slice(-10), m=f.m.value.trim();
    if(!st.svc) return err.textContent='Please choose a treatment.';
    if(st.date===null) return err.textContent='Please pick a date.';
    if(!st.time) return err.textContent='Please pick a time slot.';
    if(n.length<2) return err.textContent='Please enter your name.';
    if(!/^[6-9]\d{9}$/.test(p)) return err.textContent='Please enter a valid 10-digit mobile number.';
    err.textContent='';
    const d=days[st.date].toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    const msg=`*New Appointment Request – Dr Manoj Shah Dental Care*\n\n👤 Name: ${n}\n📞 Mobile: ${p}\n🦷 Treatment: ${st.svc}\n📅 Date: ${d}\n⏰ Time: ${st.time}${m?`\n📝 Note: ${m}`:''}\n\nPlease confirm my appointment. Thank you!`;
    const a=document.createElement('a'); a.href=wa(msg); a.target='_blank'; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove();
    root.innerHTML = `<div class="bk-done"><i>${icon('check')}</i><h3>Almost done, ${esc(n.split(' ')[0])}!</h3><p class="src">WhatsApp should open with your booking details filled in — just press <b>Send</b>. The clinic will confirm your slot.</p><div class="btns" style="justify-content:center"><a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${icon('wa')} Open WhatsApp again</a><a class="btn btn-o" href="tel:+917014915508">${icon('call')} Call clinic</a></div></div>`;
  });
  draw();
}
function icon(n){ const p={wa:'<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6 13.4 13.4 0 0 1-5.1-4.5c-.4-.5-1.2-1.7-1.2-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.4Z"/>',call:'<path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'}; return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${p[n]}</svg>` }

$$('.booking').forEach((b,i)=>{ b.id ||= 'bk'+i; Booking(b, b.dataset.svc) });

/* Bottom sheet booking from any page */
const sheet = $('#sheet');
const openSheet = svc => { if(!sheet) return; const b=$('.booking',sheet); b.dataset.svc=svc||''; Booking(b, svc); sheet.classList.add('open'); sheet.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; };
const closeSheet = () => { sheet.classList.remove('open'); sheet.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };
$$('[data-book]').forEach(b=>b.addEventListener('click',e=>{ e.preventDefault(); openSheet(b.dataset.book) }));
$$('#sheet .scrim, #sheet [data-close]').forEach(b=>b.addEventListener('click',closeSheet));
addEventListener('keydown',e=>{ if(e.key==='Escape'){ sheet?.classList.contains('open')&&closeSheet(); dr?.classList.remove('open'); } });

/* Installable app (PWA) */
if ('serviceWorker' in navigator && location.protocol==='https:') { try { navigator.serviceWorker.register('sw.js').catch(()=>{}) } catch(e){} }
}

/* Own service photos: assets/img/photos/<service-name>.jpg replaces the drawing */
document.querySelectorAll('img[src*="img/svc/"]').forEach(img=>{
  const url=img.getAttribute('src').replace('img/svc/','img/photos/').replace('.svg','.jpg');
  const p=new Image(); p.onload=()=>{img.src=url; img.style.objectFit='cover';}; p.src=url;
});
