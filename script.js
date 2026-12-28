const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const menuToggle = $("#menuToggle");
menuToggle.addEventListener("click", () => $("#nav").classList.toggle("show"));
$$('#nav a').forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("show")));

const startDate = new Date("2025-08-15T00:00:00");
function updateCounter(){
  const diff = Math.max(0, Date.now() - startDate.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  $("#days").textContent = days.toLocaleString();
  $("#hours").textContent = String(hours).padStart(2,"0");
  $("#minutes").textContent = String(minutes).padStart(2,"0");
  $("#seconds").textContent = String(seconds).padStart(2,"0");
}
updateCounter(); setInterval(updateCounter,1000);

const openLetter = $("#openLetter");
const letterCard = $("#letterCard");
openLetter.addEventListener("click", () => {
  const opened = openLetter.classList.toggle("open");
  letterCard.classList.toggle("open", opened);
  letterCard.setAttribute("aria-hidden", String(!opened));
  openLetter.querySelector(".envelope-hint").textContent = opened ? "your letter is open" : "tap to open";
  if(opened) setTimeout(() => letterCard.scrollIntoView({behavior:"smooth",block:"center"}),250);
});

const galleryItems = [
  {src:"assets/images/01-kia-soft-moment.jpg",caption:"A little moment of you"},
  {src:"assets/images/02-kia-smile.jpg",caption:"One of my favourite faces"},
  {src:"assets/images/03-kia-playful.jpg",caption:"That beautiful smile"},
  {src:"assets/images/04-kia-throwback.jpg",caption:"A memory to keep"},
  {src:"assets/images/05-outdoor-memory.jpg",caption:"A day worth remembering"},
  {src:"assets/images/06-kia-mirror.jpg",caption:"Just being you"},
  {src:"assets/images/07-kia-candid.jpg",caption:"A quiet little moment"},
  {src:"assets/images/08-us-selfie.jpg",caption:"Us, in our own little world"},
  {src:"assets/images/09-jay-profile.jpg",caption:"A little piece of me"},
  {src:"assets/images/10-our-bracelets.jpg",caption:"Her King. His Queen."},
  {src:"assets/images/11-kia-sunshine.jpg",caption:"Sunshine in a photograph"},
  {src:"assets/images/12-close-together.jpg",caption:"Closer than words"},
  {src:"assets/images/13-special-evening.jpg",caption:"One of our special evenings"},
  {src:"assets/images/14-another-hug.jpg",caption:"A moment I wish I could pause"},
  {src:"assets/images/17-kia-selfie.jpg",caption:"Beautiful, as always"},
  {src:"assets/images/18-jay-throwback.jpg",caption:"Another memory of me"}
];
const gallery = $("#gallery");
galleryItems.forEach((item,i) => {
  const button = document.createElement("button");
  button.className = "gallery-item reveal";
  button.innerHTML = `<img src="${item.src}" alt="Memory ${i+1}" loading="lazy"><span>${item.caption}</span>`;
  button.addEventListener("click", () => {
    $("#lightboxImg").src = item.src;
    $("#lightboxImg").alt = item.caption;
    $("#lightboxCaption").textContent = item.caption;
    $("#lightbox").classList.add("open");
    $("#lightbox").setAttribute("aria-hidden","false");
  });
  gallery.appendChild(button);
});
function closeLightbox(){ $("#lightbox").classList.remove("open"); $("#lightbox").setAttribute("aria-hidden","true"); }
$("#closeLightbox").addEventListener("click",closeLightbox);
$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLightbox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});

const reasons = [
  "I love the way you can make an ordinary moment feel special.",
  "I love your smile, especially when you don't realise how beautiful it is.",
  "I love that the girl I once couldn't stand became someone I never want to stop knowing.",
  "I love the memories we've made and the ones we still get to make.",
  "I love your little expressions, your laugh, and the things that make you you.",
  "I love that there's always something new to learn about you.",
  "I love having someone to share the little details of my day with.",
  "I love you for who you are, not just for what you do for me."
];
let reasonIndex = 0;
$("#reasonBtn").addEventListener("click",()=>{
  $("#reasonText").textContent = reasons[reasonIndex++ % reasons.length];
});
const hugs = ["Imagine me wrapping my arms around you and holding you close for a little while. ❤️","A long hug, a forehead kiss, and a reminder that you're special to me.","If I were there, I'd pull you close and refuse to let go too quickly."];
let hugIndex=0;
$("#hugBtn").addEventListener("click",()=>{$("#hugText").textContent=hugs[hugIndex++%hugs.length]});
const smiles = ["Don't forget to be kind to yourself today, beautiful.","You deserve soft days, happy moments, and reasons to smile.","Somewhere, someone is smiling because you exist. It's me. ❤️"];
let smileIndex=0;
$("#smileBtn").addEventListener("click",()=>{$("#smileText").textContent=smiles[smileIndex++%smiles.length]});

const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));

const canvas=$("#stars"),ctx=canvas.getContext("2d");let stars=[];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:100},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.4+.3,a:Math.random()*.7+.15,s:Math.random()*.012+.003}))}
function twinkle(){ctx.clearRect(0,0,innerWidth,innerHeight);stars.forEach(s=>{s.a+=s.s;if(s.a>.9||s.a<.12)s.s*=-1;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,220,240,${s.a})`;ctx.fill()});requestAnimationFrame(twinkle)}
addEventListener("resize",resize);resize();twinkle();

// A small constellation of personal notes. Tap a star to reveal its message.
$$(".constellation-star").forEach(star => {
  star.addEventListener("click", () => {
    $$(".constellation-star").forEach(s => s.classList.remove("chosen"));
    star.classList.add("chosen");
    $("#starNote").innerHTML = `<span>♡</span><p>${star.dataset.note}</p>`;
  });
});
