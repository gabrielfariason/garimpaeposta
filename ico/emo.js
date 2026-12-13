/* Garimpa e Posta — ícones próprios no lugar dos emojis (páginas estáticas) */
(()=>{const EMO = {
  "🔥": "fogo", "⭐": "estrela", "★": "estrela", "🕐": "relogio", "⏱": "relogio", "⏰": "relogio", "🕘": "relogio", "⏳": "ampulheta",
  "🛍": "sacola", "🛒": "sacola", "🏬": "loja", "🏷": "etiqueta", "💰": "moeda", "💸": "moeda", "🎯": "alvo", "🔔": "sino", "🔗": "link",
  "🎁": "presente", "💬": "balao", "⚠": "alerta", "📘": "livro", "📝": "livro", "🔎": "lupa", "🔍": "lupa", "🎨": "paleta", "🖌": "paleta",
  "📣": "megafone", "📢": "megafone", "🔒": "cadeado", "🔐": "cadeado", "🔓": "cadeado_aberto", "✅": "check", "✔": "check", "✓": "check",
  "👍": "check", "✋": "mao", "✨": "faisca", "✦": "faisca", "📊": "grafico", "📈": "grafico", "📉": "preco_baixo", "🚀": "foguete",
  "📱": "celular", "📲": "celular", "📤": "aviao", "👁": "olho", "👀": "olho", "🔁": "repetir", "📋": "prancheta", "🛡": "escudo",
  "💳": "cartao", "🏆": "trofeu", "📅": "calendario", "📦": "caixa", "✉": "envelope", "🌎": "globo", "🌍": "globo", "🌏": "globo",
  "👉": "dedo", "👆": "dedo", "✍": "lapis", "❓": "duvida", "⚙": "engrenagem", "🌱": "broto", "🧾": "recibo", "🚚": "caminhao",
  "🎉": "festa", "🎄": "arvore", "❤": "coracao", "🧡": "coracao", "💛": "coracao", "💙": "coracao", "🖤": "coracao_preto",
  "💐": "flores", "👔": "gravata", "🧸": "ursinho",
};
const EMO_RX = new RegExp(`(${Object.keys(EMO).sort((a, b) => b.length - a.length).join("|")})\\uFE0F?`, "gu");
const EMO_FORA = "textarea,input,script,style,title,.fundo-wa,.balao-wa,.previa,.previa-caixa,[contenteditable],.sem-emo";
function trocarEmojis(raiz) {
  if (!raiz || (raiz.nodeType !== 1 && raiz.nodeType !== 3)) return;
  const nos = [];
  if (raiz.nodeType === 3) nos.push(raiz);
  else { const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) nos.push(n); }
  for (const n of nos) {
    const t = n.nodeValue; if (!t || !EMO_RX.test(t)) continue; EMO_RX.lastIndex = 0;
    const pai = n.parentElement; if (!pai || pai.closest(EMO_FORA)) continue;
    if (pai.closest("option,select")) { n.nodeValue = t.replace(EMO_RX, "").replace(/^\s+/, ""); continue; }
    const f = document.createDocumentFragment(); let i = 0;
    t.replace(EMO_RX, (m, e, pos) => {
      if (pos > i) f.appendChild(document.createTextNode(t.slice(i, pos)));
      const img = document.createElement("img"); img.className = "emo"; img.alt = ""; img.setAttribute("aria-hidden", "true");
      img.src = `/ico/${EMO[e]}.svg`; img.decoding = "async"; img.draggable = false; f.appendChild(img); i = pos + m.length; return m;
    });
    if (i < t.length) f.appendChild(document.createTextNode(t.slice(i)));
    n.replaceWith(f);
  }
}
new MutationObserver((ms) => { for (const m of ms) { if (m.type === "characterData") trocarEmojis(m.target); else m.addedNodes.forEach((n) => (n.nodeType === 1 || n.nodeType === 3) && trocarEmojis(n)); } })
  .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
const ini=()=>trocarEmojis(document.body);document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ini):ini();})();
