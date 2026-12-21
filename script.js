/* StudyShelf configuration: replace these links with your real public account URLs. */
const CONFIG = {
  instagramUrl: "https://www.instagram.com/YOUR_INSTAGRAM_USERNAME/",
  telegramUrl: "https://t.me/YOUR_TELEGRAM_USERNAME"
};

/* Replace sample listings with resources you actually own or are licensed to distribute. */
const products = [
  {id:"c10-maths-revision",class:"10",subject:"Mathematics",type:"Revision sheets",title:"Maths Quick Revision Sheets",description:"Key concepts, formulas and a chapter-wise revision checklist.",language:"English",price:19,symbol:"∑"},
  {id:"c10-science-practice",class:"10",subject:"Science",type:"Question bank",title:"Science Practice Questions",description:"Topic-wise practice questions for focused revision.",language:"English",price:29,symbol:"✧"},
  {id:"c10-social-summary",class:"10",subject:"Social Science",type:"Short notes",title:"Social Science Short Notes",description:"Concise chapter summaries for quick review.",language:"Hindi",price:19,symbol:"文"},
  {id:"c11-physics-formula",class:"11",subject:"Physics",type:"Formula sheets",title:"Physics Formula Companion",description:"A structured formula reference for selected chapters.",language:"English",price:15,symbol:"ƒ"},
  {id:"c11-chemistry-revision",class:"11",subject:"Chemistry",type:"Revision sheets",title:"Chemistry Chapter Revision",description:"Important concepts and revision prompts, chapter by chapter.",language:"English",price:25,symbol:"⚗"},
  {id:"c11-maths-practice",class:"11",subject:"Mathematics",type:"Practice pack",title:"Maths Practice Pack",description:"A focused set of original practice problems with solutions.",language:"Hindi",price:35,symbol:"π"}
];
let selectedClass = "All";
let cart = [];
const $ = s => document.querySelector(s);
const grid = $("#productGrid");
const money = n => "₹" + n;

function renderProducts(){
  const q = $("#searchInput").value.trim().toLowerCase();
  const filtered = products.filter(p => (selectedClass==="All" || p.class===selectedClass) &&
    [p.title,p.subject,p.type,p.description,p.language].join(" ").toLowerCase().includes(q));
  grid.innerHTML = filtered.map(p => `<article class="product-card">
    <div class="product-visual"><span class="class-tag">CLASS ${p.class}</span><span class="product-symbol">${p.symbol}</span></div>
    <div class="product-info"><span class="product-type">${p.subject} · ${p.type}</span><h3>${p.title}</h3>
    <p>${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span>
    <button class="add-button" data-add="${p.id}">＋ Add to enquiry</button></div></div></article>`).join("");
  $("#resultCount").textContent = `${filtered.length} RESOURCE${filtered.length===1?"":"S"}`;
  $("#emptyState").hidden = filtered.length !== 0;
}
function renderCart(){
  $("#cartCount").textContent = cart.length;
  $("#cartItems").innerHTML = cart.length ? cart.map(id => {
    const p=products.find(x=>x.id===id);
    return `<div class="cart-row"><div><b>${p.title}</b><small>Class ${p.class} · ${p.subject} · ${p.language}</small></div><div><b>${money(p.price)}</b><br><button class="remove-item" data-remove="${id}">Remove</button></div></div>`;
  }).join("") : '<p class="cart-empty">Your list is empty. Add a resource to get started.</p>';
  $("#cartTotal").textContent = money(cart.reduce((sum,id)=>sum+products.find(p=>p.id===id).price,0));
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");$("#drawerBackdrop").hidden=false; }
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true");$("#drawerBackdrop").hidden=true; }
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800);}
function makeMessage(){
  const lines=cart.map(id=>{const p=products.find(x=>x.id===id);return `• ${p.title} (Class ${p.class}, ${p.language}) — ${money(p.price)}`;});
  return `Hello StudyShelf! I'd like to enquire about these resources:\n${lines.join("\n")}\n\nPlease confirm availability, final price and delivery details.`;
}
grid.addEventListener("click",e=>{
  const b=e.target.closest("[data-add]");if(!b)return;
  if(!cart.includes(b.dataset.add)){cart.push(b.dataset.add);renderCart();toast("Added to your enquiry list");}else toast("Already in your list");
});
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>x!==b.dataset.remove);renderCart();});
$("#searchInput").addEventListener("input",renderProducts);
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{selectedClass=b.dataset.class;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();}));
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#clearCart").addEventListener("click",()=>{cart=[];renderCart();});
$("#sendEnquiry").addEventListener("click",()=>{
  if(!cart.length){toast("Add a resource first");return;}
  if(CONFIG.instagramUrl.includes("YOUR_INSTAGRAM_USERNAME")){toast("Set your Instagram username in script.js first");return;}
  window.open(CONFIG.instagramUrl,"_blank","noopener");
  const msg=makeMessage();
  if(navigator.clipboard?.writeText) navigator.clipboard.writeText(msg).then(()=>toast("Enquiry copied. Paste it into Instagram DM.")).catch(()=>toast("Please copy your enquiry details manually."));
  else toast("Please mention the selected resources in your DM.");
});
$("#helpLink").href=CONFIG.instagramUrl;$("#instagramLink").href=CONFIG.instagramUrl;$("#telegramLink").href=CONFIG.telegramUrl;
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
