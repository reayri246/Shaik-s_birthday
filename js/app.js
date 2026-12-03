const DEFAULTS = {
  intro: "And then there's you, Shaik Mastan. You make ordinary moments feel special, little things feel meaningful, and every day a little brighter. I hope today gives you even a fraction of the happiness you bring into my life.",
  letter: "On your birthday, I just want you to know how much you mean to me. You deserve a life filled with laughter that never ends, dreams that come true, and people who remind you every day how wonderful you are.\n\nMay this new chapter bring you courage for every dream, peace in every difficult moment, and countless reasons to smile. Never forget how loved, valued, and special you are.\n\nHere's to more memories, more laughter, and all the beautiful moments still waiting for us.",
  surprise: "No matter how many birthdays come and go, I'll always be grateful that the world gave me you. Happy Birthday, Shaik Mastan. You are loved more than words can say."
};
const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } };
function migrateStorageKey(oldKey,newKey){const value=localStorage.getItem(newKey);if(value===null){const legacy=localStorage.getItem(oldKey);if(legacy!==null)localStorage.setItem(newKey,legacy);}}
["Content","Gallery","Music","AdminHash"].forEach(suffix=>migrateStorageKey(`kashish${suffix}`,`shaikMastan${suffix}`));
const content = read("shaikMastanContent", DEFAULTS);
document.getElementById("introMessage").textContent = content.intro || DEFAULTS.intro;
document.getElementById("loveLetter").innerHTML = (content.letter || DEFAULTS.letter).split(/\n\s*\n/).map(p => `<p>${escapeHTML(p).replace(/\n/g,"<br>")}</p>`).join("");
document.getElementById("surpriseText").textContent = content.surprise || DEFAULTS.surprise;
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const galleryElement = document.getElementById("galleryGrid");
const gallery = read("shaikMastanGallery", []);
if (gallery.length) galleryElement.innerHTML = gallery.map(item => `<div class="memory-card"><img class="memory-photo" src="${item.data}" alt="A special memory" role="button" tabindex="0" aria-label="Open memory photo"></div>`).join("");
const photoLightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const photoCounter = document.getElementById("photoCounter");
let currentPhotoIndex = 0;
function showPhoto(index){
  const photos = [...galleryElement.querySelectorAll(".memory-photo")];
  if (!photos.length) return;
  currentPhotoIndex = (index + photos.length) % photos.length;
  lightboxImage.src = photos[currentPhotoIndex].src;
  lightboxImage.alt = `Memory ${currentPhotoIndex + 1}`;
  photoCounter.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;
  if (!photoLightbox.open) photoLightbox.showModal();
}
galleryElement.addEventListener("click",event=>{
  const image = event.target.closest(".memory-photo");
  if (image) showPhoto([...galleryElement.querySelectorAll(".memory-photo")].indexOf(image));
});
galleryElement.addEventListener("keydown",event=>{
  const image = event.target.closest(".memory-photo");
  if (image && (event.key === "Enter" || event.key === " ")){
    event.preventDefault();
    showPhoto([...galleryElement.querySelectorAll(".memory-photo")].indexOf(image));
  }
});
document.getElementById("closePhoto").addEventListener("click",()=>photoLightbox.close());
document.getElementById("previousPhoto").addEventListener("click",()=>showPhoto(currentPhotoIndex - 1));
document.getElementById("nextPhoto").addEventListener("click",()=>showPhoto(currentPhotoIndex + 1));
photoLightbox.addEventListener("click",event=>{if(event.target===photoLightbox)photoLightbox.close();});
document.addEventListener("keydown",event=>{
  if (!photoLightbox.open) return;
  if (event.key === "ArrowLeft") showPhoto(currentPhotoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhotoIndex + 1);
});
const revealObserver = new IntersectionObserver(entries => entries.forEach(e => {if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
document.getElementById("surpriseBtn").addEventListener("click",event=>{
  const box=document.getElementById("surpriseMessage");
  box.hidden=false;
  box.scrollIntoView({behavior:"smooth",block:"center"});
  event.currentTarget.textContent="A message, just for you ♥";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const burst=document.createElement("div");
  burst.className="celebration-burst";
  burst.setAttribute("aria-hidden","true");
  const symbols=["♥","✦","•","♥","✧"];
  const originX=event.clientX||window.innerWidth/2;
  const originY=event.clientY||window.innerHeight/2;
  for(let i=0;i<24;i++){
    const piece=document.createElement("span");
    piece.className="celebration-piece";
    piece.textContent=symbols[i%symbols.length];
    piece.style.left=`${originX}px`;
    piece.style.top=`${originY}px`;
    piece.style.setProperty("--x",`${(Math.random()-.5)*440}px`);
    piece.style.setProperty("--y",`${(Math.random()-.75)*420}px`);
    piece.style.setProperty("--rotation",`${Math.random()*540-270}deg`);
    burst.appendChild(piece);
  }
  burst.addEventListener("animationend",event=>{if(event.target===burst)burst.remove();});
  document.body.appendChild(burst);
});
const sparkleLayer=document.querySelector(".sparkle-layer");
for(let i=0;i<34;i++){const s=document.createElement("i");s.className="sparkle";s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.animationDelay=Math.random()*3+"s";sparkleLayer.appendChild(s);}
const audio=document.getElementById("backgroundMusic"),musicButton=document.getElementById("musicToggle");
const savedMusic=read("shaikMastanMusic",null);
function updateMusicButton(label,ariaLabel){musicButton.innerHTML=`♫ <span>${label}</span>`;musicButton.setAttribute("aria-label",ariaLabel);}
async function playMusic(){try{await audio.play();updateMusicButton("Pause","Pause music");}catch(error){if(error.name==="NotAllowedError")updateMusicButton("Tap to play","Play music");else updateMusicButton("Music unavailable","Music unavailable");}}
if(savedMusic){audio.src=savedMusic;playMusic();}
musicButton.addEventListener("click",async()=>{if(!savedMusic){updateMusicButton("Add music in admin","No music uploaded");return;}if(audio.paused){await playMusic();}else{audio.pause();updateMusicButton("Music","Play music");}});
