'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// Rumus sama dengan lib/utils/calc.dart di aplikasi.
const Hitung={
  ml:(dosis,bb,kadar)=>dosis*bb/kadar,
  laju:(dosis,bb,kadar,jenis)=>jenis==='unit'?dosis*60/kadar:dosis*bb*(jenis==='menit'?60:1)/kadar,
  pbw:(tb,pria)=>(pria?50:45.5)+0.91*(tb-152.4)
};
if(typeof module!=='undefined')module.exports=Hitung;
if(typeof document!=='undefined'){
  // Navigasi ruangan di beranda
  const nav=$('.ruang[data-gulir]');
  if(nav&&'IntersectionObserver'in window){
    const l=new IntersectionObserver(e=>e.forEach(i=>{if(i.isIntersecting)$$('a',nav).forEach(a=>{const y=a.hash==='#'+i.target.id;a.classList.toggle('on',y);y?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -50% 0px'});
    $$('a',nav).forEach(a=>l.observe($(a.hash)));
  }
  // Klip Code Blue
  const v=$('#klip'),s=$('#suara');
  if(v&&s){
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{});
    s.addEventListener('click',()=>{v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play().catch(()=>{})}s.textContent=v.muted?'Dengar contoh suara':'Matikan suara'});
  }
  // RSI
  const r=$('#rsi');
  if(r){const f=()=>{const bb=+$('input',r).value;$('#bb').textContent=bb+' kg';$$('output[data-d]',r).forEach(o=>o.textContent=Hitung.ml(+o.dataset.d,bb,+o.dataset.c).toFixed(1)+' mL')};$('input',r).addEventListener('input',f);f()}
  // Syringe pump
  const p=$('#pompa');
  if(p){
    const o=$('#obat'),d=$('#dosis'),b=$('#berat'),h=$('#laju'),k=$('#ket'),a=$('#awas');
    const f=()=>{
      const x=o.selectedOptions[0].dataset,dosis=parseFloat(d.value.replace(',','.')),bb=+b.value,unit=x.j==='unit';
      const sah=dosis>0&&(unit||(bb>=30&&bb<=250)),L=sah?Hitung.laju(dosis,bb,+x.c,x.j):0;
      b.disabled=unit;$('#satuan').textContent=x.u;
      h.textContent=sah?L.toFixed(2)+' mL/jam':'–';
      k.textContent=sah?(unit?`${dosis} × 60 ÷ ${x.c}. Tidak memakai berat badan.`:`${dosis} × ${bb} ${x.j==='menit'?'× 60 ':''}÷ ${x.c}`):'Isi dosis dan berat badan dewasa, 30 sampai 250 kg.';
      a.hidden=!(sah&&dosis>+x.b);
    };
    o.addEventListener('change',()=>{d.value=o.selectedOptions[0].dataset.d;f()});[d,b].forEach(e=>e.addEventListener('input',f));f();
  }
  // Predicted body weight
  const t=$('#pbw');
  if(t){const f=()=>{const tb=+$('#tb').value,w=Hitung.pbw(tb,$('#pria').checked);$('#tbn').textContent=tb+' cm';$('#bbp').textContent=w.toFixed(1)+' kg';$$('output[data-v]',t).forEach(o=>o.textContent=Math.round(w*o.dataset.v)+' mL')};t.addEventListener('input',f);f()}
}
