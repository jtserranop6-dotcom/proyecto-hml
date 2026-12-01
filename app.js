const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P = {
  home:'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10',
  folder:'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z',
  users:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  briefcase:'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16',
  calendar:'M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM16 2v4M8 2v4M3 10h18',
  bell:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0',
  file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
  chart:'M18 20V10M12 20V4M6 20v-6',
  dollar:'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  plus:'M12 5v14M5 12h14',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  check:'M20 6L9 17l-5-5',
  star:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
const ESP = ['Civil','Penal','Laboral','Familia','Comercial','Inmobiliario'];
const EST = ['Activo','En trámite','Pausado','Cerrado'];
const BC = {'Activo':'b-ok','En trámite':'b-wait','Pausado':'b-pause','Cerrado':'b-done'};
const BASE = {Civil:1200000,Penal:2000000,Laboral:900000,Familia:800000,Comercial:1800000,Inmobiliario:1400000};
const money = n => '$' + Math.round(n).toLocaleString('es-CO');
const ini = n => (n||'').split(' ').filter(w => !/^Dra?\.$/.test(w)).slice(0,2).map(w => w[0]).join('').toUpperCase();

const S = {
  u: null, f: 'Todos', q: '', mode: 'in', Q: null,
  users: [
    {id:1,n:'Administrador JurisApp',m:'admin@jurisapp.co',rol:'administrador',act:1},
    {id:2,n:'Dra. Laura Mejía',m:'abogado@jurisapp.co',rol:'abogado',act:1,esp:'Laboral',x:12,r:4.9},
    {id:3,n:'Dr. Andrés Cárdenas',m:'andres@jurisapp.co',rol:'abogado',act:1,esp:'Civil',x:15,r:4.8},
    {id:4,n:'Dra. Sofía Herrera',m:'sofia@jurisapp.co',rol:'abogado',act:1,esp:'Familia',x:9,r:4.7},
    {id:5,n:'Dr. Camilo Rojas',m:'camilo@jurisapp.co',rol:'abogado',act:1,esp:'Penal',x:18,r:4.9},
    {id:6,n:'Dra. Valentina Ortiz',m:'valentina@jurisapp.co',rol:'abogado',act:1,esp:'Comercial',x:11,r:4.6},
    {id:7,n:'Jessica Serrano',m:'cliente@jurisapp.co',rol:'cliente',act:1},
    {id:8,n:'Inversiones Bolívar S.A.S.',m:'bolivar@correo.co',rol:'cliente',act:1},
    {id:9,n:'Carlos Ruiz',m:'carlos@correo.co',rol:'cliente',act:0}
  ],
  cases: [
    {id:'EXP-2026-0847',cli:'Jessica Serrano',t:'Laboral',s:'En trámite',p:55,ab:2,d:'Demanda por despido sin justa causa',obs:[['12 Oct','Radicación de la demanda ante el juzgado.'],['28 Oct','Auto admisorio notificado a la contraparte.']]},
    {id:'EXP-2026-0912',cli:'Jessica Serrano',t:'Civil',s:'Activo',p:20,ab:3,d:'Cobro de arrendamiento atrasado',obs:[['03 Nov','Recopilación de pruebas y contrato.']]},
    {id:'EXP-2025-0431',cli:'Jessica Serrano',t:'Familia',s:'Cerrado',p:100,ab:4,d:'Custodia y régimen de visitas',obs:[['15 Ago','Sentencia ejecutoriada. Caso cerrado.']]},
    {id:'EXP-2026-0733',cli:'Inversiones Bolívar S.A.S.',t:'Comercial',s:'Activo',p:40,ab:6,d:'Incumplimiento de contrato comercial',obs:[['20 Oct','Audiencia inicial programada.']]},
    {id:'EXP-2026-0655',cli:'Inversiones Bolívar S.A.S.',t:'Laboral',s:'Pausado',p:30,ab:2,d:'Liquidación de contrato a término fijo',obs:[['05 Oct','En espera de documentos del cliente.']]},
    {id:'EXP-2026-0801',cli:'Carlos Ruiz',t:'Penal',s:'En trámite',p:65,ab:5,d:'Defensa por lesiones personales',obs:[['18 Oct','Declaración rendida ante la fiscalía.']]}
  ],
  quotes: [
    {id:'COT-101',cli:'Carlos Ruiz',esp:'Laboral',d:'Me despidieron sin pagarme prestaciones sociales',v:1300000,est:'Pendiente'},
    {id:'COT-102',cli:'Jessica Serrano',esp:'Civil',d:'Problema con la devolución de un depósito',v:1450000,est:'Pendiente'}
  ],
  notes: {
    administrador: [['Nuevo usuario registrado en la plataforma','Hace 1 h',0],['3 casos sin actualizar en más de 15 días','Ayer',0]],
    abogado: [['Audiencia mañana a las 9:00 · EXP-2026-0847','Hace 2 h',0],['Nueva cotización pendiente de respuesta','Hace 5 h',0]],
    cliente: [['Tu abogada agregó una observación a EXP-2026-0847','Hace 3 h',0],['Documento nuevo disponible en tu expediente','Ayer',0]]
  },
  ev: [
    ['Mié 2 Dic','9:00','Audiencia inicial','EXP-2026-0847'],
    ['Vie 4 Dic','14:30','Reunión con cliente','EXP-2026-0655'],
    ['Lun 7 Dic','10:00','Radicación de memorial','EXP-2026-0847'],
    ['Jue 10 Dic','8:30','Audiencia de conciliación','EXP-2026-0655']
  ],
  docs: [
    ['Demanda_radicada.pdf','EXP-2026-0847','12 Oct'],
    ['Contrato_de_trabajo.pdf','EXP-2026-0847','12 Oct'],
    ['Auto_admisorio.pdf','EXP-2026-0847','28 Oct'],
    ['Contrato_arrendamiento.pdf','EXP-2026-0912','03 Nov']
  ]
};

const NAV = {
  administrador: [
    ['dash','Dashboard','grid'],['usuarios','Usuarios','users'],['casos','Todos los casos','folder'],
    ['abogados','Abogados','briefcase'],['cotizaciones','Cotizaciones','dollar'],
    ['reportes','Reportes','chart'],['avisos','Notificaciones','bell']
  ],
  abogado: [
    ['dash','Mi panel','grid'],['casos','Mis casos','folder'],['clientes','Clientes','users'],
    ['agenda','Agenda','calendar'],['cotizaciones','Cotizaciones','dollar'],
    ['abogados','Equipo','briefcase'],['avisos','Notificaciones','bell']
  ],
  cliente: [
    ['dash','Inicio','home'],['casos','Mis casos','folder'],['cotizar','Cotizar','dollar'],
    ['abogados','Abogados','briefcase'],['documentos','Documentos','file'],['avisos','Notificaciones','bell']
  ]
};

const lw = id => S.users.find(u => u.id === id);
const lawyers = () => S.users.filter(u => u.rol === 'abogado' && u.act);
const unread = () => (S.notes[S.u?.rol] || []).filter(n => !n[2]).length;
const mine = () => {
  if (!S.u) return [];
  if (S.u.rol === 'administrador') return S.cases;
  if (S.u.rol === 'abogado') return S.cases.filter(c => c.ab === S.u.id);
  return S.cases.filter(c => c.cli === S.u.n);
};
const myQuotes = () => {
  if (!S.u) return [];
  if (S.u.rol === 'administrador') return S.quotes;
  if (S.u.rol === 'abogado') return S.quotes.filter(q => q.esp === S.u.esp);
  return S.quotes.filter(q => q.cli === S.u.n);
};
const note = (rol, t) => { if (S.notes[rol]) S.notes[rol].unshift([t, 'Ahora', 0]); };

function toast(m) {
  const existing = $('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = ico('check') + ' ' + esc(m);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2800);
}

function modal(h) {
  closeM();
  const o = document.createElement('div');
  o.className = 'ov';
  o.id = 'ov';
  o.onclick = e => { if (e.target === o) closeM(); };
  o.innerHTML = '<div class="modal">' + h + '</div>';
  document.body.appendChild(o);
  document.body.style.overflow = 'hidden';
}

function closeM() {
  const o = $('#ov');
  if (o) { o.remove(); document.body.style.overflow = ''; }
}

const badge = (t, c) => `<span class="badge ${c || BC[t] || 'b-' + String(t).toLowerCase()}">${esc(t)}</span>`;

function route() {
  let r = location.hash.slice(1) || 'login';
  closeM();

  if (!S.u) {
    if (r !== 'login') { location.hash = 'login'; return; }
    $('#app').innerHTML = loginView();
    return;
  }

  if (r === 'login' || !NAV[S.u.rol].some(n => n[0] === r)) {
    location.hash = 'dash';
    return;
  }

  const nav = NAV[S.u.rol];
  const cur = nav.find(n => n[0] === r);
  const n = unread();

  $('#app').innerHTML = `
    <div class="app">
      <aside>
        <div class="brand">
          <div class="logo">⚖</div>
          <span>JurisApp<small>Plataforma jurídica</small></span>
        </div>
        <div class="lbl">Menú ${S.u.rol}</div>
        <div class="nv">
          ${nav.map(([h,t,i]) => `
            <a href="#${h}" class="${h === r ? 'on' : ''}">
              ${ico(i)}<span>${t}</span>
              ${h === 'avisos' && n ? `<em class="ct">${n}</em>` : ''}
            </a>`).join('')}
        </div>
        <div class="me">
          <div class="av s">${ini(S.u.n)}</div>
          <div>
            <b>${esc(S.u.n.split(' ').slice(0,2).join(' '))}</b>
            <small>${S.u.rol}</small>
          </div>
          <button title="Cerrar sesión" onclick="logout()">${ico('out')}</button>
        </div>
      </aside>
      <section class="main">
        <div class="top">
          <div>
            <h1>${cur[1]}</h1>
            <p>${new Date().toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p>
          </div>
          <div class="sp"></div>
          <a class="bell" href="#avisos" title="Notificaciones">
            ${ico('bell')}${n ? `<b>${n}</b>` : ''}
          </a>
          <div class="av">${ini(S.u.n)}</div>
        </div>
        ${PG[r]()}
      </section>
    </div>`;
  window.scrollTo(0, 0);
}

addEventListener('hashchange', route);

function logout() {
  S.u = null;
  S.f = 'Todos';
  S.q = '';
  location.hash = 'login';
  route();
}

/* ========== LOGIN (RF-01) ========== */
function loginView() {
  const up = S.mode === 'up';
  return `
  <div class="lg">
    <div class="l">
      <div class="row">
        <div class="logo">⚖</div>
        <b style="font-size:24px">JurisApp</b>
      </div>
      <h1>Tu caso, siempre<br>a la vista.</h1>
      <p>Gestión de expedientes, cotización por especialidad y seguimiento en tiempo real para clientes, abogados y administradores.</p>
      <ul style="padding:0;margin-top:32px">
        <li>Consulta el estado de tu proceso 24/7</li>
        <li>Abogados organizados por especialidad</li>
        <li>Información confidencial y protegida</li>
      </ul>
    </div>
    <div class="r">
      <div class="box">
        <h2>${up ? 'Crea tu cuenta' : 'Bienvenido de nuevo'}</h2>
        <div class="sm">${up ? 'Regístrate como cliente para cotizar y seguir tus casos.' : 'Ingresa con tu correo y contraseña.'}</div>
        <div class="tabs">
          <button class="${up ? '' : 'on'}" onclick="S.mode='in';route()">Ingresar</button>
          <button class="${up ? 'on' : ''}" onclick="S.mode='up';route()">Registrarse</button>
        </div>
        ${up ? `<label>Nombre completo</label><input id="nom" placeholder="Tu nombre completo" autocomplete="name"><div class="err" id="e0"></div>` : ''}
        <label>Correo electrónico</label>
        <input id="em" type="email" placeholder="correo@ejemplo.com" autocomplete="email">
        <div class="err" id="e1"></div>
        <label>Contraseña</label>
        <input id="pw" type="password" placeholder="Mínimo 6 caracteres" autocomplete="${up ? 'new-password' : 'current-password'}" onkeydown="if(event.key==='Enter')doLogin()">
        <div class="err" id="e2"></div>
        <button class="btn" style="width:100%;justify-content:center;margin-top:10px" onclick="doLogin()">
          ${up ? 'Crear cuenta' : 'Ingresar'}
        </button>
        ${up ? '' : `
          <div class="sm" style="margin-top:24px;text-align:center">Acceso rápido de demostración</div>
          <div class="demo">
            <button onclick="quick('admin')">👑 Admin</button>
            <button onclick="quick('abogado')">⚖️ Abogado</button>
            <button onclick="quick('cliente')">👤 Cliente</button>
          </div>`}
      </div>
    </div>
  </div>`;
}

function quick(r) {
  $('#em').value = r + '@jurisapp.co';
  $('#pw').value = '123456';
  doLogin();
}

function doLogin() {
  const em = $('#em').value.trim().toLowerCase();
  const pw = $('#pw').value;
  const up = S.mode === 'up';
  const nom = up ? ($('#nom')?.value.trim() || '') : '';
  const okm = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
  let bad = false;

  if (up) {
    $('#e0').textContent = nom.length < 3 ? 'Ingresa tu nombre completo' : '';
    bad = nom.length < 3;
  }
  $('#e1').textContent = okm ? '' : 'Correo no válido';
  $('#e2').textContent = pw.length >= 6 ? '' : 'Mínimo 6 caracteres';

  if (!okm || pw.length < 6 || bad) return;

  if (up) {
    if (S.users.some(u => u.m === em)) {
      $('#e1').textContent = 'Este correo ya está registrado';
      return;
    }
    S.users.push({id: S.users.length + 1, n: nom, m: em, rol: 'cliente', act: 1});
    S.u = S.users[S.users.length - 1];
    note('administrador', 'Nuevo cliente registrado: ' + nom);
  } else {
    const u = S.users.find(x => x.m === em);
    if (!u || pw !== '123456') {
      $('#e2').textContent = 'Credenciales incorrectas (demo: contraseña 123456)';
      return;
    }
    if (!u.act) {
      $('#e1').textContent = 'Usuario desactivado por el administrador';
      return;
    }
    S.u = u;
  }
  location.hash = 'dash';
  route();
}

/* ========== COMPONENTS ========== */
const stat = (n, l, i, c) => `
  <div class="card stat">
    <div class="ic ${c}">${ico(i)}</div>
    <div><b>${n}</b><span>${l}</span></div>
  </div>`;

const hero = (h, p, btn) => `
  <div class="hero">
    <h2>${h}</h2>
    <p>${p}</p>
    ${btn || ''}
  </div>`;

function cols(o) {
  const m = Math.max(1, ...Object.values(o));
  return `<div class="cols">${Object.entries(o).map(([k,v]) =>
    `<div><b>${v}</b><i style="height:${Math.max(8, v/m*100)}%"></i>${esc(k)}</div>`
  ).join('')}</div>`;
}

const count = (arr, f) => arr.reduce((o, x) => (o[f(x)] = (o[f(x)] || 0) + 1, o), {});

function caseRows(list) {
  if (!list.length) {
    return `<div class="empty"><div class="empty-icon">${ico('folder')}</div><p>No hay casos para mostrar.</p></div>`;
  }
  return `
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Expediente</th>
          <th>Descripción</th>
          <th>${S.u.rol === 'cliente' ? 'Abogado' : 'Cliente'}</th>
          <th>Estado</th>
          <th>Avance</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${list.map(c => `
          <tr>
            <td><b>${c.id}</b><div class="sm">${esc(c.t)}</div></td>
            <td>${esc(c.d)}</td>
            <td>${esc(S.u.rol === 'cliente' ? (lw(c.ab)?.n || '—') : c.cli)}</td>
            <td>${badge(c.s)}</td>
            <td>
              <div class="bar"><i style="width:${c.p}%"></i></div>
              <span class="sm">${c.p}%</span>
            </td>
            <td>
              <button class="btn s g" onclick="openCase('${c.id}')">
                ${S.u.rol === 'cliente' ? 'Ver' : 'Gestionar'}
              </button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

/* ========== PAGES ========== */
const PG = {
  dash() {
    const m = mine();
    const r = S.u.rol;
    const pend = myQuotes().filter(q => q.est === 'Pendiente').length;

    if (r === 'cliente') {
      return hero(
        '¡Hola, ' + esc(S.u.n.split(' ')[0]) + '! 👋',
        'Consulta en tiempo real cómo va cada uno de tus casos o cotiza uno nuevo con la especialidad que necesitas.',
        '<a class="btn w" href="#cotizar">' + ico('plus') + ' Cotizar nuevo caso</a>'
      ) + `
      <div class="grid g3">
        ${stat(m.filter(c => c.s === 'Activo').length, 'Casos activos', 'folder', 'c1')}
        ${stat(m.filter(c => c.s === 'En trámite').length, 'En trámite', 'chart', 'c2')}
        ${stat(m.filter(c => c.s === 'Cerrado').length, 'Cerrados', 'check', 'c3')}
      </div>
      <div class="card"><h3>Mis casos</h3>${caseRows(m)}</div>`;
    }

    if (r === 'abogado') {
      return hero(
        'Buen día, ' + esc(S.u.n.split(' ').slice(0, 2).join(' ')),
        'Tienes ' + m.filter(c => c.s !== 'Cerrado').length + ' casos abiertos y ' + pend + ' cotizaciones por responder.',
        '<a class="btn w" href="#casos">Ir a mis casos</a>'
      ) + `
      <div class="grid g4">
        ${stat(m.length, 'Casos asignados', 'folder', 'c1')}
        ${stat(m.filter(c => c.s === 'Activo').length, 'Activos', 'check', 'c2')}
        ${stat(pend, 'Cotizaciones', 'dollar', 'c3')}
        ${stat(S.ev.length, 'Eventos agenda', 'calendar', 'c4')}
      </div>
      <div class="grid g2">
        <div class="card"><h3>Casos recientes</h3>${caseRows(m.slice(0, 4))}</div>
        <div class="card">
          <h3>Próxima agenda</h3>
          ${S.ev.slice(0, 4).map(e => `
            <div class="item">
              <div class="ic">${ico('calendar')}</div>
              <div><b>${esc(e[2])}</b><div class="sm">${e[0]} · ${e[1]} · ${e[3]}</div></div>
            </div>`).join('')}
        </div>
      </div>`;
    }

    return hero(
      'Panel de administración',
      'Visión global de usuarios, casos y actividad del bufete.',
      '<a class="btn w" href="#reportes">Ver reportes</a>'
    ) + `
    <div class="grid g4">
      ${stat(S.users.length, 'Usuarios', 'users', 'c1')}
      ${stat(S.cases.length, 'Casos totales', 'folder', 'c2')}
      ${stat(lawyers().length, 'Abogados', 'briefcase', 'c3')}
      ${stat(pend, 'Cotizaciones pendientes', 'dollar', 'c4')}
    </div>
    <div class="grid g2">
      <div class="card"><h3>Casos por especialidad</h3>${cols(count(S.cases, c => c.t))}</div>
      <div class="card">
        <h3>Actividad reciente</h3>
        ${S.notes.administrador.map(n => `
          <div class="item">
            <div class="ic">${ico('bell')}</div>
            <div><b>${esc(n[0])}</b><div class="sm">${n[1]}</div></div>
          </div>`).join('')}
      </div>
    </div>`;
  },

  casos() {
    return `
    <div class="tools">
      <div class="row" style="flex-wrap:wrap;gap:8px">
        ${['Todos', ...EST].map(e =>
          `<button class="chip ${S.f === e ? 'on' : ''}" onclick="S.f='${e}';route()">${e}</button>`
        ).join('')}
      </div>
      ${S.u.rol !== 'cliente'
        ? `<button class="btn" onclick="newCase()">${ico('plus')} Nuevo caso</button>`
        : `<a class="btn" href="#cotizar">${ico('plus')} Cotizar</a>`}
      <input class="srch" placeholder="Buscar expediente o cliente…" value="${esc(S.q)}"
        oninput="S.q=this.value;$('#tbl').innerHTML=tbl()">
    </div>
    <div class="card" id="tbl">${tbl()}</div>`;
  },

  usuarios() {
    return `
    <div class="card">
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Usuario</th><th>Correo</th><th>Rol</th><th>Estado</th><th></th></tr>
          </thead>
          <tbody>
            ${S.users.map(u => `
              <tr>
                <td>
                  <div class="row">
                    <div class="av s">${ini(u.n)}</div>
                    <b>${esc(u.n)}</b>
                  </div>
                </td>
                <td>${esc(u.m)}</td>
                <td>${badge(u.rol)}</td>
                <td>${badge(u.act ? 'Activo' : 'Inactivo', u.act ? 'b-ok' : 'b-pause')}</td>
                <td>
                  ${u.id === S.u.id ? '' : `
                    <button class="btn s ${u.act ? 'g' : ''}" onclick="toggleU(${u.id})">
                      ${u.act ? 'Desactivar' : 'Activar'}
                    </button>`}
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  },

  /* RF-05: Catálogo de abogados con perfil y especialidad */
  abogados() {
    return `
    <div class="grid g3">
      ${lawyers().map(l => `
        <div class="card lawyer-card">
          <div class="av lg">${ini(l.n)}</div>
          <div class="name">${esc(l.n)}</div>
          ${badge(l.esp, 'b-done')}
          <div style="margin-top:10px">
            <span class="stars">★★★★★</span>
            <span class="sm"> ${l.r}</span>
          </div>
          <div class="meta">
            ${l.x} años de experiencia<br>
            ${S.cases.filter(c => c.ab === l.id).length} casos asignados
          </div>
        </div>`).join('')}
    </div>`;
  },

  cotizaciones() {
    const q = myQuotes();
    return `
    <div class="card">
      ${q.length ? `
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Código</th><th>Cliente</th><th>Descripción</th><th>Estimado</th><th>Estado</th><th></th></tr>
            </thead>
            <tbody>
              ${q.map(x => `
                <tr>
                  <td><b>${x.id}</b><div class="sm">${esc(x.esp)}</div></td>
                  <td>${esc(x.cli)}</td>
                  <td>${esc(x.d)}</td>
                  <td>${money(x.v)}</td>
                  <td>${badge(x.est)}</td>
                  <td>
                    ${x.est === 'Pendiente' && (S.u.rol === 'abogado' || S.u.rol === 'administrador') ? `
                      <button class="btn s" onclick="resp('${x.id}',1)">Aceptar</button>
                      <button class="btn s r" onclick="resp('${x.id}',0)">Rechazar</button>` : ''}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>` : `<div class="empty"><div class="empty-icon">${ico('dollar')}</div><p>Sin cotizaciones.</p></div>`}
    </div>`;
  },

  reportes() {
    const t = S.cases.length || 1;
    return `
    <div class="grid gc">
      <div class="card"><h3>Casos por estado</h3>${cols(count(S.cases, c => c.s))}</div>
      <div class="card"><h3>Casos por especialidad</h3>${cols(count(S.cases, c => c.t))}</div>
    </div>
    <div class="card">
      <h3>Carga de trabajo por abogado</h3>
      ${lawyers().map(l => {
        const n = S.cases.filter(c => c.ab === l.id).length;
        return `
          <div class="item">
            <div class="av s">${ini(l.n)}</div>
            <div style="width:200px;min-width:140px">
              <b>${esc(l.n)}</b>
              <div class="sm">${esc(l.esp)}</div>
            </div>
            <div class="bar" style="flex:1"><i style="width:${n / t * 100}%"></i></div>
            <b style="min-width:28px;text-align:right">${n}</b>
          </div>`;
      }).join('')}
    </div>`;
  },

  clientes() {
    const o = count(mine(), c => c.cli);
    const entries = Object.entries(o);
    return `
    <div class="card">
      ${entries.length ? `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Cliente</th><th>Casos</th><th>Correo</th></tr></thead>
            <tbody>
              ${entries.map(([n, v]) => `
                <tr>
                  <td>
                    <div class="row">
                      <div class="av s">${ini(n)}</div>
                      <b>${esc(n)}</b>
                    </div>
                  </td>
                  <td>${v}</td>
                  <td class="sm">${esc((S.users.find(u => u.n === n) || {m: '—'}).m)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>` : `<div class="empty"><div class="empty-icon">${ico('users')}</div><p>Sin clientes asignados.</p></div>`}
    </div>`;
  },

  agenda() {
    return `
    <div class="grid gc">
      ${S.ev.map(e => `
        <div class="card row">
          <div class="logo" style="width:64px;height:64px;border-radius:16px;font-size:13px;text-align:center;line-height:1.25;color:#fff;font-weight:800;flex:none">
            ${e[0]}
          </div>
          <div>
            <b style="font-size:16px">${esc(e[2])}</b>
            <div class="sm">${e[1]} · ${e[3]}</div>
          </div>
        </div>`).join('')}
    </div>`;
  },

  /* RF-02: Cotización por especialidad */
  cotizar() {
    return `
    <div class="grid gc">
      <div class="card">
        <h3>Solicita tu cotización</h3>
        <label>Especialidad del abogado</label>
        <select id="qe">${ESP.map(e => `<option>${e}</option>`).join('')}</select>
        <label>Complejidad</label>
        <select id="qc">
          <option value="1">Baja</option>
          <option value="1.3">Media</option>
          <option value="1.7">Alta</option>
        </select>
        <label>Urgencia</label>
        <select id="qu">
          <option value="1">Normal</option>
          <option value="1.25">Alta (+25%)</option>
        </select>
        <label>Describe tu caso</label>
        <textarea id="qd" rows="3" placeholder="Cuéntanos qué ocurrió..."></textarea>
        <div class="err" id="qerr"></div>
        <button class="btn" style="margin-top:10px" onclick="calc()">Calcular estimado</button>
      </div>
      <div id="qres">
        ${S.Q ? quoteHtml() : `
          <div class="card quote">
            <p class="sm">Tu estimado de honorarios aparecerá aquí.</p>
          </div>`}
      </div>
    </div>
    <div class="card" style="margin-top:18px">
      <h3>Mis cotizaciones</h3>
      ${myQuotes().length ? myQuotes().map(q => `
        <div class="item">
          <div class="ic">${ico('dollar')}</div>
          <div style="flex:1">
            <b>${q.id} · ${esc(q.esp)}</b>
            <div class="sm">${esc(q.d)}</div>
          </div>
          <b>${money(q.v)}</b>
          ${badge(q.est)}
        </div>`).join('') : `<div class="empty"><p>Aún no has solicitado cotizaciones.</p></div>`}
    </div>`;
  },

  documentos() {
    return `
    <div class="card">
      ${S.docs.length ? S.docs.map(d => `
        <div class="item">
          <div class="ic">${ico('file')}</div>
          <div style="flex:1">
            <b>${esc(d[0])}</b>
            <div class="sm">${d[1]} · ${d[2]}</div>
          </div>
          <button class="btn s g" onclick="toast('Vista previa disponible en la versión completa')">Ver</button>
        </div>`).join('') : `<div class="empty"><div class="empty-icon">${ico('file')}</div><p>Sin documentos.</p></div>`}
    </div>`;
  },

  avisos() {
    const n = S.notes[S.u.rol] || [];
    return `
    <div>
    <div class="tools">
      <button class="btn g s" onclick="n_all()">Marcar todas como leídas</button>
    </div>
    <div class="card">
      ${n.length ? n.map(x => `
        <div class="item ${x[2] ? '' : 'un'}">
          <div class="ic">${ico('bell')}</div>
          <div style="flex:1">
            <b>${esc(x[0])}</b>
            <div class="sm">${x[1]}</div>
          </div>
          ${x[2] ? '' : '<span class="badge b-wait">Nueva</span>'}
        </div>`).join('') : `<div class="empty"><div class="empty-icon">${ico('bell')}</div><p>No tienes notificaciones.</p></div>`}
    </div>`;
  }
};

/* ========== ACTIONS ========== */
function tbl() {
  const q = S.q.toLowerCase();
  return caseRows(
    mine().filter(c =>
      (S.f === 'Todos' || c.s === S.f) &&
      (c.id + c.cli + c.d).toLowerCase().includes(q)
    )
  );
}

function n_all() {
  (S.notes[S.u.rol] || []).forEach(x => x[2] = 1);
  route();
  toast('Todas marcadas como leídas');
}

function toggleU(id) {
  const u = lw(id);
  if (!u) return;
  u.act = u.act ? 0 : 1;
  toast(u.act ? 'Usuario activado' : 'Usuario desactivado');
  route();
}

/* RF-03 + RF-04: Ver / gestionar caso con estado, avance y observaciones */
function openCase(id) {
  const c = S.cases.find(x => x.id === id);
  if (!c) return;
  const a = lw(c.ab);
  const r = S.u.rol;

  // Confidencialidad (RNF-01): cliente solo ve sus casos; abogado solo los asignados
  if (r === 'cliente' && c.cli !== S.u.n) { toast('No tienes acceso a este expediente'); return; }
  if (r === 'abogado' && c.ab !== S.u.id) { toast('Este caso no está asignado a ti'); return; }

  modal(`
    <div class="row sb">
      <h2>${c.id}</h2>
      ${badge(c.s)}
    </div>
    <p style="margin:10px 0 4px">${esc(c.d)}</p>
    <p class="sm">${esc(c.t)} · Cliente: ${esc(c.cli)} · Abogado: ${esc(a?.n || '—')}</p>
    <div class="bar" style="margin-top:14px"><i style="width:${c.p}%"></i></div>
    <div class="sm" style="margin-top:5px">Avance ${c.p}%</div>

    <h3 style="margin:22px 0 10px;font-size:15px">Observaciones</h3>
    <div class="tl">
      ${c.obs.map(o => `<div><small>${esc(o[0])}</small>${esc(o[1])}</div>`).join('')}
    </div>

    ${r === 'cliente' ? `
      <button class="btn g" style="margin-top:20px;width:100%;justify-content:center" onclick="closeM()">Cerrar</button>
    ` : `
      <hr style="border:0;border-top:1px solid var(--line);margin:20px 0">
      <div class="grid" style="grid-template-columns:1fr 1fr;gap:14px;margin:0">
        <div>
          <label>Estado</label>
          <select id="ms">${EST.map(e => `<option ${e === c.s ? 'selected' : ''}>${e}</option>`).join('')}</select>
        </div>
        ${r === 'administrador' ? `
          <div>
            <label>Abogado</label>
            <select id="ma">
              ${lawyers().map(l => `<option value="${l.id}" ${l.id === c.ab ? 'selected' : ''}>${esc(l.n)}</option>`).join('')}
            </select>
          </div>` : ''}
      </div>
      <label>Avance: <span id="mv">${c.p}</span>%</label>
      <input type="range" id="mp" min="0" max="100" value="${c.p}" oninput="$('#mv').textContent=this.value">
      <label>Nueva observación</label>
      <textarea id="mo" rows="2" placeholder="Visible para el cliente..."></textarea>
      <div class="row" style="margin-top:20px;gap:12px">
        <button class="btn" onclick="saveCase('${c.id}')">Guardar cambios</button>
        <button class="btn g" onclick="closeM()">Cancelar</button>
      </div>
    `}
  `);
}

function saveCase(id) {
  const c = S.cases.find(x => x.id === id);
  if (!c) return;
  const o = $('#mo')?.value.trim();
  c.s = $('#ms').value;
  c.p = c.s === 'Cerrado' ? 100 : +$('#mp').value;
  if ($('#ma')) c.ab = +$('#ma').value;
  if (o) c.obs.push(['Hoy', o]);
  note('cliente', 'Actualización en ' + id + ': estado ' + c.s);
  toast('Caso actualizado');
  closeM();
  route();
}

function newCase() {
  modal(`
    <h2>Nuevo caso</h2>
    <label>Cliente</label>
    <select id="nc">
      ${S.users.filter(u => u.rol === 'cliente' && u.act).map(u => `<option>${esc(u.n)}</option>`).join('')}
    </select>
    <label>Especialidad</label>
    <select id="ne">${ESP.map(e => `<option>${e}</option>`).join('')}</select>
    ${S.u.rol === 'administrador' ? `
      <label>Abogado asignado</label>
      <select id="na">
        ${lawyers().map(l => `<option value="${l.id}">${esc(l.n)} · ${l.esp}</option>`).join('')}
      </select>` : ''}
    <label>Descripción</label>
    <input id="nd" placeholder="Resumen del caso">
    <div class="err" id="nerr"></div>
    <div class="row" style="margin-top:18px;gap:12px">
      <button class="btn" onclick="addCase()">Crear caso</button>
      <button class="btn g" onclick="closeM()">Cancelar</button>
    </div>
  `);
}

function addCase() {
  const d = $('#nd').value.trim();
  if (d.length < 5) {
    $('#nerr').textContent = 'Escribe una descripción (mínimo 5 caracteres).';
    return;
  }
  S.cases.unshift({
    id: 'EXP-2026-' + (1000 + S.cases.length),
    cli: $('#nc').value,
    t: $('#ne').value,
    s: 'Activo',
    p: 0,
    ab: $('#na') ? +$('#na').value : S.u.id,
    d,
    obs: [['Hoy', 'Caso creado.']]
  });
  closeM();
  toast('Caso creado correctamente');
  route();
}

function calc() {
  const d = $('#qd').value.trim();
  if (d.length < 10) {
    $('#qerr').textContent = 'Describe tu caso (mínimo 10 caracteres).';
    return;
  }
  const e = $('#qe').value;
  S.Q = {
    esp: e,
    d,

    v: BASE[e] * +$('#qc').value * +$('#qu').value
  };
  $('#qerr').textContent = '';
  $('#qres').innerHTML = quoteHtml();
}

function quoteHtml() {
  const q = S.Q;
  const l = lawyers().find(x => x.esp === q.esp);
  return `
    <div class="card quote">
      <div class="sm">Honorarios estimados · ${esc(q.esp)}</div>
      <div class="big">${money(q.v * 0.85)} – ${money(q.v * 1.15)}</div>
      <p class="sm">Abogado sugerido: <b>${esc(l?.n || 'Por asignar')}</b>${l ? ` (${l.x} años de experiencia)` : ''}</p>
      <button class="btn" style="margin-top:10px" onclick="sendQ()">Solicitar este servicio</button>
    </div>`;
}

function sendQ() {
  const q = S.Q;
  if (!q) return;
  S.quotes.unshift({
    id: 'COT-' + (100 + S.quotes.length + 1),
    cli: S.u.n,
    esp: q.esp,
    d: q.d,
    v: q.v,
    est: 'Pendiente'
  });
  note('abogado', 'Nueva cotización de ' + S.u.n + ' (' + q.esp + ')');
  S.Q = null;
  toast('Cotización enviada');
  route();
}

function resp(id, ok) {
  const q = S.quotes.find(x => x.id === id);
  if (!q) return;
  q.est = ok ? 'Aceptada' : 'Rechazada';
  if (ok) {
    const ab = S.u.rol === 'abogado' ? S.u.id : (lawyers().find(l => l.esp === q.esp)?.id || 2);
    S.cases.unshift({
      id: 'EXP-2026-' + (1000 + S.cases.length),
      cli: q.cli,
      t: q.esp,
      s: 'Activo',
      p: 0,
      ab,
      d: q.d.slice(0, 60),
      obs: [['Hoy', 'Cotización aceptada. Caso iniciado.']]
    });
    note('cliente', 'Tu cotización ' + id + ' fue aceptada');
  }
  toast(ok ? 'Cotización aceptada y caso creado' : 'Cotización rechazada');
  route();
}

// Init
route();