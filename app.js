const titles=[
 {id:1,title:"Neon Horizon",type:"Movie",year:2026,genre:"Sci-Fi",rating:"8.4",description:"A sample science-fiction title card for the WINTOX HUB design preview. Replace this with verified metadata and authorized viewing options.",color:"#14556b",symbol:"✦"},
 {id:2,title:"The Last Signal",type:"Web Series",year:2025,genre:"Thriller",rating:"8.1",description:"A sample thriller series entry. Add seasons, episodes and authorized links when the content database is connected.",color:"#55304b",symbol:"⌁"},
 {id:3,title:"Golden Divide",type:"Movie",year:2024,genre:"Drama",rating:"7.9",description:"A sample drama entry demonstrating the title detail layout and metadata presentation.",color:"#73512b",symbol:"◈"},
 {id:4,title:"Velocity",type:"Movie",year:2026,genre:"Action",rating:"8.6",description:"A sample action title for the starter catalogue. Replace sample data with licensed or public-domain content.",color:"#713b2e",symbol:"⚡"},
 {id:5,title:"Blue Meridian",type:"Web Series",year:2025,genre:"Sci-Fi",rating:"8.2",description:"A sample series entry. The production version can support seasons and episode-wise pages.",color:"#244b73",symbol:"◎"},
 {id:6,title:"Silent Room",type:"Movie",year:2023,genre:"Thriller",rating:"7.7",description:"A sample thriller title card. Add your own synopsis, cast, artwork and approved links.",color:"#35465d",symbol:"◌"},
 {id:7,title:"Afterlight",type:"Movie",year:2024,genre:"Drama",rating:"8.0",description:"A sample catalogue item for visual testing. No actual movie stream is included.",color:"#68502e",symbol:"✧"},
 {id:8,title:"Iron Pulse",type:"Web Series",year:2026,genre:"Action",rating:"8.3",description:"A sample action series. Connect a database to manage episode lists and publishing.",color:"#365b4b",symbol:"⬡"}
];
let activeFilter="All";
const catalog=document.querySelector("#catalog");
function render(){const q=document.querySelector("#searchInput").value.toLowerCase();const list=titles.filter(t=>(activeFilter==="All"||t.genre===activeFilter)&&(`${t.title} ${t.genre} ${t.type} ${t.year}`).toLowerCase().includes(q));catalog.innerHTML=list.map(t=>`<article class="movie-card" data-id="${t.id}"><div class="movie-art" style="--c1:${t.color}"><span class="art-symbol">${t.symbol}</span><strong class="art-title">${t.title}</strong></div><div class="movie-info"><strong>${t.title}</strong><small>★ ${t.rating}</small></div><div class="movie-sub">${t.year} · ${t.type} · ${t.genre}</div></article>`).join("")||'<p class="movie-sub">No titles found. Try another search or category.</p>';document.querySelector("#adminCount").textContent=titles.length;}
function openDetail(id){const t=titles.find(x=>x.id===Number(id));if(!t)return;document.querySelector("#detailArt").textContent=t.symbol;document.querySelector("#detailArt").style.background=`linear-gradient(145deg,${t.color},#101a30)`;document.querySelector("#detailTitle").textContent=t.title;document.querySelector("#detailType").textContent=t.type.toUpperCase();document.querySelector("#detailMeta").textContent=`${t.year} · ${t.genre} · ★ ${t.rating}`;document.querySelector("#detailDescription").textContent=t.description;document.querySelector("#watchButton").onclick=()=>alert("Watch links will be enabled after authorized media sources are added.");document.querySelector("#downloadButton").onclick=()=>alert("Authorized download links will be added through the content database.");document.querySelector("#detailModal").classList.add("open");}
catalog.addEventListener("click",e=>{const card=e.target.closest(".movie-card");if(card)openDetail(card.dataset.id)});document.querySelector("#searchInput").addEventListener("input",render);
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()}));
document.querySelectorAll(".genre-grid button").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));render();document.querySelector("#movies").scrollIntoView()}));
document.querySelector("#adminOpen").addEventListener("click",()=>document.querySelector("#adminModal").classList.add("open"));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest(".modal").classList.remove("open")));
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("open")}));
const menuButton=document.querySelector("#menuButton");
const nav=document.querySelector(".nav");
menuButton.setAttribute("aria-expanded","false");
menuButton.addEventListener("click",()=>{
  const open=nav.classList.toggle("nav-open");
  menuButton.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("nav-open");
  menuButton.setAttribute("aria-expanded","false");
}));
document.querySelector("#year").textContent=new Date().getFullYear();render();
