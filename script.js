// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Typing Effect
(function(){
  const el = document.getElementById('typed');
  const texts = ['Web Developer'];
  let i=0,pos=0,forward=true;
  setInterval(()=>{
    const t=texts[i];
    pos+=forward?1:-1;
    if(pos===t.length) forward=false;
    if(pos===0){forward=true;i=(i+1)%texts.length;}
    el.textContent=t.slice(0,pos);
  },120);
})();

// Modal
const modal=document.getElementById('modal');
const modalBody=document.getElementById('modalBody');
document.querySelectorAll('.open').forEach(b=>{
  b.onclick=()=>{
    const d=JSON.parse(b.closest('.proj').getAttribute('data-proj'));
    modalBody.innerHTML=`<h2>${d.title}</h2><p class='muted'>${d.desc}</p><p><strong>Tech:</strong> ${d.tech.join(', ')}</p>`;
    modal.classList.add('open');
  }
});
document.getElementById('closeModal').onclick=()=>modal.classList.remove('open');
modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open');};

// Contact Demo
document.getElementById('sendBtn').onclick=function(){
  const n=cname.value.trim(), e=cemail.value.trim(), m=cmsg.value.trim();
  if(!n||!e||!m){cnote.textContent='fill up all the gap';return;}
  if(!e.includes('@')){cnote.textContent='Invalid Email';return;}
  cnote.textContent='Message Sent (Demo Form)';
}