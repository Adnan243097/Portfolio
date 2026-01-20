// Year
document.getElementById("year").textContent=new Date().getFullYear();

// Typing effect
const roles=["Web Developer","CSE Student","Problem Solver"];
let i=0,j=0,typed=document.getElementById("typed");
setInterval(()=>{typed.textContent=roles[i].slice(0,j++);if(j>roles[i].length){j=0;i=(i+1)%roles.length}},140);

// Scroll animations + shine
const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.opacity='1';
      entry.target.style.transform='translateY(0)';
      entry.target.style.boxShadow='0 8px 20px rgba(255,255,255,0.15)';
    }
  });
},{threshold:0.2});
document.querySelectorAll('.card, .glass-card, .hero-text, .header').forEach(el=>observer.observe(el));

// Dark / Light Mode
const toggle=document.getElementById("themeToggle");
if(toggle){
  const icon=toggle.querySelector("i");
  if(localStorage.getItem("theme")==="light"){document.body.classList.add("light");icon.className="fas fa-sun"}
  toggle.onclick=()=>{
    document.body.classList.toggle("light");
    const isLight=document.body.classList.contains("light");
    icon.className=isLight?"fas fa-sun":"fas fa-moon";
    localStorage.setItem("theme",isLight?"light":"dark");
  };
}

// Project 3D tilt
document.querySelectorAll('.project-card .card-inner').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const rect=card.getBoundingClientRect();
    const x=e.clientX-rect.left;
    const y=e.clientY-rect.top;
    const cx=rect.width/2;
    const cy=rect.height/2;
    const dx=(x-cx)/cx;
    const dy=(y-cy)/cy;
    card.style.transform=`rotateY(${dx*10}deg) rotateX(${-dy*10}deg) scale(1.05)`;
  });
  card.addEventListener('mouseleave', ()=>card.style.transform='rotateY(0deg) rotateX(0deg) scale(1)');
});

// Contact Form → Google Sheet
document.getElementById("contactForm").onsubmit=async e=>{
  e.preventDefault();
  const form=e.target,status=document.getElementById("formStatus");
  status.textContent="Sending...";
  const data={name:form.name.value,email:form.email.value,message:form.message.value};
  try{
    const response=await fetch("YOUR_WEB_APP_URL",{method:"POST",body:JSON.stringify(data),headers:{"Content-Type":"application/json"}});
    const result=await response.json();
    if(result.result==="success"){status.textContent="Message Sent 🎉";form.reset()}
    else{status.textContent="Something went wrong!"}
  }catch(err){status.textContent="Error sending message!";console.error(err);}
};

// Particle + gradient animation
const canvas=document.getElementById('particles');
const ctx=canvas.getContext('2d');
let particlesArray=[];
canvas.width=window.innerWidth;canvas.height=window.innerHeight;

class Particle{
  constructor(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.size=Math.random()*3+1;this.speedX=Math.random()*1-0.5;this.speedY=Math.random()*1-0.5}
  update(){this.x+=this.speedX;this.y+=this.speedY;if(this.x>canvas.width)this.x=0;if(this.x<0)this.x=canvas.width;if(this.y>canvas.height)this.y=0;if(this.y<0)this.y=canvas.height}
  draw(){ctx.fillStyle='rgba(255,255,255,0.3)';ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill()}
}
function initParticles(){particlesArray=[];for(let i=0;i<120;i++)particlesArray.push(new Particle())}
function animateParticles(){ctx.clearRect(0,0,canvas.width,canvas.height);particlesArray.forEach(p=>{p.update();p.draw()});requestAnimationFrame(animateParticles)}
initParticles();animateParticles();
window.addEventListener('resize',()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight;initParticles()});

// Hero image parallax
document.addEventListener('mousemove', e=>{
  const img=document.getElementById('profilePic');
  const x=(e.clientX-window.innerWidth/2)/50;
  const y=(e.clientY-window.innerHeight/2)/50;
  img.style.transform=`translate(${x}px,${y}px)`;
});