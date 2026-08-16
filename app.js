const categories=[
["🏥","Hospitals","hospital"],["🎓","Schools","school"],["🍽️","Restaurants","restaurant"],["🏨","Hotels","hotel"],
["🏦","Banks & ATMs","bank"],["💊","Pharmacies","pharmacy"],["🔧","Repair Services","repair"],["📶","Internet","internet"]
];
const businesses=[
{name:"City Care Hospital",type:"hospital",city:"Kathmandu",rating:4.8,icon:"🏥",premium:true,phone:"01-4000000"},
{name:"Himalayan View Hotel",type:"hotel",city:"Pokhara",rating:4.7,icon:"🏨",premium:true,phone:"061-400000"},
{name:"Everest Family Restaurant",type:"restaurant",city:"Kathmandu",rating:4.6,icon:"🍽️",premium:false,phone:"9800000000"},
{name:"Bright Future School",type:"school",city:"Siraha",rating:4.8,icon:"🎓",premium:true,phone:"9800000001"},
{name:"Nepal Pharmacy",type:"pharmacy",city:"Birgunj",rating:4.5,icon:"💊",premium:false,phone:"9800000002"},
{name:"Smart Repair Center",type:"repair",city:"Biratnagar",rating:4.4,icon:"🔧",premium:false,phone:"9800000003"},
{name:"National Bank ATM",type:"bank",city:"Kathmandu",rating:4.3,icon:"🏦",premium:false,phone:"1660000000"},
{name:"FastNet Internet",type:"internet",city:"Pokhara",rating:4.5,icon:"📶",premium:false,phone:"9800000004"}
];
const $=s=>document.querySelector(s);
function renderCategories(){ $("#categoryGrid").innerHTML=categories.map(c=>`<div class="category" data-cat="${c[2]}"><div class="emoji">${c[0]}</div><b>${c[1]}</b></div>`).join("");document.querySelectorAll(".category").forEach(x=>x.onclick=()=>filter(x.dataset.cat))}
function render(list=businesses){let sort=$("#sortSelect").value;if(sort==="rating")list=[...list].sort((a,b)=>b.rating-a.rating);else list=[...list].sort((a,b)=>a.name.localeCompare(b.name));$("#businessGrid").innerHTML=list.map(b=>`<article class="business"><div class="business-top"><span class="biz-icon">${b.icon}</span>${b.premium?'<span class="premium">💎 FEATURED</span>':''}</div><h3>${b.name}</h3><div class="muted">${b.city} • ${b.type}</div><p class="rating">★ ${b.rating} <span class="muted">• Open today</span></p><div class="actions"><button onclick="details('${b.name}')">View details</button><button class="primary" onclick="callBiz('${b.phone}')">📞 Call</button></div></article>`).join("");$("#resultCount").textContent=`${list.length} results`}
function filter(type){let city=$("#citySelect").value;let q=$("#searchInput").value.toLowerCase();let list=businesses.filter(b=>(type==="all"||b.type===type)&&(city==="all"||b.city===city)&&(!q||b.name.toLowerCase().includes(q)||b.type.includes(q)||b.city.toLowerCase().includes(q)));render(list);location.hash="featured"}
function details(name){let b=businesses.find(x=>x.name===name);openModal(`<h2>${b.icon} ${b.name}</h2><p class="muted">${b.city} • ${b.type}</p><p class="rating">★ ${b.rating} / 5</p><p>📍 ${b.city}, Nepal<br>🕐 Open today<br>📞 ${b.phone}</p><button class="btn" onclick="callBiz('${b.phone}')">Call business</button>`)}
function callBiz(p){location.href="tel:"+p}
function openModal(html){$("#modalContent").innerHTML=html;$("#modal").classList.remove("hidden")}
function addBusiness(){openModal(`<h2>Add Your Business</h2><p class="muted">Demo form — connect Firebase/Supabase later for real submissions.</p><label>Business name</label><input placeholder="Business name"><label>Category</label><select><option>Hospital</option><option>Restaurant</option><option>School</option><option>Hotel</option><option>Other</option></select><label>City</label><input placeholder="City"><label>Phone</label><input placeholder="Phone number"><button class="btn full" onclick="alert('Demo submitted! Connect a database to save listings.')">Submit Listing</button>`)}
$("#searchBtn").onclick=()=>filter("all");$("#sortSelect").onchange=()=>filter("all");$("#addBtn").onclick=addBusiness;$("#authBtn").onclick=()=>location.href="login.html";$(".close").onclick=()=>$("#modal").classList.add("hidden");$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.add("hidden")};
document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{$("#searchInput").value=b.dataset.q;filter("all")});
$("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");localStorage.theme=document.body.classList.contains("dark")?"dark":"light"};if(localStorage.theme==="dark")document.body.classList.add("dark");
$("#nearBtn").onclick=()=>{if(!navigator.geolocation)return alert("Location is not supported.");navigator.geolocation.getCurrentPosition(()=>alert("Location permission granted. Live nearby search can be connected to Maps/Places API."),()=>alert("Please allow location access."))};
renderCategories();render();