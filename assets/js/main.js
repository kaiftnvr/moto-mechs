const IMG={NIGHT:"assets/images/studio-night.jpg",JAG:"assets/images/sedan-at-studio.jpg",WALL:"assets/images/services-wall.jpg",GATE:"assets/images/entrance-bay.jpg"};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mapsUrl="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CONFIG.mapsQuery);
$("#dir").href=mapsUrl;$("#fm").href=mapsUrl;
if(CONFIG.phone)$("#ph").textContent=CONFIG.phone;if(CONFIG.hours)$("#hr").textContent=CONFIG.hours;

/* loader: leave as soon as ready */
const t0=performance.now();
function hide(){const w=Math.max(0,700-(performance.now()-t0));setTimeout(()=>$("#loader").classList.add("done"),w)}
document.readyState==="complete"?hide():addEventListener("load",hide);setTimeout(hide,3000);

/* nav */
const hd=$("#hd"),bg=$("#bg"),nv=$("#nv");
addEventListener("scroll",()=>hd.classList.toggle("sc",scrollY>30),{passive:true});
bg.onclick=()=>{const o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Close menu":"Open menu");document.body.style.overflow=o?"hidden":""};
$$("nav a").forEach(a=>a.addEventListener("click",()=>{if(nv.classList.contains("open"))bg.click()}));

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.12});
$$(".rv").forEach(e=>io.observe(e));

/* whatsapp */
function wa(msg){
 const text=encodeURIComponent(msg);
 if(CONFIG.whatsapp){window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+text,"_blank","noopener");return true}
 return false}
function pick(svc){$("#s").value=svc;location.hash="#book"}

/* services */
const sg=$("#sg"),sel=$("#s");
sel.innerHTML='<option value="">Choose a service</option>';
CONFIG.services.forEach((s,i)=>{
 const el=document.createElement("article");el.className="sv rv"+(s.on?"":" off");
 el.innerHTML=`<div class="n">0${i+1}</div><h3>${s.t}</h3><p>${s.d}</p><div class="more">${s.m}</div><div class="row"><button class="lm" aria-expanded="false">Learn more</button><a class="btn" href="#book" style="min-height:42px;padding:0 18px">Enquire now</a></div>`;
 $(".lm",el).onclick=e=>{const o=el.classList.toggle("o");e.target.setAttribute("aria-expanded",o);e.target.textContent=o?"Show less":"Learn more"};
 $(".btn",el).onclick=()=>{sel.value=s.t};
 sg.appendChild(el);io.observe(el);
 if(s.on){const o=document.createElement("option");o.textContent=o.value=s.t;sel.appendChild(o)}
});
$$("[data-svc]").forEach(a=>a.addEventListener("click",()=>{sel.value=a.dataset.svc}));

/* compare slider */
const cmp=$("#cmp");$("#cr").addEventListener("input",e=>cmp.style.setProperty("--p",e.target.value+"%"));

/* gallery */
const gal=$("#gal");
const art=(i,l)=>`<img src="${IMG[CONFIG.gallery[i][2]]}" alt="${l}" loading="lazy">`;
CONFIG.gallery.forEach(([c,l],i)=>{const b=document.createElement("button");b.className="gi";b.dataset.c=c;b.dataset.i=i;b.setAttribute("aria-label","Open "+l);b.innerHTML=art(i,l)+`<span>${l}</span>`;gal.appendChild(b)});
$$(".fl button").forEach(b=>b.onclick=()=>{$$(".fl button").forEach(x=>x.setAttribute("aria-pressed",x===b));$$(".gi").forEach(g=>g.classList.toggle("h",b.dataset.f!=="all"&&g.dataset.c!==b.dataset.f))});
const lb=$("#lb");let cur=0;
const vis=()=>$$(".gi:not(.h)");
function show(n){const v=vis();cur=(n+v.length)%v.length;const g=v[cur],i=+g.dataset.i;$("#lbb").innerHTML=art(i,CONFIG.gallery[i][1]);$("#lbc").textContent=CONFIG.gallery[i][1]+" · "+(cur+1)+"/"+v.length}
gal.addEventListener("click",e=>{const g=e.target.closest(".gi");if(!g)return;show(vis().indexOf(g));lb.classList.add("on");$(".x",lb).focus()});
$(".x",lb).onclick=()=>lb.classList.remove("on");$(".p",lb).onclick=()=>show(cur-1);$(".nx",lb).onclick=()=>show(cur+1);
lb.addEventListener("click",e=>{if(e.target===lb)lb.classList.remove("on")});
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")lb.classList.remove("on");if(e.key==="ArrowRight")show(cur+1);if(e.key==="ArrowLeft")show(cur-1)});
let sx=0;lb.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});

/* form */
const f=$("#f");$("#d").min=new Date().toISOString().slice(0,10);
function err(id,m){const fd=$("#"+id).closest(".fd");fd.classList.toggle("bad",!!m);$(".er",fd).textContent=m||"";return !m}
f.addEventListener("submit",e=>{e.preventDefault();
 const v=id=>$("#"+id).value.trim();
 const r=[err("n",v("n").length<2?"Please enter your name.":""),
  err("m",/^(\+?91)?[6-9]\d{9}$/.test(v("m").replace(/[\s-]/g,""))?"":"Enter a valid 10-digit Indian mobile number."),
  err("v",v("v").length<2?"Tell us your vehicle brand and model.":""),
  err("s",v("s")?"":"Choose a service."),
  err("d",v("d")?"":"Pick a preferred date."),
  err("t",v("t")?"":"Pick a preferred time.")];
 if(r.includes(false)){$(".bad input,.bad select",f).focus();return}
 const msg=`Hello MotoMechs, I'd like to enquire.\nName: ${v("n")}\nMobile: ${v("m")}\nVehicle: ${v("v")}\nService: ${v("s")}\nDate: ${v("d")}\nTime: ${v("t")}\nMessage: ${v("g")||"-"}`;
 const ok=$("#ok");ok.style.display="block";
 if(wa(msg)){ok.innerHTML="<strong>WhatsApp opened with your enquiry.</strong><p class='mu'>Press send in WhatsApp to deliver it. We'll confirm your slot there.</p>"}
 else{ok.innerHTML="<strong>Enquiry not sent yet.</strong><p class='mu'>The studio's WhatsApp number isn't set up on this demo, so nothing was delivered. Your enquiry text is ready below.</p><pre>"+msg.replace(/</g,"&lt;")+"</pre><button class='btn ghost' id='cpy' type='button'>Copy enquiry</button>";
  $("#cpy").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(msg).then(()=>$("#cpy").textContent="Copied")}}
 ok.focus();ok.scrollIntoView({block:"center",behavior:"smooth"})});

/* floating button */
$("#wa").onclick=()=>{if(!wa("Hello MotoMechs, I'd like to know more about your services.")){sel.value=sel.value;location.hash="#book";const ok=$("#ok");ok.style.display="block";ok.innerHTML="<strong>WhatsApp isn't connected yet.</strong><p class='mu'>Add the business number in CONFIG.whatsapp. Until then, use the form above.</p>"}};
