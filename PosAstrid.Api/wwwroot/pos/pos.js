const CATEGORIAS = [
  'Todos',
  'Mazamorras',
  'Kekes y Pasteles',
  'Tortas y Pays',
  'Bebidas'
];

const PRODUCTOS = [
  // Mazamorras (1/4 L = S/ 4.00 | 1/2 L = S/ 7.50 | 1 L = S/ 14.00)
  { id: 1,  nombre: 'Mazamorra Morada 1/4 L',     precio: 4.00, cat: 'Mazamorras',       emoji: '🍨', stock: 20 },
  { id: 2,  nombre: 'Mazamorra Morada 1/2 L',     precio: 7.50, cat: 'Mazamorras',       emoji: '🍨', stock: 15 },
  { id: 3,  nombre: 'Mazamorra Morada 1 L',       precio: 14.00,cat: 'Mazamorras',       emoji: '🍨', stock: 10 },

  { id: 4,  nombre: 'Arroz con Leche 1/4 L',      precio: 4.00, cat: 'Mazamorras',       emoji: '🥣', stock: 20 },
  { id: 5,  nombre: 'Arroz con Leche 1/2 L',      precio: 7.50, cat: 'Mazamorras',       emoji: '🥣', stock: 15 },
  { id: 6,  nombre: 'Arroz con Leche 1 L',        precio: 14.00,cat: 'Mazamorras',       emoji: '🥣', stock: 10 },

  { id: 7,  nombre: 'Zambito 1/4 L',              precio: 4.00, cat: 'Mazamorras',       emoji: '🍯', stock: 15 },
  { id: 8,  nombre: 'Zambito 1/2 L',              precio: 7.50, cat: 'Mazamorras',       emoji: '🍯', stock: 12 },
  { id: 9,  nombre: 'Zambito 1 L',                precio: 14.00,cat: 'Mazamorras',       emoji: '🍯', stock: 8  },

  { id: 10, nombre: 'Calabaza 1/4 L',             precio: 4.00, cat: 'Mazamorras',       emoji: '🎃', stock: 15 },
  { id: 11, nombre: 'Calabaza 1/2 L',             precio: 7.50, cat: 'Mazamorras',       emoji: '🎃', stock: 12 },
  { id: 12, nombre: 'Calabaza 1 L',               precio: 14.00,cat: 'Mazamorras',       emoji: '🎃', stock: 8  },

  { id: 13, nombre: 'Maicena 1/4 L',              precio: 4.00, cat: 'Mazamorras',       emoji: '🍮', stock: 15 },
  { id: 14, nombre: 'Maicena 1/2 L',              precio: 7.50, cat: 'Mazamorras',       emoji: '🍮', stock: 12 },
  { id: 15, nombre: 'Maicena 1 L',                precio: 14.00,cat: 'Mazamorras',       emoji: '🍮', stock: 8  },

  { id: 16, nombre: 'Durazno 1/4 L',              precio: 4.00, cat: 'Mazamorras',       emoji: '🍑', stock: 15 },
  { id: 17, nombre: 'Durazno 1/2 L',              precio: 7.50, cat: 'Mazamorras',       emoji: '🍑', stock: 12 },
  { id: 18, nombre: 'Durazno 1 L',                precio: 14.00,cat: 'Mazamorras',       emoji: '🍑', stock: 8  },

  { id: 19, nombre: 'Piña con Membrillo 1/4 L',   precio: 4.00, cat: 'Mazamorras',       emoji: '🍍', stock: 15 },
  { id: 20, nombre: 'Piña con Membrillo 1/2 L',   precio: 7.50, cat: 'Mazamorras',       emoji: '🍍', stock: 12 },
  { id: 21, nombre: 'Piña con Membrillo 1 L',     precio: 14.00,cat: 'Mazamorras',       emoji: '🍍', stock: 8  },

  // Kekes, Pasteles, Empanadas y Mil Hojas
  { id: 22, nombre: 'Leche Asada',                precio: 2.50, cat: 'Kekes y Pasteles', emoji: '🍮', stock: 15 },
  { id: 23, nombre: 'Crema Volteada',             precio: 6.00, cat: 'Kekes y Pasteles', emoji: '🍮', stock: 15 },
  { id: 24, nombre: 'Keke Naranja',               precio: 3.00, cat: 'Kekes y Pasteles', emoji: '🍊', stock: 20 },
  { id: 25, nombre: 'Keke Higo',                  precio: 3.00, cat: 'Kekes y Pasteles', emoji: '🍰', stock: 20 },
  { id: 26, nombre: 'Keke Marmoleado',            precio: 3.00, cat: 'Kekes y Pasteles', emoji: '🧁', stock: 20 },
  { id: 27, nombre: 'Keke Zanahoria',             precio: 3.00, cat: 'Kekes y Pasteles', emoji: '🥕', stock: 20 },
  { id: 28, nombre: 'Empanada',                   precio: 3.00, cat: 'Kekes y Pasteles', emoji: '🥟', stock: 20 },
  { id: 29, nombre: 'Mil Hojas',                  precio: 3.00, cat: 'Kekes y Pasteles', emoji: '🥐', stock: 15 },

  // Tortas y Pays (S/ 6.00)
  { id: 30, nombre: 'Pay de Limón',               precio: 6.00, cat: 'Tortas y Pays',    emoji: '🍋', stock: 12 },
  { id: 31, nombre: 'Torta Selva Negra',          precio: 6.00, cat: 'Tortas y Pays',    emoji: '🍒', stock: 10 },
  { id: 32, nombre: 'Torta Tres Leches',          precio: 6.00, cat: 'Tortas y Pays',    emoji: '🍰', stock: 10 },
  { id: 33, nombre: 'Torta Helada',               precio: 6.00, cat: 'Tortas y Pays',    emoji: '🍨', stock: 10 },
  { id: 34, nombre: 'Torta de Chocolate',         precio: 6.00, cat: 'Tortas y Pays',    emoji: '🍫', stock: 10 },

  // Bebidas
  { id: 35, nombre: 'Agua Cielo',                 precio: 2.00, cat: 'Bebidas',          emoji: '💧', stock: 25 },
  { id: 36, nombre: 'Agua San Mateo',             precio: 2.50, cat: 'Bebidas',          emoji: '💧', stock: 25 },
  { id: 37, nombre: 'Inca Kola 600ml',            precio: 4.00, cat: 'Bebidas',          emoji: '🥤', stock: 24 },
  { id: 38, nombre: 'Coca Cola 600ml',            precio: 4.00, cat: 'Bebidas',          emoji: '🥤', stock: 24 }
];
const METODOS = [
  { nombre: 'Efectivo', icono: '💵' },
  { nombre: 'Yape',     icono: '📱' },
  { nombre: 'Plin',     icono: '📲' },
  { nombre: 'Tarjeta',  icono: '💳' }
];
const IGV = 0.18;

const estado = {
  categoria: 'Todos',
  texto: '',
  carrito: {},
  pago: 'Efectivo'
};

const fmt = n => 'S/ ' + n.toFixed(2);
const r2 = n => Math.round(n * 100) / 100;
const $ = id => document.getElementById(id);

function aviso(texto) {
  document.querySelectorAll('.aviso').forEach(a => a.remove());
  const el = document.createElement('div');
  el.className = 'aviso';
  el.textContent = texto;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function enCarrito(id) {
  return estado.carrito[id] || 0;
}

function lineas() {
  return Object.entries(estado.carrito).map(([id, qty]) => {
    const p = PRODUCTOS.find(x => x.id === Number(id));
    return { ...p, qty };
  });
}

function totales() {
  const sub = r2(lineas().reduce((a, l) => a + l.precio * l.qty, 0));
  const igv = r2(sub * IGV);
  return { sub, igv, total: r2(sub + igv) };
}

function agregar(id) {
  const p = PRODUCTOS.find(x => x.id === id);
  if (!p) return;
  if (enCarrito(id) >= p.stock) {
    aviso('Sin stock de ' + p.nombre);
    return;
  }
  estado.carrito[id] = enCarrito(id) + 1;
  render();
}

function quitar(id) {
  if (enCarrito(id) > 1) estado.carrito[id]--;
  else delete estado.carrito[id];
  render();
}

function eliminar(id) {
  delete estado.carrito[id];
  render();
}

function renderTabs() {
  $('tabs').innerHTML = CATEGORIAS.map(c =>
    `<button class="tab ${estado.categoria === c ? 'on' : ''}" type="button" data-cat="${c}">${c}</button>`
  ).join('');
}

function renderGrid() {
  const q = estado.texto.trim().toLowerCase();
  const lista = PRODUCTOS.filter(p =>
    (estado.categoria === 'Todos' || p.cat === estado.categoria) &&
    p.nombre.toLowerCase().includes(q)
  );

  let html = lista.map(p => {
    const en = enCarrito(p.id);
    const disponible = p.stock - en;
    return `
      <button class="card" type="button" data-id="${p.id}" ${disponible <= 0 ? 'disabled' : ''}>
        ${en > 0 ? `<span class="badge">${en}</span>` : ''}
        <div class="ico">${p.emoji}</div>
        <div>
          <div class="pname">${p.nombre}</div>
          <div class="pprice">${fmt(p.precio)}</div>
          <div class="pstock">${disponible <= 0 ? 'Agotado' : 'Stock: ' + disponible}</div>
        </div>
      </button>`;
  }).join('');

  if (!lista.length) html = '<div class="vacio">Sin productos para mostrar</div>';
  $('grid').innerHTML = html;
}

function renderTicket() {
  const items = lineas();
  const t = totales();
  const nItems = items.reduce((a, i) => a + i.qty, 0);

  $('nItems').textContent = nItems + (nItems === 1 ? ' ítem' : ' ítems');

  $('items').innerHTML = items.length
    ? items.map(i => `
        <div class="item">
          <div class="item-info">
            <div class="item-nombre">${i.nombre}</div>
            <div class="item-pu">${fmt(i.precio)} c/u</div>
            <div class="qty">
              <button class="qbtn" type="button" data-accion="restar" data-id="${i.id}">−</button>
              <div class="qnum">${i.qty}</div>
              <button class="qbtn mas" type="button" data-accion="sumar" data-id="${i.id}" ${i.qty >= i.stock ? 'disabled' : ''}>+</button>
            </div>
          </div>
          <div class="item-der">
            <div class="item-sub">${fmt(i.precio * i.qty)}</div>
            <button class="del" type="button" data-accion="eliminar" data-id="${i.id}" aria-label="Eliminar">🗑</button>
          </div>
        </div>`).join('')
    : '<div class="vacio">Toque un producto para agregarlo</div>';

  $('pagos').innerHTML = METODOS.map(m =>
    `<button class="pbtn ${estado.pago === m.nombre ? 'on' : ''}" type="button" data-pago="${m.nombre}">
       <span class="i">${m.icono}</span>${m.nombre}
     </button>`
  ).join('');

  $('sub').textContent = fmt(t.sub);
  $('igv').textContent = fmt(t.igv);
  $('total').textContent = fmt(t.total);

  const btn = $('btnConfirmar');
  btn.disabled = items.length === 0;
  btn.textContent = 'CONFIRMAR VENTA (' + fmt(t.total) + ')';
}

function render() {
  renderTabs();
  renderGrid();
  renderTicket();
}

function registrarEventos() {
  $('busqueda').addEventListener('input', e => {
    estado.texto = e.target.value;
    render();
  });

  $('btnHistorial').addEventListener('click', () => {
    aviso('Historial: se agrega en el paso 5');
  });

  $('tabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    estado.categoria = btn.dataset.cat;
    render();
  });

  $('grid').addEventListener('click', e => {
    const card = e.target.closest('[data-id]');
    if (!card || card.disabled) return;
    agregar(Number(card.dataset.id));
  });

  $('items').addEventListener('click', e => {
    const btn = e.target.closest('[data-accion]');
    if (!btn || btn.disabled) return;
    const id = Number(btn.dataset.id);
    const accion = btn.dataset.accion;

    if (accion === 'sumar') agregar(id);
    else if (accion === 'restar') quitar(id);
    else if (accion === 'eliminar') eliminar(id);
  });

  $('pagos').addEventListener('click', e => {
    const btn = e.target.closest('[data-pago]');
    if (!btn) return;
    estado.pago = btn.dataset.pago;
    render();
  });

  $('btnConfirmar').addEventListener('click', () => {
    // Aquí irá el fetch POST hacia tu API en .NET 9
    aviso('Confirmar venta se conecta a la API en el paso 3');
  });
}

registrarEventos();
render();