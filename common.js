import { firebaseConfig, FIREBASE_ATIVO } from './firebase-config.js';

export const CATEGORIAS = {
  LDB: 'Levels Dedicados ao Bluecat',
  LIDB: 'Levels Impossíveis Dedicados ao Bluecat',
  CDB: 'Challenges Dedicados ao Bluecat'
};

export { FIREBASE_ATIVO };

// ---------- Firebase (carregado só quando configurado) ----------
const V = '10.12.2';
let fb = null;
export async function getFb() {
  if (!FIREBASE_ATIVO) return null;
  if (fb) return fb;
  const base = `https://www.gstatic.com/firebasejs/${V}/`;
  const [app, auth, fs] = await Promise.all([
    import(base + 'firebase-app.js'),
    import(base + 'firebase-auth.js'),
    import(base + 'firebase-firestore.js')
  ]);
  const a = app.initializeApp(firebaseConfig);
  fb = { auth: auth.getAuth(a), db: fs.getFirestore(a), A: auth, F: fs };
  return fb;
}

export function onUser(cb) {
  getFb().then(f => {
    if (!f) return cb(null, false);
    f.A.onAuthStateChanged(f.auth, async user => {
      let admin = false;
      if (user) {
        try {
          admin = (await f.F.getDoc(f.F.doc(f.db, 'admins', user.uid))).exists();
        } catch (e) { admin = false; }
      }
      cb(user, admin);
    });
  });
}

// ---------- Utilidades ----------
export function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  e.append(...filhos.filter(x => x != null && x !== false));
  return e;
}

// Só aceita links http(s), evitando javascript: e similares
export function linkSeguro(u) {
  try {
    const url = new URL(u);
    return (url.protocol === 'https:' || url.protocol === 'http:') ? url.href : null;
  } catch (e) { return null; }
}

export function ytId(u) {
  try {
    const url = new URL(u);
    if (url.hostname === 'youtu.be') return url.pathname.slice(1);
    if (url.hostname.endsWith('youtube.com')) {
      if (url.searchParams.get('v')) return url.searchParams.get('v');
      const m = url.pathname.match(/\/(embed|shorts|live)\/([\w-]{6,})/);
      if (m) return m[2];
    }
  } catch (e) {}
  return null;
}

export function mensagem(alvo, texto, erro = false) {
  alvo.replaceChildren(el('div', { class: 'msg' + (erro ? ' erro' : '') }, texto));
}

// ---------- Cabeçalho ----------
export function montarTopo() {
  const topo = document.getElementById('topo');
  const link = (href, txt) => el('a', { href }, txt);
  const slot = el('span', { class: 'slot' });
  const nav = el('nav', { class: 'nav' }, link('lista.html', 'Lista'), link('enviar.html', 'Enviar Level'), link('recorde.html', 'Enviar Recorde'), slot);
  topo.append(el('a', { href: 'index.html', class: 'logo' }, '🐱 Blu Kat List'), nav);  
  topo.append(el('a', { href: 'index.html', class: 'logo' }, '🐱 Blu Kat List'), nav);

  onUser((user, admin) => {
    slot.replaceChildren();
    if (admin) slot.append(link('mod.html', 'Painel Mod'));
    if (user) {
      slot.append(
        el('span', { class: 'user' }, user.displayName || user.email || 'Usuário'),
        el('button', {
          class: 'btn small sec',
          onclick: async () => {
            const f = await getFb();
            await f.A.signOut(f.auth);
            location.href = 'index.html';
          }
        }, 'Sair')
      );
    } else {
      slot.append(link('login.html', 'Entrar / Cadastrar'));
    }
  });
}
