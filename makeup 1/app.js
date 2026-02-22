const COP = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

const PRODUCTS = [
  {
    id: "p1",
    name: "Labial Mate Velvet",
    category: "labios",
    price: 39900,
    rating: 4.8,
    desc: "Color intenso, acabado mate suave y sensación ligera todo el día.",
    shade: "Rosewood",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p2",
    name: "Gloss Hidratante Glow",
    category: "labios",
    price: 34900,
    rating: 4.6,
    desc: "Brillo elegante con textura no pegajosa y efecto volumen natural.",
    shade: "Crystal Pink",
    img: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p3",
    name: "Base Soft Blur",
    category: "rostro",
    price: 75900,
    rating: 4.7,
    desc: "Cobertura media construible, efecto difuminado y acabado natural.",
    shade: "Warm Beige",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p4",
    name: "Corrector Alta Cobertura",
    category: "rostro",
    price: 42900,
    rating: 4.5,
    desc: "Cubre ojeras y manchitas sin cuartearse. Ideal para diario.",
    shade: "Neutral Sand",
    img: "https://images.unsplash.com/photo-1612810436541-336d0c0b9a84?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p5",
    name: "Rubor Creamy Pop",
    category: "rostro",
    price: 38900,
    rating: 4.9,
    desc: "Rubor en crema de fácil difuminado, deja un glow saludable.",
    shade: "Peach Pop",
    img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p6",
    name: "Delineador Precisión",
    category: "ojos",
    price: 29900,
    rating: 4.4,
    desc: "Punta fina para trazos limpios. Negro intenso y secado rápido.",
    shade: "Jet Black",
    img: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p7",
    name: "Paleta Sombras Night Bloom",
    category: "ojos",
    price: 89900,
    rating: 4.8,
    desc: "Tonos neutros y brillitos finos para looks de día o noche.",
    shade: "12 tonos",
    img: "https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p8",
    name: "Máscara Lash Lift",
    category: "ojos",
    price: 44900,
    rating: 4.6,
    desc: "Alarga y levanta sin grumos. Fórmula ligera y resistente.",
    shade: "Black",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p9",
    name: "Sérum Niacinamida 10%",
    category: "skincare",
    price: 55900,
    rating: 4.7,
    desc: "Equilibra brillo y ayuda con la apariencia de poros (uso diario).",
    shade: "30 ml",
    img: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1200&q=70"
  },
  {
    id: "p10",
    name: "Crema Hidratante Cloud",
    category: "skincare",
    price: 62900,
    rating: 4.5,
    desc: "Hidratación cómoda, rápida absorción y acabado suave.",
    shade: "50 ml",
    img: "https://images.unsplash.com/photo-1585232351009-aa87416fca90?auto=format&fit=crop&w=1200&q=70"
  },
];

const els = {
  grid: document.getElementById("productGrid"),
  favGrid: document.getElementById("favGrid"),
  favEmpty: document.getElementById("favEmpty"),
  emptyState: document.getElementById("emptyState"),
  search: document.getElementById("searchInput"),
  clearSearch: document.getElementById("clearSearchBtn"),
  sort: document.getElementById("sortSelect"),
  favCount: document.getElementById("favCount"),
  year: document.getElementById("year"),
  resetBtn: document.getElementById("resetBtn"),
  shuffleBtn: document.getElementById("shuffleBtn"),
  toTopBtn: document.getElementById("toTopBtn"),
  modal: document.getElementById("productModal"),
  modalContent: document.getElementById("modalContent"),
  closeModal: document.getElementById("closeModalBtn"),
  openFavsBtn: document.getElementById("openFavsBtn"),
};

const state = {
  filter: "all",
  q: "",
  sort: "featured",
  favs: new Set(loadFavs()),
};

els.year.textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) e.target.classList.add("is-in");
  }
}, { threshold: 0.12 });

function loadFavs() {
  try {
    const raw = localStorage.getItem("glowroom:favs");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFavs() {
  localStorage.setItem("glowroom:favs", JSON.stringify([...state.favs]));
}

function byId(id) {
  return PRODUCTS.find(p => p.id === id);
}

function matches(p, q) {
  if (!q) return true;
  const s = q.trim().toLowerCase();
  return (
    p.name.toLowerCase().includes(s) ||
    p.category.toLowerCase().includes(s) ||
    p.desc.toLowerCase().includes(s) ||
    String(p.price).includes(s)
  );
}

function sortProducts(list) {
  const s = state.sort;
  if (s === "price_asc") return [...list].sort((a,b)=>a.price-b.price);
  if (s === "price_desc") return [...list].sort((a,b)=>b.price-a.price);
  if (s === "rating_desc") return [...list].sort((a,b)=>b.rating-a.rating);
  return [...list];
}

function getVisibleProducts() {
  let list = PRODUCTS;

  if (state.filter !== "all") {
    list = list.filter(p => p.category === state.filter);
  }
  list = list.filter(p => matches(p, state.q));
  list = sortProducts(list);

  return list;
}

function render() {
  const visible = getVisibleProducts();

  els.grid.innerHTML = visible.map(cardTemplate).join("");
  wireCards(els.grid);

  const showEmpty = visible.length === 0;
  els.emptyState.hidden = !showEmpty;

  renderFavs();
  updateFavBadge();

  requestAnimationFrame(() => {
    for (const card of els.grid.querySelectorAll(".card")) observer.observe(card);
  });
}

function updateFavBadge() {
  els.favCount.textContent = String(state.favs.size);
}

function renderFavs() {
  const favList = [...state.favs].map(byId).filter(Boolean);
  els.favGrid.innerHTML = favList.map(cardTemplate).join("");
  wireCards(els.favGrid);

  els.favEmpty.hidden = favList.length !== 0;

  requestAnimationFrame(() => {
    for (const card of els.favGrid.querySelectorAll(".card")) observer.observe(card);
  });
}

function cardTemplate(p) {
  const heartOn = state.favs.has(p.id);
  return `
    <article class="card" data-id="${p.id}">
      <div class="media">
        <img loading="lazy" decoding="async" src="${p.img}" alt="${escapeHtml(p.name)}" />
        <button class="heart ${heartOn ? "is-on" : ""}" type="button" data-heart aria-label="Guardar en favoritos">
          ${heartOn ? "♥" : "♡"}
        </button>
      </div>
      <div class="body">
        <div class="kicker">
          <span class="tag">${labelCategory(p.category)}</span>
          <span class="rating"><span class="star">★</span>${p.rating.toFixed(1)}</span>
        </div>
        <div class="title">${escapeHtml(p.name)}</div>
        <p class="desc">${escapeHtml(p.desc)}</p>
        <div class="meta">
          <div class="price">${COP.format(p.price)}</div>
          <button class="smallBtn" type="button" data-open>Ver detalle</button>
        </div>
      </div>
    </article>
  `;
}

function labelCategory(cat){
  if (cat === "labios") return "Labios";
  if (cat === "rostro") return "Rostro";
  if (cat === "ojos") return "Ojos";
  if (cat === "skincare") return "Skincare";
  return cat;
}

function wireCards(root) {
  root.querySelectorAll("[data-heart]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.currentTarget.closest(".card");
      const id = card?.dataset?.id;
      if (!id) return;

      if (state.favs.has(id)) state.favs.delete(id);
      else state.favs.add(id);

      saveFavs();
      render();
    }, { passive: true });
  });

  root.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.currentTarget.closest(".card");
      const id = card?.dataset?.id;
      if (!id) return;
      openModal(byId(id));
    }, { passive: true });
  });
}

function openModal(p) {
  if (!p) return;

  const heartOn = state.favs.has(p.id);
  els.modalContent.innerHTML = `
    <div class="modal__img">
      <img loading="lazy" decoding="async" src="${p.img}" alt="${escapeHtml(p.name)}" />
    </div>
    <div class="modal__info">
      <h3>${escapeHtml(p.name)}</h3>
      <p>${escapeHtml(p.desc)}</p>

      <div class="row"><span class="kv">Categoría</span><span class="v">${labelCategory(p.category)}</span></div>
      <div class="row"><span class="kv">Tono/Detalle</span><span class="v">${escapeHtml(p.shade)}</span></div>
      <div class="row"><span class="kv">Calificación</span><span class="v">★ ${p.rating.toFixed(1)}</span></div>
      <div class="row"><span class="kv">Precio</span><span class="v">${COP.format(p.price)}</span></div>

      <button class="btn btn--primary" id="modalFavBtn" type="button">
        ${heartOn ? "Quitar de favoritos" : "Guardar en favoritos"}
      </button>

      <div class="note">Tip: esto es un catálogo. Si luego quieres WhatsApp / carrito, lo montamos.</div>
    </div>
  `;

  const modalFavBtn = document.getElementById("modalFavBtn");
  modalFavBtn.addEventListener("click", () => {
    if (state.favs.has(p.id)) state.favs.delete(p.id);
    else state.favs.add(p.id);
    saveFavs();
    render();
    openModal(byId(p.id));
  });

  els.modal.showModal();
}

function closeModal() {
  if (els.modal.open) els.modal.close();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setActiveFilter(btn) {
  document.querySelectorAll(".filterBtn").forEach(b => b.classList.remove("is-active"));
  btn.classList.add("is-active");
}

document.querySelectorAll(".filterBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter || "all";
    setActiveFilter(btn);
    render();
  }, { passive: true });
});

els.search.addEventListener("input", () => {
  state.q = els.search.value;
  render();
}, { passive: true });

els.clearSearch.addEventListener("click", () => {
  els.search.value = "";
  state.q = "";
  render();
}, { passive: true });

els.sort.addEventListener("change", () => {
  state.sort = els.sort.value;
  render();
}, { passive: true });

els.resetBtn?.addEventListener("click", () => {
  state.filter = "all";
  state.q = "";
  state.sort = "featured";
  els.search.value = "";
  els.sort.value = "featured";
  const first = document.querySelector('.filterBtn[data-filter="all"]');
  if (first) setActiveFilter(first);
  render();
});

els.shuffleBtn.addEventListener("click", () => {
  const pick = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
  openModal(pick);
});

els.toTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

els.closeModal.addEventListener("click", closeModal);
els.modal.addEventListener("click", (e) => {
  const rect = els.modal.getBoundingClientRect();
  const inDialog =
    rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
    rect.left <= e.clientX && e.clientX <= rect.left + rect.width;
  if (!inDialog) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

els.openFavsBtn.addEventListener("click", () => {
  const el = document.querySelector("#favoritos");
  if (el) el.scrollIntoView({ behavior: "smooth" });
});

render();