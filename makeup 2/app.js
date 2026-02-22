const COP = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

const PRODUCTS = [
  { id:"a1", name:"Labial Satin Luxe", cat:"labios", price: 41900, rating:4.7, tone:"Cherry", desc:"Satin suave con color pro y sensación cómoda.", img:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=70" },
  { id:"a2", name:"Tinta Lip Stain", cat:"labios", price: 33900, rating:4.5, tone:"Wine", desc:"Tinta ligera que se fija sin resecar.", img:"https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=1200&q=70" },

  { id:"a3", name:"Base Natural Skin", cat:"rostro", price: 78900, rating:4.8, tone:"Warm Beige", desc:"Acabado natural, cobertura construible y blur suave.", img:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=70" },
  { id:"a4", name:"Rubor Soft Cream", cat:"rostro", price: 39900, rating:4.9, tone:"Peach", desc:"Rubor en crema con difuminado top y glow saludable.", img:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=70" },
  { id:"a5", name:"Polvo Suelto Velvet", cat:"rostro", price: 52900, rating:4.6, tone:"Translúcido", desc:"Sella sin dejar pesado. Ideal para zona T.", img:"https://images.unsplash.com/photo-1612810436541-336d0c0b9a84?auto=format&fit=crop&w=1200&q=70" },

  { id:"a6", name:"Delineador Graphic", cat:"ojos", price: 30900, rating:4.4, tone:"Jet Black", desc:"Punta fina para trazos limpios y rápidos.", img:"https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=70" },
  { id:"a7", name:"Paleta Nude Studio", cat:"ojos", price: 89900, rating:4.8, tone:"12 tonos", desc:"Neutros + brillo fino para looks de día/noche.", img:"https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=1200&q=70" },
  { id:"a8", name:"Máscara Lift & Clean", cat:"ojos", price: 45900, rating:4.6, tone:"Black", desc:"Alarga y levanta sin grumos. Resistente.", img:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=70" },

  { id:"a9", name:"Sérum Niacinamida 10%", cat:"skincare", price: 55900, rating:4.7, tone:"30 ml", desc:"Ayuda con apariencia de poros y control de brillo.", img:"https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1200&q=70" },
  { id:"a10", name:"Crema Hidra Cloud", cat:"skincare", price: 62900, rating:4.5, tone:"50 ml", desc:"Hidratación cómoda, rápida absorción.", img:"https://images.unsplash.com/photo-1585232351009-aa87416fca90?auto=format&fit=crop&w=1200&q=70" },
];

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

const state = {
  tab: "todo",
  q: "",
  sort: "featured",
  compact: false
};

const els = {
  rows: $("#rows"),
  empty: $("#empty"),
  q: $("#q"),
  clearQ: $("#clearQ"),
  tabs: $$(".tab"),
  sort: $("#sort"),
  compact: $("#compact"),
  drawer: $("#drawer"),
  openDrawer: $("#openDrawer"),
  closeDrawer: $("#closeDrawer"),
  sheet: $("#sheet"),
  sheetContent: $("#sheetContent"),
  closeSheet: $("#closeSheet"),
  year: $("#year"),
  top: $("#top"),
  randomPick: $("#randomPick"),
  countAll: $("#countAll"),
  scrollToCatalog: $("#scrollToCatalog"),
  reset: $("#reset"),
};

els.year.textContent = new Date().getFullYear();
els.countAll.textContent = String(PRODUCTS.length);

function label(cat){
  if (cat === "labios") return "Labios";
  if (cat === "rostro") return "Rostro";
  if (cat === "ojos") return "Ojos";
  if (cat === "skincare") return "Skincare";
  return cat;
}

function matches(p){
  if (state.tab !== "todo" && p.cat !== state.tab) return false;
  const q = state.q.trim().toLowerCase();
  if (!q) return true;
  const s = `${p.name} ${p.cat} ${p.tone} ${p.desc}`.toLowerCase();
  return s.includes(q);
}

function sorter(list){
  const s = state.sort;
  if (s === "price_asc") return [...list].sort((a,b)=>a.price-b.price);
  if (s === "price_desc") return [...list].sort((a,b)=>b.price-a.price);
  if (s === "rating_desc") return [...list].sort((a,b)=>b.rating-a.rating);
  return [...list];
}

function groupRows(list){
  const cats = ["labios","rostro","ojos","skincare"];
  if (state.tab !== "todo") return [[state.tab, list]];
  return cats.map(c => [c, list.filter(p=>p.cat===c)]);
}

function card(p){
  return `
    <article class="card" data-id="${p.id}" role="button" tabindex="0" aria-label="Ver ${escapeHtml(p.name)}">
      <div class="media">
        <img loading="lazy" decoding="async" src="${p.img}" alt="${escapeHtml(p.name)}">
      </div>
      <div class="body">
        <div class="meta">
          <span class="k">${label(p.cat)}</span>
          <span class="r">★ ${p.rating.toFixed(1)}</span>
        </div>
        <div class="t">${escapeHtml(p.name)}</div>
        <p class="d">${escapeHtml(p.desc)}</p>
        <div class="bottom">
          <span class="p">${COP.format(p.price)}</span>
          <span class="badge">${escapeHtml(p.tone)}</span>
        </div>
      </div>
    </article>
  `;
}

function rowTemplate(cat, list){
  const hint = state.tab === "todo"
    ? "Desliza →"
    : "Resultados";
  return `
    <section class="row" aria-label="Fila ${label(cat)}">
      <div class="row__head">
        <div class="row__title">${label(cat)}</div>
        <div class="row__hint">${hint}</div>
      </div>
      <div class="scroller" data-scroller>
        ${list.map(card).join("")}
      </div>
    </section>
  `;
}

function render(){
  document.body.classList.toggle("compact", state.compact);

  const visible = sorter(PRODUCTS.filter(matches));
  const grouped = groupRows(visible);

  const any = visible.length > 0;
  els.empty.hidden = any;
  els.rows.innerHTML = any
    ? grouped.map(([c, list]) => list.length ? rowTemplate(c, list) : "").join("")
    : "";

  wireCards();
}

function wireCards(){
  $$(".card", els.rows).forEach(el => {
    const open = () => openSheet(PRODUCTS.find(p => p.id === el.dataset.id));
    el.addEventListener("click", open, { passive:true });
    el.addEventListener("keydown", (e)=>{ if(e.key==="Enter") open(); });
  });
}

function openSheet(p){
  if(!p) return;
  els.sheetContent.innerHTML = `
    <div class="sheetCard">
      <div class="sheetImg">
        <img loading="lazy" decoding="async" src="${p.img}" alt="${escapeHtml(p.name)}">
      </div>
      <div class="sheetInfo">
        <h3 class="sheetTitle">${escapeHtml(p.name)}</h3>
        <p class="sheetDesc">${escapeHtml(p.desc)}</p>
        <div class="kv"><span>Categoría</span><span>${label(p.cat)}</span></div>
        <div class="kv"><span>Tono/Detalle</span><span>${escapeHtml(p.tone)}</span></div>
        <div class="kv"><span>Rating</span><span>★ ${p.rating.toFixed(1)}</span></div>
        <div class="kv"><span>Precio</span><span>${COP.format(p.price)}</span></div>
      </div>
    </div>
  `;
  els.sheet.classList.add("is-open");
}

function closeSheet(){
  els.sheet.classList.remove("is-open");
}

function openDrawer(){
  els.drawer.classList.add("is-open");
}
function closeDrawer(){
  els.drawer.classList.remove("is-open");
}

function setTab(tab){
  state.tab = tab;
  els.tabs.forEach(b => b.classList.toggle("is-active", b.dataset.tab === tab));
  render();
}

function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

els.tabs.forEach(btn => {
  btn.addEventListener("click", ()=> setTab(btn.dataset.tab), { passive:true });
});

els.q.addEventListener("input", ()=>{ state.q = els.q.value; render(); }, { passive:true });
els.clearQ.addEventListener("click", ()=>{
  els.q.value = "";
  state.q = "";
  render();
}, { passive:true });

els.sort.addEventListener("change", ()=>{ state.sort = els.sort.value; render(); }, { passive:true });
els.compact.addEventListener("change", ()=>{ state.compact = els.compact.checked; render(); }, { passive:true });

els.openDrawer.addEventListener("click", openDrawer);
els.closeDrawer.addEventListener("click", closeDrawer);
els.drawer.addEventListener("click", (e)=>{ if(e.target === els.drawer) closeDrawer(); });

els.closeSheet.addEventListener("click", closeSheet);
els.sheet.addEventListener("click", (e)=>{ if(e.target === els.sheet) closeSheet(); });
document.addEventListener("keydown", (e)=>{ if(e.key === "Escape"){ closeSheet(); closeDrawer(); } });

els.top.addEventListener("click", ()=> window.scrollTo({ top:0, behavior:"smooth" }));
els.scrollToCatalog.addEventListener("click", ()=> $("#catalogo").scrollIntoView({ behavior:"smooth" }));

els.randomPick.addEventListener("click", ()=>{
  const pool = PRODUCTS.filter(matches);
  const pick = pool[Math.floor(Math.random() * pool.length)] || PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
  openSheet(pick);
});

els.reset.addEventListener("click", ()=>{
  state.tab = "todo";
  state.q = "";
  state.sort = "featured";
  state.compact = false;
  els.q.value = "";
  els.sort.value = "featured";
  els.compact.checked = false;
  setTab("todo");
});

render();